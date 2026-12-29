from django.urls import include, path
from .health import health

urlpatterns = [path("healthz/", health, name="health"), path("", include("lobby.urls"))]
