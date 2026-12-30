"""Loopback-only browser verification of the real client and authoritative server.

Not imported by the production app. Uses a separate disposable SQLite directory.
Usage: python tools/browser_probe.py --assets /abs/probe/assets --directory /abs/probe/runtime
The two local fixtures are patcha / patchb. Generated credentials stay in the
owner-only runtime directory; the loopback launch pages perform normal CSRF login.
"""
import argparse
import json
import os
import secrets
import base64
import re
import asyncio
from pathlib import Path
import sys
from urllib.parse import parse_qs

if os.environ.get("HUB_ENV", "local") != "local":
    raise SystemExit("Browser probe is forbidden outside local mode.")
parser = argparse.ArgumentParser()
parser.add_argument("--assets", type=Path, required=True)
parser.add_argument("--directory", type=Path, required=True)
parser.add_argument("--port", type=int, default=8091)
parser.add_argument("--game", choices=("flight", "flight_mvp"), default="flight")
parser.add_argument("--deployed-static", action="store_true", help="Use collected static files and WhiteNoise, as the deployment does.")
parser.add_argument("--ticket-delay-ms", type=int, default=0, help="Local startup experiment only.")
parser.add_argument("--asset-delay-ms", type=int, default=0, help="Delay the large app bundle in local startup experiments.")
args = parser.parse_args()
if not 1024 <= args.port <= 65535:
    raise SystemExit("Expected a non-privileged local test port.")
if not all(0 <= value <= 2000 for value in (args.ticket_delay_ms, args.asset_delay_ms)):
    raise SystemExit("Local experiment delay must be between 0 and 2000 ms.")
if not (args.assets / "probe.js").is_file():
    raise SystemExit("Build the local probe before starting this server.")
directory = args.directory.resolve()
directory.mkdir(parents=True, exist_ok=True, mode=0o700)
marker = directory / ".browser-probe"
if any(directory.iterdir()) and not marker.exists():
    raise SystemExit("Refusing to reuse a directory without the browser-probe marker.")
marker.touch(mode=0o600)
directory.chmod(0o700)
RUN_ID = secrets.token_hex(12)
base = f"http://127.0.0.1:{args.port}"
origins = {base, f"http://localhost:{args.port}"}
os.environ.update(DJANGO_SETTINGS_MODULE="hub.settings", HUB_ENV="local",
                  HUB_DATA_DIR=str(directory / "data"), HUB_WS_ORIGINS=",".join(sorted(origins)))
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import django
django.setup()
from django.conf import settings
# Avoid replacing cookies belonging to another local development server.
settings.SESSION_COOKIE_NAME = "flight_probe_session"
settings.CSRF_COOKIE_NAME = "flight_probe_csrf"
from django.core.management import call_command
from lobby.models import Pilot, Room, Membership
call_command("migrate", verbosity=0)
if args.deployed_static:
    settings.DEBUG = False
    settings.MIDDLEWARE = [*settings.MIDDLEWARE[:1], "whitenoise.middleware.WhiteNoiseMiddleware", *settings.MIDDLEWARE[1:]]
    settings.STORAGES = {"default": {"BACKEND": "django.core.files.storage.FileSystemStorage"},
                         "staticfiles": {"BACKEND": "whitenoise.storage.CompressedStaticFilesStorage"}}
    call_command("collectstatic", verbosity=0, interactive=False)
# Deliberately non-production fixture data. Never modifies the user's real accounts.
TEST_PASSPHRASE = secrets.token_urlsafe(30)
accounts = []
for name in ("patcha", "patchb"):
    account, _ = Pilot.objects.get_or_create(username=name)
    account.set_password(TEST_PASSPHRASE)
    account.must_change_password = False
    account.save()
    accounts.append(account)
room = Room.objects.create(host=accounts[0], state="briefing", game=args.game)
for account in accounts:
    Membership.objects.filter(user=account).delete()
    Membership.objects.create(user=account, room=room, ready=True)
(directory / "fixture.json").write_text(json.dumps({"base": base, "room": str(room.pk), "users": [a.username for a in accounts]}) + "\n")
credentials = directory / "credentials.json"
credentials.write_text(json.dumps({"users": [a.username for a in accounts], "password": TEST_PASSPHRASE}) + "\n")
credentials.chmod(0o600)

from hub.asgi import application as real_application
assets = {"/__probe__/probe.js": (args.assets / "probe.js", b"text/javascript"),
          "/__probe__/startup.js": (ROOT / "client/tests/startup-probe.js", b"text/javascript"),
          "/__probe__/startup-room.js": (ROOT / "client/tests/startup-room.js", b"text/javascript"),
          "/__probe__/launch.js": (ROOT / "client/tests/probe-launch.js", b"text/javascript"),
          "/__probe__/controls.css": (ROOT / "client/tests/browser-probe.css", b"text/css")}

async def respond(send, status, body, content_type=b"text/plain"):
    await send({"type": "http.response.start", "status": status,
                "headers": [(b"content-type", content_type), (b"content-length", str(len(body)).encode()), (b"cache-control", b"no-store")]})
    await send({"type": "http.response.body", "body": body})

async def application(scope, receive, send):
    if scope["type"] != "http":
        return await real_application(scope, receive, send)
    local = scope.get("client", ("",))[0] in {"127.0.0.1", "::1"}
    path = scope["path"]
    if args.ticket_delay_ms and path.endswith("/cabin/ticket/"):
        await asyncio.sleep(args.ticket_delay_ms / 1000)
    if args.asset_delay_ms and path.startswith("/static/lobby/") and ("cabin3d-app-" in path or path.endswith("cabin3d.bundle.js")):
        await asyncio.sleep(args.asset_delay_ms / 1000)
    if path.startswith("/__probe__/") and not local:
        return await respond(send, 403, b"Loopback only")
    if path in assets and scope["method"] == "GET":
        file, content_type = assets[path]
        return await respond(send, 200, file.read_bytes(), content_type)
    query = parse_qs(scope.get("query_string", b"").decode())
    if path == "/__probe__/ticket-fail/" and scope["method"] == "POST":
        return await respond(send, 403, b'{"error":"Local authorization failure fixture"}', b"application/json")
    if path == "/__probe__/launch" and scope["method"] == "GET":
        role = query.get("actor", [""])[0]
        if role not in {"a", "b", "layout"}: return await respond(send, 400, b"Unknown local actor")
        account = accounts[1 if role == "b" else 0]
        target = f"/rooms/{room.pk}/cabin/?probe=1&auto={role}"
        if query.get("kind") == ["startup"]:
            series = query.get("series", ["sample"])[0]
            if not series.isalnum() or len(series) > 30: return await respond(send, 400, b"Invalid series")
            target = f"/rooms/{room.pk}/cabin/?startup=1&actor={role}&series={series}"
            if query.get("prepare") == ["1"]:
                target = f"/rooms/{room.pk}/?startup=room&actor={role}&series={series}"
            fault = query.get("fault", [""])[0]
            if fault in {"asset", "ticket", "frame"}: target += "&fault=" + fault
        fixture = json.dumps({"username": account.username, "password": TEST_PASSPHRASE,
                              "target": target}).replace("<", "\\u003c")
        body = ('<!doctype html><html><head><meta charset="utf-8"><title>本地浏览器验收</title>'
                '<script type="module" src="/__probe__/launch.js"></script></head><body>'
                '<p id="launch-status">正在登录隔离的本地测试账号…</p>'
                '<script id="probe-fixture" type="application/json">' + fixture + '</script></body></html>').encode()
        return await respond(send, 200, body, b"text/html; charset=utf-8")
    if path == "/__probe__/layout" and scope["method"] == "GET":
        return await respond(send, 200, b'<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="/static/lobby/cabin3d.bundle.css"><link rel="stylesheet" href="/static/lobby/cabin3d-shell.css"></head><body></body></html>', b"text/html")
    if path == "/__probe__/coord" and scope["method"] == "GET":
        if query.get("run") != [RUN_ID]: return await respond(send, 403, b"Expired local probe run")
        status = {str(account.pk): json.loads(file.read_text()) for account in accounts
                  if (file := directory / f"report-{account.pk}.json").exists()}
        return await respond(send, 200, json.dumps(status).encode(), b"application/json")
    if path == "/__probe__/image" and scope["method"] == "POST":
        if dict(scope.get("headers", [])).get(b"origin", b"").decode() not in origins:
            return await respond(send, 403, b"Origin rejected")
        body = b""
        while True:
            event = await receive(); body += event.get("body", b"")
            if len(body) > 6000000: return await respond(send, 413, b"Image too large")
            if not event.get("more_body"): break
        try:
            payload = json.loads(body)
            if payload.get("run") != RUN_ID or payload.get("self") not in [a.pk for a in accounts] or not payload["png"].startswith("data:image/png;base64,"): raise ValueError()
            image = base64.b64decode(payload["png"].split(",", 1)[1], validate=True)
            if not image.startswith(b"\x89PNG\r\n\x1a\n"): raise ValueError()
        except (ValueError, KeyError, TypeError): return await respond(send, 400, b"Invalid local image")
        label = payload.get("label", "")
        if label and (not isinstance(label, str) or not re.fullmatch(r"[a-z0-9-]{1,40}", label)):
            return await respond(send, 400, b"Invalid image label")
        suffix = "-" + label if label else ""
        (directory / f"frame-{payload['self']}{suffix}.png").write_bytes(image)
        return await respond(send, 200, b"ok")
    if path == "/__probe__/report" and scope["method"] == "POST":
        headers = dict(scope.get("headers", []))
        if headers.get(b"origin", b"").decode() not in origins:
            return await respond(send, 403, b"Origin rejected")
        body = b""
        while True:
            event = await receive()
            body += event.get("body", b"")
            if len(body) > 65536: return await respond(send, 413, b"Report too large")
            if not event.get("more_body"): break
        try:
            report = json.loads(body)
            if report.get("run") != RUN_ID or type(report.get("self")) is not int or report["self"] not in [a.pk for a in accounts]: raise ValueError()
            allowed = {"run", "mode", "self", "stage", "cycles", "returns", "memory", "samples", "presence", "hud", "rejoin", "pointer", "layouts", "image", "warnings", "unhandled", "errors"}
            if set(report) - allowed: raise ValueError()
        except (ValueError, TypeError, AttributeError):
            return await respond(send, 400, b"Invalid report")
        prefix = "report-layout" if report.get("mode") == "layout" else "report"
        encoded = json.dumps(report, indent=2) + "\n"
        (directory / f"{prefix}-{report['self']}.json").write_text(encoded)
        # Keep completed evidence even if a browser later reloads the same actor.
        if report.get("stage") in {"自动验收完成", "5次退出重进完成", "布局验收完成", "V2浏览器驾驶完成"}:
            (directory / f"accepted-{prefix}-{report['self']}.json").write_text(encoded)
        if report.get("cycles") == 20 and report.get("stage") == "20轮交互完成":
            (directory / f"accepted-cycles-{report['self']}.json").write_text(encoded)
        return await respond(send, 200, b"ok")
    if path == "/__probe__/startup-report" and scope["method"] == "POST":
        if dict(scope.get("headers", [])).get(b"origin", b"").decode() not in origins:
            return await respond(send, 403, b"Origin rejected")
        body = b""
        while True:
            event = await receive(); body += event.get("body", b"")
            if len(body) > 65536: return await respond(send, 413, b"Report too large")
            if not event.get("more_body"): break
        try:
            payload = json.loads(body)
            if payload.get("run") != RUN_ID or payload.get("actor") not in {"a", "b"}: raise ValueError()
            if not isinstance(payload.get("series"), str) or not payload["series"].isalnum() or len(payload["series"]) > 30: raise ValueError()
            if type(payload.get("sample")) is not int or not 0 <= payload["sample"] <= 2: raise ValueError()
        except (ValueError, TypeError, AttributeError): return await respond(send, 400, b"Invalid startup report")
        (directory / f"startup-{payload['series']}-{payload['actor']}-{payload['sample']}.json").write_text(json.dumps(payload, indent=2) + "\n")
        return await respond(send, 200, b"ok")
    if local and query.get("startup") == ["room"] and path == f"/rooms/{room.pk}/":
        messages = []
        async def collect_room(message): messages.append(message)
        await real_application(scope, receive, collect_room)
        if messages[0].get("status") == 200:
            body = b"".join(message.get("body", b"") for message in messages[1:])
            series = query.get("series", ["sample"])[0]
            actor = query.get("actor", ["a"])[0]
            if not series.isalnum() or actor not in {"a", "b"}: return await respond(send, 400, b"Invalid startup preparation")
            target = f"/rooms/{room.pk}/cabin/?startup=1&actor={actor}&series={series}"
            inject = '<script id="startup-room-config" type="application/json">' + json.dumps({"target": target}).replace("<", "\\u003c") + '</script><script defer src="/__probe__/startup-room.js"></script>'
            body = body.replace(b"</head>", (inject + "</head>").encode())
            start = dict(messages[0]);start["headers"] = [(k,v) for k,v in start["headers"] if k.lower() != b"content-length"] + [(b"content-length", str(len(body)).encode())]
            await send(start);await send({"type": "http.response.body", "body": body})
            return
        for message in messages: await send(message)
        return
    if local and path.endswith("/cabin/") and query.get("startup") == ["1"]:
        messages = []
        async def collect_startup(message): messages.append(message)
        await real_application(scope, receive, collect_startup)
        if messages[0].get("status") == 200:
            body = b"".join(message.get("body", b"") for message in messages[1:])
            actor = query.get("actor", ["a"])[0]
            fault = query.get("fault", [""])[0]
            fixture = json.dumps({"run": RUN_ID, "actor": actor, "fault": fault}).replace("<", "\\u003c")
            if fault == "asset":
                body = re.sub(rb'(?<=href=")/static/lobby/cabin3d-app-[a-f0-9]{12}\.js', b"/__probe__/missing-app.js", body)
            if fault == "ticket":
                body = re.sub(rb'"ticketUrl": "[^"]+"', b'"ticketUrl": "/__probe__/ticket-fail/"', body)
            inject = '<script id="startup-probe-config" type="application/json">' + fixture + '</script><script src="/__probe__/startup.js"></script>'
            body = body.replace(b"<head>", ("<head>" + inject).encode())
            start = dict(messages[0]);start["headers"] = [(k,v) for k,v in start["headers"] if k.lower() != b"content-length"] + [(b"content-length", str(len(body)).encode())]
            await send(start);await send({"type": "http.response.body", "body": body})
            return
        for message in messages: await send(message)
        return
    if local and path.endswith("/cabin/") and query.get("probe") == ["1"]:
        messages = []
        async def collect(message): messages.append(message)
        await real_application(scope, receive, collect)
        if messages[0].get("status") == 200:
            body = b"".join(message.get("body", b"") for message in messages[1:])
            body = body.replace(b"/static/lobby/cabin3d.bundle.js", b"/__probe__/probe.js")
            body = re.sub(rb'(?<=src=")/static/lobby/cabin3d-start-[a-f0-9]{12}\.js', b"/__probe__/probe.js", body)
            body = body.replace(b"</head>", ('<meta name="browser-probe-run" content="' + RUN_ID + '"><link rel="stylesheet" href="/__probe__/controls.css"></head>').encode())
            start = dict(messages[0]);start["headers"] = [(k,v) for k,v in start["headers"] if k.lower() != b"content-length"] + [(b"content-length", str(len(body)).encode())]
            await send(start);await send({"type": "http.response.body", "body": body})
            return
        for message in messages: await send(message)
        return
    return await real_application(scope, receive, send)

if __name__ == "__main__":
    import uvicorn
    print(json.dumps({"base": base, "room": str(room.pk), "probe": "append ?probe=1 to the authenticated cabin URL"}), flush=True)
    uvicorn.run(application, host="127.0.0.1", port=args.port, lifespan="off", log_level="warning")
