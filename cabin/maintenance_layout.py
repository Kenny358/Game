"""Frozen maintenance experiment layout; no additional full-gameplay systems."""
from .layout import HEIGHT, LENGTH, RADIUS, SPEED

MAINT_WIDTH = 5.0
MAINT_SEATS = [
    {"x": x, "z": z}
    for z in (-3.7, -1.8, 0.1, 2.0)
    for x in (-2.05, -1.45, 1.45, 2.05)
]
MAINT_COUNTERS = [
    {"x": -1.85, "z": 4.7, "width": 0.92, "depth": 1.85, "height": 0.92},
    {"x": 1.85, "z": 4.7, "width": 0.92, "depth": 1.85, "height": 0.92},
]
MAINT_BULKHEADS = [
    {"id": "bulkhead_left", "x": -1.55, "z": -5.35, "width": 1.90, "depth": 0.24, "height": 2.65},
    {"id": "bulkhead_right", "x": 1.55, "z": -5.35, "width": 1.90, "depth": 0.24, "height": 2.65},
]
MAINT_CONSOLE = {"id": "cockpit_console", "x": 0, "z": -6.95, "width": 4.4, "depth": 0.65, "height": 1.05}
MAINT_COLLIDERS = (
    [{"x": s["x"], "z": s["z"], "width": 0.56, "depth": 0.86} for s in MAINT_SEATS]
    + MAINT_COUNTERS
    + MAINT_BULKHEADS
    + [MAINT_CONSOLE]
)
MAINT_SPAWNS = [(x, z) for z in (5.85, 6.55, 5.10) for x in (-0.48, 0.48)]

MAINT_STATIONS = {
    "pilotSeat": {"id": "pilot_seat", "name": "驾驶位", "x": -0.42, "y": 0.95, "z": -6.15, "reach": 2.05},
    "cabinDoor": {"id": "cabin_door", "name": "登机舱门", "x": -2.32, "y": 1.15, "z": 6.1, "reach": 2.2},
    "microwave": {"id": "microwave", "name": "配餐微波炉", "x": 1.80, "y": 1.22, "z": 5.32, "reach": 2.05},
}


def walkable(x, z, players=(), ignore=None, colliders=MAINT_COLLIDERS):
    if abs(x) > MAINT_WIDTH / 2 - RADIUS - .06 or abs(z) > LENGTH / 2 - RADIUS - .16:
        return False
    for box in colliders:
        nx=max(box['x']-box['width']/2,min(x,box['x']+box['width']/2))
        nz=max(box['z']-box['depth']/2,min(z,box['z']+box['depth']/2))
        if (x-nx)**2+(z-nz)**2 < RADIUS**2:return False
    return all(p.id==ignore or (x-p.x)**2+(z-p.z)**2 >= (2*RADIUS)**2 for p in players)

def moved(x,z,yaw,forward,strafe,dt,players=(),ignore=None,colliders=MAINT_COLLIDERS):
    import math
    scale=max(1.,math.hypot(forward,strafe))
    dx=(-math.sin(yaw)*forward+math.cos(yaw)*strafe)*SPEED*dt/scale
    dz=(-math.cos(yaw)*forward-math.sin(yaw)*strafe)*SPEED*dt/scale
    if walkable(x+dx,z,players,ignore,colliders):x+=dx
    if walkable(x,z+dz,players,ignore,colliders):z+=dz
    return x,z

def public_maintenance_layout():
    return {'width':MAINT_WIDTH,'length':LENGTH,'height':HEIGHT,'radius':RADIUS,'speed':SPEED,
            'seats':[dict(x) for x in MAINT_SEATS],'counters':[dict(x) for x in MAINT_COUNTERS],
            'colliders':[dict(x) for x in MAINT_COLLIDERS],
            'bulkheadWalls':[dict(x) for x in MAINT_BULKHEADS],'cockpitConsole':dict(MAINT_CONSOLE),
            'stations':{k:dict(v) for k,v in MAINT_STATIONS.items()},
            'spawns':[list(x) for x in MAINT_SPAWNS],
            'interaction':{'grabReach':1.85,'giveReach':1.7,'rangeMetric':'horizontal','facingDot':.25}}
