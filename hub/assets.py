"""Only builder-generated content-addressed cabin assets are immutable."""
import re

_FINGERPRINT = re.compile(r"/static/lobby/cabin3d-(?:app|start|style|shell)-[a-f0-9]{12}\.(?:js|css)$")


def immutable_cabin_file(path, url):
    return bool(_FINGERPRINT.search(url))
