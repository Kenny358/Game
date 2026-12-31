"""Frozen protocol selection and capabilities; V1 stays byte-compatible."""
from django.conf import settings

V2_REVISION = "flight-v2.0"
GAME_MODES = {"flight": (1, "cloud-training"), "flight_mvp": (2, "cloud-flight")}
GAME_MODES["flight_coop"] = (3, "cloud-flight")
GAME_MODES["flight_maintenance"] = (4, "cloud-flight")
GAME_MODES["flight_shift"] = (5, "cloud-flight")

def max_players(game):
    return 3 if game == "flight_shift" else 6
DRIVING_ACTIONS = ("grab", "drop", "give", "enter_cockpit", "leave_cockpit",
                   "toggle_door", "toggle_autopilot", "toggle_gear", "restart_flight")
ACTION_FIELDS = {name: set() for name in DRIVING_ACTIONS}
ACTION_FIELDS.update(grab={"item"}, give={"target"}, microwave=set(), serve_passenger={"targetId"})
ERROR_CODES = ("BAD_PACKET", "STALE_RUN", "ACTION_ID_REUSED", "ACTION_ID_OLD", "RATE_LIMITED",
               "NOT_AVAILABLE", "NOT_HOST", "WRONG_PHASE", "NOT_PILOT", "SEAT_OCCUPIED",
               "HANDS_FULL", "OUT_OF_REACH", "BLOCKED", "NO_SAFE_EXIT", "AUTOPILOT_REQUIRED",
               "ITEM_UNAVAILABLE", "TARGET_UNAVAILABLE", "EMPTY_HANDS", "INPUT_INVALID")


def game_spec(game):
    if (game not in GAME_MODES or (game == "flight_mvp" and not settings.HUB_FLIGHT_V2_ENABLED)
            or (game == "flight_coop" and not settings.HUB_COOP_ENABLED)
            or (game == "flight_maintenance" and not settings.HUB_FLIGHT_V4_ENABLED)
            or (game == "flight_shift" and not settings.HUB_FLIGHT_V5_ENABLED)):
        raise ValueError("该房间类型尚未开放。")
    protocol, mode = GAME_MODES[game]
    return {"game": game, "protocol": protocol, "mode": mode}


def capabilities():
    return {"driving": True, "meals": False, "crewModels": False,
            "actions": list(DRIVING_ACTIONS), "revision": V2_REVISION}
