"""Metres in a shared cabin-local coordinate system; -Z points to the cockpit."""
WIDTH = 3.8
LENGTH = 15.0
HEIGHT = 2.65
RADIUS = 0.23
SPEED = 2.25
SEATS = [{"x": x, "z": z} for z in (-3.7, -1.8, 0.1, 2.0) for x in (-1.48, -0.91, 0.91, 1.48)]
COUNTERS = [
    {"x": -1.32, "z": 4.7, "width": 0.86, "depth": 1.8, "height": 0.92},
    {"x": 1.32, "z": 4.7, "width": 0.86, "depth": 1.8, "height": 0.92},
]
COLLIDERS = [
    {"x": s["x"], "z": s["z"], "width": 0.55, "depth": 0.86} for s in SEATS
] + COUNTERS + [{"x": 0, "z": -6.65, "width": 3.8, "depth": 0.32}]
SPAWNS = [(x, z) for z in (5.9, 6.65, 5.15) for x in (-0.32, 0.32)]
ITEMS = [
    {"id": "coffee", "kind": "coffee", "name": "热咖啡", "x": 1.26, "y": 0.99, "z": 4.12},
    {"id": "water", "kind": "bottle", "name": "瓶装水", "x": 1.26, "y": 0.99, "z": 4.7},
    {"id": "meal", "kind": "meal", "name": "餐盒", "x": 1.26, "y": 0.99, "z": 5.25},
    {"id": "parcel", "kind": "parcel", "name": "小包裹", "x": -1.26, "y": 0.99, "z": 4.12},
    {"id": "pillow", "kind": "pillow", "name": "抱枕", "x": -1.26, "y": 0.99, "z": 4.7},
    {"id": "cup", "kind": "coffee", "name": "空纸杯", "x": -1.26, "y": 0.99, "z": 5.25},
]


def public_layout():
    return {"width": WIDTH, "length": LENGTH, "height": HEIGHT, "radius": RADIUS,
            "speed": SPEED, "seats": SEATS, "counters": COUNTERS, "colliders": COLLIDERS}
