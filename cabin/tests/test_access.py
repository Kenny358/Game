from datetime import timedelta
from django.contrib.auth import get_user_model
from django.test import TestCase, override_settings
from django.urls import reverse
from django.utils import timezone

from cabin.auth import digest
from lobby.models import CabinTicket, Membership, Room
from lobby.tests import client_for


@override_settings(ALLOWED_HOSTS=["testserver"])
class CabinAccessTests(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(username="pilot", password="test passphrase 29384!", must_change_password=False)
        self.other = get_user_model().objects.create_user(username="other", password="test passphrase 23984!", must_change_password=False)
        self.room = Room.objects.create(host=self.user, state="briefing")
        Membership.objects.create(user=self.user, room=self.room)
        self.client = client_for(self.user)
        self.url = reverse("cabin-ticket", args=[self.room.pk])

    def test_member_can_load_3d_page_and_ticket_is_not_in_url(self):
        page = self.client.get(reverse("cabin", args=[self.room.pk]))
        self.assertContains(page, 'id="cabin-app-module" rel="modulepreload"')
        self.assertContains(page, 'id="cabin-launcher" type="module"')
        self.assertContains(page, '3D 第一人称')
        response = self.client.post(self.url)
        self.assertEqual(response.status_code, 200)
        ticket = response.json()["ticket"]
        self.assertEqual(CabinTicket.objects.get().token_digest, digest(ticket))
        self.assertNotEqual(CabinTicket.objects.get().token_digest, ticket)
        self.assertEqual(response["Cache-Control"], "no-store")

    def test_new_client_has_training_controls_and_authoritative_layout_without_cdn(self):
        page = self.client.get(reverse("cabin", args=[self.room.pk]))
        for identifier in ("scene", "training-pill", "tr-room", "tr-online", "cloud-enter", "cloud-retry", "session-form", "cabin-config"):
            self.assertContains(page, f'id="{identifier}"')
        self.assertContains(page, '"speed": 2.25')
        self.assertNotContains(page, "unpkg.com")
        self.assertNotContains(page, "importmap")
        self.assertNotContains(page, "style=")

    def test_legacy_fallback_keeps_the_same_private_boundary(self):
        url = reverse("cabin", args=[self.room.pk]) + "?client=legacy"
        self.assertContains(self.client.get(url), "cabin.bundle.js")
        self.assertEqual(client_for(self.other).get(url).status_code, 404)

    def test_nonmember_cannot_load_scene_or_issue_ticket(self):
        client = client_for(self.other)
        self.assertEqual(client.get(reverse("cabin", args=[self.room.pk])).status_code, 404)
        self.assertEqual(client.post(self.url).status_code, 404)

    def test_waiting_room_cannot_issue_ticket(self):
        self.room.state = "waiting"
        self.room.save()
        self.assertEqual(self.client.post(self.url).status_code, 403)

    def test_briefing_preloads_only_code_and_keeps_ticket_issuance_explicit(self):
        before = CabinTicket.objects.count()
        page = self.client.get(reverse("room", args=[self.room.pk]))
        self.assertContains(page, 'rel="modulepreload"')
        self.assertNotContains(page, 'type="module" src="/static/lobby/cabin3d-')
        self.assertEqual(CabinTicket.objects.count(), before)
        self.assertEqual(page["Cache-Control"], "no-store")
        self.room.state = "waiting"
        self.room.save()
        self.assertNotContains(self.client.get(reverse("room", args=[self.room.pk])), 'rel="modulepreload"')

    def test_ticket_requires_csrf_and_new_ticket_replaces_old(self):
        self.assertEqual(client_for(self.user, csrf=True).post(self.url).status_code, 403)
        first = self.client.post(self.url).json()["ticket"]
        second = self.client.post(self.url).json()["ticket"]
        self.assertNotEqual(first, second)
        self.assertEqual(CabinTicket.objects.count(), 1)
        self.assertFalse(CabinTicket.objects.filter(token_digest=digest(first)).exists())

    def test_ticket_rate_is_limited_and_expired_room_cannot_issue(self):
        for _ in range(20):
            self.assertEqual(self.client.post(self.url).status_code, 200)
        self.assertEqual(self.client.post(self.url).status_code, 429)
        self.room.expires_at = timezone.now() - timedelta(seconds=1)
        self.room.save()
        self.assertEqual(self.client.post(self.url).status_code, 404)
