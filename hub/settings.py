"""Local preview by default. Production requires explicit secrets and PostgreSQL."""
import os
import secrets
from datetime import timedelta
from pathlib import Path
from ipaddress import ip_network
from urllib.parse import urlsplit

from django.core.exceptions import ImproperlyConfigured
from .assets import immutable_cabin_file

BASE_DIR = Path(__file__).resolve().parent.parent
RUN_MODE = os.environ.get("HUB_ENV", "local")
if RUN_MODE not in {"local", "production"}:
    raise ImproperlyConfigured("HUB_ENV must be local or production.")
PRODUCTION = RUN_MODE == "production"
HUB_FLIGHT_V2_ENABLED = os.environ.get("HUB_FLIGHT_V2_ENABLED", "0" if PRODUCTION else "1") == "1"
HUB_COOP_ENABLED = os.environ.get("HUB_COOP_ENABLED", "0") == "1"
HUB_FLIGHT_V4_ENABLED = os.environ.get("HUB_FLIGHT_V4_ENABLED", "0") == "1"
HUB_FLIGHT_V5_ENABLED = os.environ.get("HUB_FLIGHT_V5_ENABLED", "0") == "1"
DEBUG = not PRODUCTION
DATA_DIR = Path(os.environ.get("HUB_DATA_DIR", BASE_DIR / "var"))
DATA_DIR.mkdir(parents=True, exist_ok=True, mode=0o700)
SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY", "")
if not SECRET_KEY:
    if PRODUCTION:
        raise ImproperlyConfigured("Production requires DJANGO_SECRET_KEY.")
    secret_file = DATA_DIR / "local-secret"
    try:
        fd = os.open(secret_file, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
    except FileExistsError:
        pass
    else:
        with os.fdopen(fd, "w") as file:
            file.write(secrets.token_urlsafe(64))
    SECRET_KEY = secret_file.read_text().strip()
if PRODUCTION and len(SECRET_KEY) < 50:
    raise ImproperlyConfigured("Production secret must have at least 50 characters.")

ALLOWED_HOSTS = ["localhost", "127.0.0.1", "[::1]"]
if PRODUCTION:
    ALLOWED_HOSTS = [h.strip() for h in os.environ.get("HUB_HOSTS", "").split(",") if h.strip()]
    render_host = os.environ.get("RENDER_EXTERNAL_HOSTNAME", "").strip()
    if render_host and render_host not in ALLOWED_HOSTS:
        ALLOWED_HOSTS.append(render_host)
    if not ALLOWED_HOSTS or any("*" in h or "/" in h or ";" in h or " " in h for h in ALLOWED_HOSTS):
        raise ImproperlyConfigured("Set HUB_HOSTS to exact hostnames; wildcards are forbidden.")
    if not all(os.environ.get(key) for key in ("PGDATABASE", "PGUSER", "PGPASSWORD", "PGHOST")):
        raise ImproperlyConfigured("Production requires a private PostgreSQL connection.")

INSTALLED_APPS = [
    "django.contrib.auth", "django.contrib.contenttypes", "django.contrib.sessions",
    "django.contrib.messages", "django.contrib.staticfiles", "axes", "lobby", "cabin",
]
MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "lobby.middleware.ResponseBoundaryMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
    "lobby.middleware.PrivateBoundaryMiddleware",
    "axes.middleware.AxesMiddleware",
]
if PRODUCTION:
    MIDDLEWARE.insert(1, "whitenoise.middleware.WhiteNoiseMiddleware")
ROOT_URLCONF = "hub.urls"
WSGI_APPLICATION = "hub.wsgi.application"
ASGI_APPLICATION = "hub.asgi.application"
CABIN_ORIGINS = ["http://127.0.0.1:8000", "http://localhost:8000"]
if PRODUCTION:
    CABIN_ORIGINS = ["https://" + host for host in ALLOWED_HOSTS]
if os.environ.get("HUB_WS_ORIGINS"):
    CABIN_ORIGINS = [origin.strip() for origin in os.environ["HUB_WS_ORIGINS"].split(",")]
    if any("*" in origin or urlsplit(origin).scheme not in ({"https"} if PRODUCTION else {"http", "https"})
           or not urlsplit(origin).hostname or urlsplit(origin).path or urlsplit(origin).query
           or urlsplit(origin).fragment or urlsplit(origin).username or ";" in origin
           for origin in CABIN_ORIGINS):
        raise ImproperlyConfigured("WebSocket origins must be exact trusted origins.")
TEMPLATES = [{"BACKEND": "django.template.backends.django.DjangoTemplates", "APP_DIRS": True,
              "OPTIONS": {"context_processors": [
                  "django.template.context_processors.request", "django.contrib.auth.context_processors.auth",
                  "django.contrib.messages.context_processors.messages",
              ]}}]
DATABASES = {"default": {"ENGINE": "django.db.backends.sqlite3", "NAME": DATA_DIR / "hub.sqlite3",
                         "OPTIONS": {"timeout": 20, "transaction_mode": "IMMEDIATE"}}}
if PRODUCTION:
    DATABASES = {"default": {"ENGINE": "django.db.backends.postgresql",
        "NAME": os.environ["PGDATABASE"], "USER": os.environ["PGUSER"],
        "PASSWORD": os.environ["PGPASSWORD"], "HOST": os.environ["PGHOST"],
        "PORT": os.environ.get("PGPORT", "5432"), "CONN_MAX_AGE": 60}}

AUTH_USER_MODEL = "lobby.Pilot"
AUTHENTICATION_BACKENDS = ["axes.backends.AxesStandaloneBackend", "django.contrib.auth.backends.ModelBackend"]
PASSWORD_HASHERS = ["django.contrib.auth.hashers.Argon2PasswordHasher"]
AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator", "OPTIONS": {"min_length": 15}},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]
AXES_FAILURE_LIMIT = 8
AXES_COOLOFF_TIME = timedelta(minutes=5)
AXES_LOCKOUT_PARAMETERS = ["username", "ip_address"]
AXES_RESET_ON_SUCCESS = True
AXES_RESET_COOL_OFF_ON_FAILURE_DURING_LOCKOUT = False
AXES_LOCKOUT_TEMPLATE = "lobby/locked.html"
AXES_ALLOWED_CORS_ORIGINS = []
AXES_VERBOSE = False
AXES_CLIENT_IP_CALLABLE = "lobby.middleware.peer_ip"
AXES_SENSITIVE_PARAMETERS = ["username", "ip_address", "password", "old_password", "new_password1", "new_password2"]

LOGIN_URL = "/login/"
LOGIN_REDIRECT_URL = "/"
LOGOUT_REDIRECT_URL = "/login/"
SESSION_ENGINE = "django.contrib.sessions.backends.db"
SESSION_COOKIE_NAME = "__Host-flight_session" if PRODUCTION else "flight_session"
SESSION_COOKIE_HTTPONLY = True
SESSION_COOKIE_SECURE = PRODUCTION
SESSION_COOKIE_SAMESITE = "Lax"
SESSION_COOKIE_AGE = 8 * 60 * 60
SESSION_EXPIRE_AT_BROWSER_CLOSE = True
CSRF_COOKIE_HTTPONLY = True
CSRF_COOKIE_SECURE = PRODUCTION
CSRF_COOKIE_SAMESITE = "Lax"
SECURE_SSL_REDIRECT = PRODUCTION
SECURE_REDIRECT_EXEMPT = [r"^healthz/$"]
SECURE_HSTS_SECONDS = 31536000 if PRODUCTION else 0
SECURE_HSTS_INCLUDE_SUBDOMAINS = PRODUCTION
SECURE_HSTS_PRELOAD = PRODUCTION
SECURE_CONTENT_TYPE_NOSNIFF = True
# no-referrer can turn form POST Origin into "null"; retain same-site CSRF signals.
SECURE_REFERRER_POLICY = "same-origin"
X_FRAME_OPTIONS = "DENY"
# Uvicorn validates the proxy peer before changing the ASGI scheme/client.
# Do not let Django independently trust a forwarded header from an untrusted peer.
SECURE_PROXY_SSL_HEADER = None
HUB_PROXY_IPS = os.environ.get("HUB_PROXY_IPS", "127.0.0.1,::1")
try:
    for proxy in HUB_PROXY_IPS.split(","):
        network = ip_network(proxy.strip(), strict=False)
        if PRODUCTION and network.prefixlen == 0:
            raise ValueError("unrestricted proxy")
except ValueError as error:
    raise ImproperlyConfigured("Proxy peers must be explicit IP addresses or CIDRs; wildcard trust is forbidden.") from error
DATA_UPLOAD_MAX_MEMORY_SIZE = 16 * 1024
DATA_UPLOAD_MAX_NUMBER_FIELDS = 20
FILE_UPLOAD_MAX_MEMORY_SIZE = 0
STATIC_URL = "/static/"
STATIC_ROOT = DATA_DIR / "static"
WHITENOISE_IMMUTABLE_FILE_TEST = immutable_cabin_file
if PRODUCTION:
    STORAGES = {
        "default": {"BACKEND": "django.core.files.storage.FileSystemStorage"},
        "staticfiles": {"BACKEND": "whitenoise.storage.CompressedStaticFilesStorage"},
    }
LANGUAGE_CODE = "zh-hans"
TIME_ZONE = "UTC"
USE_TZ = True
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
