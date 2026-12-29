from django.shortcuts import redirect
from django.utils import timezone
from django.conf import settings
from django.core.exceptions import DisallowedHost
from django.http import HttpResponseBadRequest
from time import perf_counter


def peer_ip(request):
    # Never trust a caller-supplied forwarding header. Configure the proxy separately.
    return request.META.get("REMOTE_ADDR")


class ResponseBoundaryMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        started = perf_counter()
        try:
            request.get_host()
        except DisallowedHost:
            response = HttpResponseBadRequest("无效的站点地址。")
        else:
            response = self.get_response(request)
        sockets = " ".join(origin.replace("https://", "wss://").replace("http://", "ws://") for origin in settings.CABIN_ORIGINS)
        response["Content-Security-Policy"] = (
            "default-src 'self'; script-src 'self'; style-src 'self'; "
            f"img-src 'self' data:; connect-src 'self' {sockets}; object-src 'none'; "
            "base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
        )
        response["Permissions-Policy"] = "camera=(), microphone=(), geolocation=(), fullscreen=(self)"
        response["Cache-Control"] = "no-store"
        response["Server-Timing"] = f"app;dur={max(0.0, (perf_counter() - started) * 1000):.1f}"
        return response


class PrivateBoundaryMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if request.user.is_authenticated:
            issued = request.session.get("issued_at")
            expired_temporary = request.user.must_change_password and (
                not request.user.temporary_expires_at or request.user.temporary_expires_at <= timezone.now()
            )
            if not isinstance(issued, (float, int)) or timezone.now().timestamp() - issued > 8 * 3600 or expired_temporary:
                from django.contrib.auth import logout
                logout(request)
                return redirect("login")
            if request.user.must_change_password and request.path not in ("/password/", "/logout/") and not request.path.startswith("/static/"):
                return redirect("password")
        return self.get_response(request)
