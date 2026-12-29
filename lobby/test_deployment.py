import asyncio
import io
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import stat
import hashlib
from unittest.mock import patch

from django.core.management import call_command
from django.core.management.base import CommandError
from django.test import Client, SimpleTestCase, TestCase, override_settings
from django.test import RequestFactory
from django.http import HttpResponse
from whitenoise.middleware import WhiteNoiseMiddleware
from uvicorn.middleware.proxy_headers import ProxyHeadersMiddleware

from hub.network import AuthWorkGuard
from lobby.models import Pilot
from deploy.make_bootstrap import generate_bundle

ROOT = Path(__file__).resolve().parent.parent
TEMP_PASSWORD = "test-only initial secret 729184!"


class BootstrapTests(TestCase):
    def bootstrap(self, accounts):
        output = io.StringIO()
        with patch.dict(os.environ, {"HUB_BOOTSTRAP_ACCOUNTS": json.dumps(accounts)}):
            call_command("bootstrap_pilots", stdout=output)
        return output.getvalue()

    def test_accounts_are_private_temporary_and_force_password_change(self):
        output = self.bootstrap([{"username": "captain", "password": TEMP_PASSWORD}])
        user = Pilot.objects.get(username="captain")
        self.assertTrue(user.check_password(TEMP_PASSWORD))
        self.assertTrue(user.must_change_password)
        self.assertIsNotNone(user.temporary_expires_at)
        self.assertFalse(user.is_staff)
        self.assertFalse(user.is_superuser)
        self.assertNotIn(TEMP_PASSWORD, output)
        self.assertTrue(user.password.startswith("argon2$"))

    def test_redeploy_never_resets_an_existing_users_password(self):
        user = Pilot.objects.create_user(username="captain", password="a separately changed password 8673!", must_change_password=False)
        original = user.password
        self.bootstrap([{"username": "captain", "password": TEMP_PASSWORD}])
        user.refresh_from_db()
        self.assertEqual(user.password, original)
        self.assertFalse(user.must_change_password)

    def test_bad_account_list_is_rejected_without_partial_creation_or_secret_leak(self):
        accounts = [{"username": "captain", "password": TEMP_PASSWORD}, {"username": "invalid name", "password": TEMP_PASSWORD}]
        with self.assertRaises(CommandError) as caught:
            self.bootstrap(accounts)
        self.assertEqual(Pilot.objects.count(), 0)
        self.assertNotIn(TEMP_PASSWORD, str(caught.exception))

    def test_duplicate_names_excess_accounts_and_weak_passwords_rejected(self):
        for accounts in (
            [{"username": "captain", "password": TEMP_PASSWORD}] * 2,
            [{"username": f"pilot{i}", "password": TEMP_PASSWORD} for i in range(7)],
            [{"username": "captain", "password": "weak"}],
        ):
            with self.assertRaises(CommandError):
                self.bootstrap(accounts)
        self.assertEqual(Pilot.objects.count(), 0)

    def test_delivery_bundle_is_private_non_overwriting_and_compatible(self):
        with tempfile.TemporaryDirectory(prefix="flight-delivery-test-") as directory:
            target = Path(directory) / "private"
            generate_bundle(target, ["captain", "crew01"])
            config = json.loads((target / "render-secrets.json").read_text())
            self.assertGreaterEqual(len(config["DJANGO_SECRET_KEY"]), 50)
            self.assertEqual(stat.S_IMODE((target / "render-secrets.json").stat().st_mode), 0o600)
            self.assertEqual(stat.S_IMODE((target / "private-accounts.txt").stat().st_mode), 0o600)
            self.bootstrap(json.loads(config["HUB_BOOTSTRAP_ACCOUNTS"]))
            self.assertEqual(Pilot.objects.count(), 2)
            with self.assertRaises(FileExistsError):
                generate_bundle(target, ["captain"])


@override_settings(ALLOWED_HOSTS=["testserver"])
class PublicBoundaryTests(TestCase):
    def test_unknown_host_rejected_before_rendering_login(self):
        response = self.client.get("/login/", HTTP_HOST="attacker.invalid")
        self.assertEqual(response.status_code, 400)
        self.assertNotContains(response, "csrfmiddlewaretoken", status_code=400)

    def test_csrf_rejection_also_has_security_headers(self):
        response = Client(enforce_csrf_checks=True).post("/login/", {"username": "captain", "password": "fake"})
        self.assertEqual(response.status_code, 403)
        self.assertEqual(response["Cache-Control"], "no-store")
        self.assertIn("frame-ancestors 'none'", response["Content-Security-Policy"])

    def test_health_is_read_only_and_does_not_expose_configuration(self):
        response = self.client.get("/healthz/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.content, b"ok")
        self.assertNotIn("flight_session", response.cookies)
        self.assertEqual(self.client.post("/healthz/").status_code, 405)

    def test_private_page_timing_preserves_no_store_and_contains_only_duration(self):
        response = self.client.get("/login/")
        self.assertEqual(response["Cache-Control"], "no-store")
        self.assertRegex(response["Server-Timing"], r"^app;dur=[0-9]+\.[0-9]$")


class CabinAssetCacheTests(SimpleTestCase):
    def test_content_addressed_files_are_immutable_but_mutable_files_revalidate(self):
        with tempfile.TemporaryDirectory(prefix="flight-static-test-") as directory:
            root = Path(directory)
            (root / "lobby").mkdir()
            content = b"/* cache contract fixture */"
            fingerprint = hashlib.sha256(content).hexdigest()[:12]
            name = f"cabin3d-app-{fingerprint}.js"
            (root / "lobby" / name).write_bytes(content)
            (root / "lobby" / "cabin3d.bundle.js").write_bytes(content)
            with override_settings(STATIC_ROOT=root, DEBUG=False, WHITENOISE_USE_FINDERS=False, WHITENOISE_AUTOREFRESH=False):
                middleware = WhiteNoiseMiddleware(lambda request: HttpResponse("private"))
                path = "/static/lobby/" + name
                first = middleware(RequestFactory().get(path))
                self.assertEqual(first.status_code, 200)
                self.assertIn("immutable", first["Cache-Control"])
                cached = middleware(RequestFactory().get(path, HTTP_IF_NONE_MATCH=first["ETag"]))
                self.assertEqual(cached.status_code, 304)
                mutable = middleware(RequestFactory().get("/static/lobby/cabin3d.bundle.js"))
                self.assertNotIn("immutable", mutable["Cache-Control"])

    def test_build_fingerprints_match_every_published_asset(self):
        manifest = json.loads((ROOT / "validation/cabin3d-build.json").read_text())
        for asset in manifest["assets"].values():
            data = (ROOT / "lobby/static" / asset["path"]).read_bytes()
            digest = hashlib.sha256(data).hexdigest()
            self.assertEqual(digest, asset["sha256"])
            self.assertIn(digest[:12], asset["path"])


class CloudConfigurationTests(SimpleTestCase):
    def configured(self, changes):
        with tempfile.TemporaryDirectory(prefix="flight-config-") as directory:
            env = dict(os.environ, HUB_ENV="production", HUB_DATA_DIR=directory,
                DJANGO_SECRET_KEY="configuration-test-only-" + "a" * 60,
                HUB_HOSTS="", RENDER_EXTERNAL_HOSTNAME="flight-beta.onrender.com",
                PGHOST="127.0.0.1", PGDATABASE="flight", PGUSER="flight", PGPASSWORD="test-only")
            env.update(changes)
            code = "import django; django.setup(); from django.conf import settings; print(settings.DEBUG, settings.ALLOWED_HOSTS, settings.CABIN_ORIGINS, settings.SESSION_COOKIE_SECURE, settings.SECURE_PROXY_SSL_HEADER)"
            return subprocess.run([sys.executable, "-c", code], cwd=ROOT, env=dict(env, DJANGO_SETTINGS_MODULE="hub.settings"), capture_output=True, text=True)

    def test_render_hostname_and_secure_defaults(self):
        result = self.configured({})
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("False ['flight-beta.onrender.com'] ['https://flight-beta.onrender.com'] True None", result.stdout)

    def test_unknown_mode_missing_secrets_wildcard_origin_and_proxy_fail_closed(self):
        for changes in (
            {"HUB_ENV": "prod"}, {"DJANGO_SECRET_KEY": ""},
            {"HUB_WS_ORIGINS": "https://*.onrender.com"},
            {"HUB_WS_ORIGINS": "https://flight-beta.onrender.com; unsafe"},
            {"HUB_PROXY_IPS": "*"}, {"HUB_PROXY_IPS": "0.0.0.0/0"},
        ):
            self.assertNotEqual(self.configured(changes).returncode, 0, changes)


class ASGIGuardTests(SimpleTestCase):
    def test_public_post_cannot_create_unbounded_parallel_password_work(self):
        async def exercise():
            active = asyncio.Event()
            release = asyncio.Event()
            seen = []
            async def app(scope, receive, send):
                active.set()
                await release.wait()
            guard = AuthWorkGuard(app, limit=1, wait=0.01)
            async def send(message):
                seen.append(message)
            scope = {"type": "http", "method": "POST", "path": "/login/"}
            first = asyncio.create_task(guard(scope, None, send))
            await active.wait()
            await guard(scope, None, send)
            self.assertEqual(seen[0]["status"], 429)
            release.set()
            await first
            await guard(scope, None, send)
        asyncio.run(exercise())

    def test_non_auth_traffic_does_not_wait_for_password_slots(self):
        async def exercise():
            called = []
            async def app(scope, receive, send):
                called.append(scope["path"])
            guard = AuthWorkGuard(app, limit=0, wait=0.01)
            await guard({"type": "http", "method": "GET", "path": "/healthz/"}, None, None)
            self.assertEqual(called, ["/healthz/"])
        asyncio.run(exercise())

    def test_only_trusted_proxy_can_supply_scheme_and_client_ip(self):
        async def exercise(client, protocol):
            seen = []
            async def app(scope, receive, send):
                seen.append(scope)
            proxy = ProxyHeadersMiddleware(app, trusted_hosts=["10.0.0.0/8"])
            await proxy({"type": protocol, "scheme": "http" if protocol == "http" else "ws",
                "client": (client, 1234), "headers": [
                    (b"x-forwarded-proto", b"https"),
                    (b"x-forwarded-for", b"198.51.100.99, 203.0.113.8"),
                ]}, None, None)
            return seen[0]
        trusted = asyncio.run(exercise("10.1.2.3", "http"))
        self.assertEqual(trusted["scheme"], "https")
        self.assertEqual(trusted["client"][0], "203.0.113.8")
        websocket = asyncio.run(exercise("10.1.2.3", "websocket"))
        self.assertEqual(websocket["scheme"], "wss")
        untrusted = asyncio.run(exercise("203.0.113.80", "http"))
        self.assertEqual(untrusted["scheme"], "http")
        self.assertEqual(untrusted["client"][0], "203.0.113.80")
