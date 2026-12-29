"""Render entry point; the reviewed deployment is a single private-beta instance."""
import os
from pathlib import Path
import runpy
import sys

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "hub.settings")
if os.environ.get("HUB_ENV") != "production":
    raise SystemExit("Cloud startup requires HUB_ENV=production.")
os.environ["HUB_PORT"] = os.environ.get("PORT", "10000")

import django
django.setup()
from django.core.management import call_command

if os.environ.get("HUB_BOOTSTRAP_ACCOUNTS"):
    call_command("bootstrap_pilots", verbosity=0)
    os.environ.pop("HUB_BOOTSTRAP_ACCOUNTS", None)
call_command("cleanup_hub", verbosity=0)
runpy.run_path(str(ROOT / "run_cabin.py"), run_name="__main__")
