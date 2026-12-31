"""Separate protocol 4 action schema; do not widen the frozen driving schema."""
from .protocol import DRIVING_ACTIONS

REVISION = "flight-maintenance-v1.0"
ACTION_FIELDS = {name: set() for name in DRIVING_ACTIONS}
ACTION_FIELDS.update(grab={"item"}, give={"target"}, repair_hazard={"hazardId"})


def capabilities():
    return {"driving": True, "maintenance": True, "meals": False, "crewModels": False,
            "revision": REVISION, "actions": list(ACTION_FIELDS)}
