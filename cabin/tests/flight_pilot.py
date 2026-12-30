"""Deterministic test pilot. Sends controls only; never sets authoritative positions."""


def clamp(value, low=-1.0, high=1.0):
    return max(low, min(high, value))


def controls(snapshot):
    f, phase = snapshot["flight"], snapshot["phase"]
    throttle = pitch = roll = 0.0
    brake = False
    if phase in {"boarding", "takeoff"}:
        throttle = 1.0
        pitch = 0.65 if f["speedKmh"] > 205 else 0.0
    elif phase == "approach":
        target_throttle = 58 / (110 * 0.86)
        throttle = clamp((target_throttle - f["throttle"]) * 3)
        distance, altitude = f["thresholdDistanceM"], f["altitudeM"]
        target_altitude = max(3.0, distance * 0.105 + 3) if distance > 0 else -2.0
        vertical = clamp((target_altitude - altitude) * 0.9 - f["verticalSpeedMps"] * 0.12, -18, 12)
        pitch = clamp(vertical / 24)
        roll = clamp(-f["lateralOffsetM"] * 0.03 - f["rollDeg"] * 0.06)
    elif phase == "rollout":
        throttle, brake = -1.0, True
    return {"pilotThrottle": throttle, "pilotPitch": pitch, "pilotRoll": roll, "pilotBrake": brake}
