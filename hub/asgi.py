import os

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "hub.settings")
from django.core.asgi import get_asgi_application

http_application = get_asgi_application()

from channels.auth import AuthMiddlewareStack
from channels.routing import ProtocolTypeRouter, URLRouter
from channels.security.websocket import OriginValidator
from django.conf import settings
from django.contrib.staticfiles.handlers import ASGIStaticFilesHandler
from django.urls import path
from cabin.realtime import CabinConsumer
from .network import AuthWorkGuard

if settings.DEBUG:
    http_application = ASGIStaticFilesHandler(http_application)

application = AuthWorkGuard(ProtocolTypeRouter({
    "http": http_application,
    "websocket": OriginValidator(AuthMiddlewareStack(URLRouter([
        path("ws/cabin/<uuid:room_id>/", CabinConsumer.as_asgi()),
    ])), settings.CABIN_ORIGINS),
}))
