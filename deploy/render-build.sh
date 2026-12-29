#!/usr/bin/env bash
set -euo pipefail
python -m pip install --disable-pip-version-check -r requirements-production.txt
python manage.py check --deploy --fail-level WARNING
python manage.py collectstatic --noinput
# Free web services do not support a pre-deploy command or an interactive shell.
python manage.py migrate --noinput
