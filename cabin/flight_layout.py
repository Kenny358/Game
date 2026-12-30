"""V2 interaction anchors use the existing authoritative cabin, not offline geometry."""
from .layout import COLLIDERS, SPAWNS, public_layout

BULKHEADS = [
    {"id": "bulkhead_left", "x": -1.21, "z": -5.35, "width": 1.38, "depth": 0.24, "height": 2.65},
    {"id": "bulkhead_right", "x": 1.21, "z": -5.35, "width": 1.38, "depth": 0.24, "height": 2.65},
]
CONSOLE = {"id": "cockpit_console", "x": 0, "z": -6.95, "width": 3.4, "depth": 0.65, "height": 1.05}
FLIGHT_COLLIDERS = [*COLLIDERS[:-1], *BULKHEADS, CONSOLE]

STATIONS = {
    "pilotSeat": {"id": "pilot_seat", "name": "驾驶位", "x": -0.42, "y": 0.95, "z": -6.15, "reach": 1.95},
    "cabinDoor": {"id": "cabin_door", "name": "登机舱门", "x": -1.72, "y": 1.15, "z": 6.1, "reach": 2.05},
    "microwave": {"id": "microwave", "name": "配餐微波炉", "x": 1.28, "y": 1.22, "z": 5.32, "reach": 1.95},
}


def public_flight_layout():
    base = public_layout()
    return {**base, "colliders": [dict(box) for box in FLIGHT_COLLIDERS],
            "bulkheadWalls": [dict(box) for box in BULKHEADS], "cockpitConsole": dict(CONSOLE),
            "stations": {key: dict(value) for key, value in STATIONS.items()},
            "spawns": [list(p) for p in SPAWNS],
            "interaction": {"grabReach": 1.85, "giveReach": 1.7, "rangeMetric": "horizontal", "facingDot": 0.25}}


def visible_station(player, target, colliders=COLLIDERS):
    origin = (player.x, 1.56, player.z)
    delta = (target["x"] - origin[0], target["y"] - origin[1], target["z"] - origin[2])
    for box in colliders:
        # Heights are interaction occluders; walking retains the V1 rectangles.
        height = box.get("height", 1.15 if box["z"] < -6 else 1.1)
        bounds = ((box["x"] - box["width"] / 2, box["x"] + box["width"] / 2),
                  (0, height), (box["z"] - box["depth"] / 2, box["z"] + box["depth"] / 2))
        low, high = 0.0, 1.0
        for value, direction, (a, b) in zip(origin, delta, bounds):
            if abs(direction) < 1e-9:
                if not a <= value <= b:
                    high = -1
                    break
            else:
                left, right = sorted(((a - value) / direction, (b - value) / direction))
                low, high = max(low, left), min(high, right)
        if low <= high and high > 0.02 and low < 0.98:
            return False
    return True
