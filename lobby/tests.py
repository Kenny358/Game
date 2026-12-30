from concurrent.futures import ThreadPoolExecutor
from datetime import timedelta

from django.contrib.auth import get_user_model
from django.db import close_old_connections
from django.test import Client, TestCase, TransactionTestCase, override_settings
from django.urls import reverse
from django.utils import timezone

from .models import Membership, MutationGuard, Room, RoomBan

PASSWORD = "test-only long private password 832!"
NEW_PASSWORD = "another test-only password 954!"


def client_for(user, csrf=False):
    client = Client(enforce_csrf_checks=csrf)
    client.force_login(user, backend="django.contrib.auth.backends.ModelBackend")
    session = client.session
    session["issued_at"] = timezone.now().timestamp()
    session.save()
    return client


@override_settings(ALLOWED_HOSTS=["testserver"])
class BoundaryTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.users = [get_user_model().objects.create_user(
            username=f"pilot{i}", password=PASSWORD, must_change_password=False
        ) for i in range(8)]

    def setUp(self):
        self.host = self.users[0]
        self.client = client_for(self.host)
        self.client.post(reverse("create"))
        self.room = Room.objects.get(host=self.host)

    def action(self, action):
        return reverse("action", args=[self.room.pk, action])

    def test_anonymous_cannot_create_or_read_room(self):
        anon = Client()
        self.assertEqual(anon.post(reverse("create")).status_code, 302)
        self.assertEqual(anon.get(reverse("state", args=[self.room.pk])).status_code, 302)
        self.assertEqual(Room.objects.count(), 1)

    def test_first_login_must_change_password_and_expired_temp_is_denied(self):
        user = self.users[1]
        user.must_change_password = True
        user.temporary_expires_at = timezone.now() + timedelta(hours=1)
        user.save()
        client = client_for(user)
        self.assertRedirects(client.post(reverse("create")), reverse("password"), fetch_redirect_response=False)
        self.assertFalse(Membership.objects.filter(user=user).exists())
        user.temporary_expires_at = timezone.now() - timedelta(seconds=1)
        user.save()
        self.assertRedirects(client.get(reverse("password")), reverse("login"), fetch_redirect_response=False)

    def test_real_first_login_password_change_preserves_invitation(self):
        user = self.users[1]
        user.must_change_password = True
        user.temporary_expires_at = timezone.now() + timedelta(hours=1)
        user.save()
        client = Client()
        invite = reverse("invite", args=[self.room.code])
        response = client.post(reverse("login"), {"username": user.username, "password": PASSWORD, "next": invite})
        self.assertRedirects(response, reverse("password"), fetch_redirect_response=False)
        response = client.post(reverse("password"), {"old_password": PASSWORD, "new_password1": NEW_PASSWORD, "new_password2": NEW_PASSWORD})
        self.assertRedirects(response, invite, fetch_redirect_response=False)
        user.refresh_from_db()
        self.assertFalse(user.must_change_password)
        self.assertTrue(user.check_password(NEW_PASSWORD))
        self.assertIsNone(user.temporary_expires_at)

    def test_invitation_get_does_not_join_or_leak_names(self):
        client = client_for(self.users[1])
        response = client.get(reverse("invite", args=[self.room.code]))
        self.assertEqual(response.status_code, 200)
        self.assertFalse(Membership.objects.filter(user=self.users[1]).exists())
        self.assertNotContains(response, "pilot0")

    def test_non_member_cannot_read_members_or_act(self):
        client = client_for(self.users[1])
        for name in ("room", "state"):
            self.assertEqual(client.get(reverse(name, args=[self.room.pk])).status_code, 404)
        self.assertEqual(client.post(self.action("lock")).status_code, 404)

    def test_member_cannot_take_host_actions(self):
        Membership.objects.create(user=self.users[1], room=self.room)
        client = client_for(self.users[1])
        for action in ("lock", "rotate", "kick", "briefing", "back"):
            self.assertEqual(client.post(self.action(action)).status_code, 403)

    def test_room_capacity_is_enforced_on_server(self):
        for user in self.users[1:6]:
            self.assertEqual(client_for(user).post(reverse("join"), {"code": self.room.code}).status_code, 302)
        self.assertEqual(self.room.seats.count(), 6)
        self.assertEqual(client_for(self.users[6]).post(reverse("join"), {"code": self.room.code}).status_code, 404)
        self.assertEqual(self.room.seats.count(), 6)

    def test_locked_rotated_and_banned_invites_are_rejected(self):
        client = client_for(self.users[1])
        self.client.post(self.action("lock"))
        self.assertEqual(client.post(reverse("join"), {"code": self.room.code}).status_code, 404)
        self.client.post(self.action("lock"))
        old_code = self.room.code
        self.client.post(self.action("rotate"))
        self.assertEqual(client.post(reverse("join"), {"code": old_code}).status_code, 404)
        self.room.refresh_from_db()
        client.post(reverse("join"), {"code": self.room.code})
        self.client.post(self.action("kick"), {"target": self.users[1].pk})
        self.assertTrue(RoomBan.objects.filter(room=self.room, user=self.users[1]).exists())
        self.assertEqual(client.post(reverse("join"), {"code": self.room.code}).status_code, 404)
        self.assertEqual(client.get(reverse("state", args=[self.room.pk])).status_code, 404)

    def test_single_ready_host_can_start_training_and_enter_cabin(self):
        state_url = reverse("state", args=[self.room.pk])
        self.assertFalse(self.client.get(state_url).json()["can_start"])
        self.client.post(self.action("ready"))
        self.assertTrue(self.client.get(state_url).json()["can_start"])
        page = self.client.get(reverse("room", args=[self.room.pk]))
        self.assertNotContains(page, 'id="start-button" disabled')
        self.client.post(self.action("ready"))
        self.assertFalse(self.client.get(state_url).json()["can_start"])
        self.client.post(self.action("briefing"))
        self.room.refresh_from_db()
        self.assertEqual(self.room.state, "waiting")
        self.client.post(self.action("ready"))
        self.client.post(self.action("briefing"))
        self.room.refresh_from_db()
        self.assertEqual(self.room.state, "briefing")
        self.assertTrue(self.room.locked)
        self.assertEqual(self.client.post(reverse("cabin-ticket", args=[self.room.pk])).json()["protocol"], 1)
        self.assertContains(self.client.get(reverse("cabin", args=[self.room.pk])), '"mode": "cloud-training"')

    def test_multiple_members_cannot_start_until_everyone_is_ready(self):
        Membership.objects.create(room=self.room, user=self.users[1])
        self.client.post(self.action("ready"))
        self.assertFalse(self.client.get(reverse("state", args=[self.room.pk])).json()["can_start"])
        self.client.post(self.action("briefing"))
        self.room.refresh_from_db()
        self.assertEqual(self.room.state, "waiting")

    def test_start_requires_all_members_ready_and_online(self):
        self.client.post(self.action("briefing"))
        self.room.refresh_from_db()
        self.assertEqual(self.room.state, "waiting")
        Membership.objects.create(room=self.room, user=self.users[1], ready=True, last_seen=timezone.now() - timedelta(minutes=1))
        self.client.post(self.action("ready"))
        self.client.post(self.action("briefing"))
        self.room.refresh_from_db()
        self.assertEqual(self.room.state, "waiting")
        client_for(self.users[1]).get(reverse("state", args=[self.room.pk]))
        self.client.post(self.action("briefing"))
        self.room.refresh_from_db()
        self.assertEqual(self.room.state, "briefing")
        self.assertTrue(self.room.locked)

    def test_host_leaves_transfers_and_empty_room_closes(self):
        Membership.objects.create(room=self.room, user=self.users[1])
        self.client.post(self.action("leave"))
        self.room.refresh_from_db()
        self.assertEqual(self.room.host_id, self.users[1].pk)
        client_for(self.users[1]).post(self.action("leave"))
        self.room.refresh_from_db()
        self.assertEqual(self.room.state, "closed")

    def test_expired_room_is_inaccessible(self):
        self.room.expires_at = timezone.now() - timedelta(seconds=1)
        self.room.save()
        self.assertEqual(self.client.get(reverse("state", args=[self.room.pk])).status_code, 404)
        # A rejected request rolls back its transaction; home performs cleanup.
        self.client.get(reverse("home"))
        self.assertEqual(self.room.seats.count(), 0)

    def test_csrf_is_required_for_login_and_room_mutations(self):
        client = client_for(self.host, csrf=True)
        self.assertEqual(client.post(self.action("lock")).status_code, 403)
        self.assertEqual(Client(enforce_csrf_checks=True).post(reverse("login"), {"username": "pilot0", "password": PASSWORD}).status_code, 403)
        client.get(reverse("room", args=[self.room.pk]))
        token = client.cookies["csrftoken"].value
        self.assertEqual(client.post(self.action("lock"), {"csrfmiddlewaretoken": token}, HTTP_ORIGIN="null").status_code, 403)
        self.assertEqual(client.post(self.action("lock"), {"csrfmiddlewaretoken": token}, HTTP_ORIGIN="http://testserver").status_code, 302)

    def test_login_throttle_and_no_forwarded_ip_trust(self):
        client = Client()
        for _ in range(8):
            response = client.post(reverse("login"), {"username": "pilot1", "password": "wrong"}, HTTP_X_FORWARDED_FOR="203.0.113.77")
        self.assertEqual(response.status_code, 429)
        self.assertEqual(client.post(reverse("login"), {"username": "pilot1", "password": PASSWORD}, HTTP_X_FORWARDED_FOR="203.0.113.88").status_code, 429)

    def test_room_join_attempts_are_limited(self):
        client = client_for(self.users[1])
        for _ in range(10):
            client.post(reverse("join"), {"code": "AAAAAAAAAA"})
        self.assertEqual(client.post(reverse("join"), {"code": self.room.code}).status_code, 429)

    def test_password_change_revokes_old_sessions_and_same_password_rejected(self):
        stale = client_for(self.host)
        response = self.client.post(reverse("password"), {"old_password": PASSWORD, "new_password1": PASSWORD, "new_password2": PASSWORD})
        self.assertContains(response, "新密码需要与当前密码不同")
        self.client.post(reverse("password"), {"old_password": PASSWORD, "new_password1": NEW_PASSWORD, "new_password2": NEW_PASSWORD})
        self.assertEqual(stale.get(reverse("state", args=[self.room.pk])).status_code, 302)
        self.assertEqual(self.client.get(reverse("state", args=[self.room.pk])).status_code, 200)

    def test_session_logout_disabled_account_and_absolute_timeout(self):
        stale = client_for(self.host)
        self.client.post(reverse("logout"))
        self.assertEqual(self.client.get(reverse("state", args=[self.room.pk])).status_code, 302)
        session = stale.session
        session["issued_at"] = timezone.now().timestamp() - 8 * 3600 - 1
        session.save()
        self.assertRedirects(stale.get(reverse("home")), reverse("login"), fetch_redirect_response=False)
        stale = client_for(self.host)
        self.host.is_active = False
        self.host.save()
        self.assertEqual(stale.get(reverse("state", args=[self.room.pk])).status_code, 302)

    def test_security_headers_cookies_open_redirect_and_no_registration(self):
        client = Client()
        response = client.post(reverse("login"), {"username": "pilot1", "password": PASSWORD, "next": "https://evil.invalid/"})
        self.assertEqual(response.url, "/")
        response = client.get(reverse("join"))
        self.assertEqual(response["Cache-Control"], "no-store")
        self.assertIn("script-src 'self'", response["Content-Security-Policy"])
        self.assertEqual(response["X-Frame-Options"], "DENY")
        self.assertEqual(response["Referrer-Policy"], "same-origin")
        self.assertTrue(client.cookies["flight_session"]["httponly"])
        self.assertEqual(client.cookies["flight_session"]["samesite"], "Lax")
        self.assertEqual(client.get("/register/").status_code, 404)
        self.assertEqual(client.get("/admin/").status_code, 404)


@override_settings(ALLOWED_HOSTS=["testserver"])
class SeatRaceTests(TransactionTestCase):
    def test_simultaneous_join_cannot_overfill_room(self):
        MutationGuard.objects.get_or_create(pk=1)
        users = [get_user_model().objects.create_user(username=f"race{i}", password=PASSWORD, must_change_password=False) for i in range(8)]
        room = Room.objects.create(host=users[0])
        Membership.objects.create(user=users[0], room=room)
        clients = [client_for(user) for user in users[1:]]

        def join(client):
            close_old_connections()
            try:
                return client.post(reverse("join"), {"code": room.code}).status_code
            finally:
                close_old_connections()

        with ThreadPoolExecutor(max_workers=7) as pool:
            responses = list(pool.map(join, clients))
        self.assertEqual(responses.count(302), 5)
        self.assertEqual(responses.count(404), 2)
        self.assertEqual(room.seats.count(), 6)
