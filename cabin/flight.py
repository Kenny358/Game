"""Small fixed-step flight game. Metres/seconds internally; no I/O or wall clock."""
from dataclasses import dataclass

ROUTE = {"id": "flatville", "name": "平地国际机场", "shortName": "Flatville", "skyTheme": "sunny",
         "distanceKm": 12.0, "runwayLengthM": 920, "runwayWidthM": 50, "mountainHeightM": 0,
         "hazardRate": 0, "turbulenceStrength": 0}
TIME_SCALE = 1.45
CRUISE_ALTITUDE_M = 600.0
ACTIVE_PHASES = {"takeoff", "cruise", "approach", "rollout"}


def clamp(value, low, high):
    return max(low, min(high, value))


@dataclass
class Flight:
    phase: str = "boarding"
    throttle: float = 0.0
    braking: bool = False
    speed: float = 0.0
    altitude: float = 0.0
    vertical_speed: float = 0.0
    pitch: float = 0.0
    roll: float = 0.0
    lateral: float = 0.0
    threshold: float = 12000.0  # Signed distance to the arrival runway threshold.
    runway_pos: float = 0.0
    takeoff_roll: float = 0.0
    door_open: bool = True
    gear_down: bool = True
    autopilot: bool = False
    belly: bool = False
    hull: float = 100.0
    elapsed: float = 0.0
    touchdown_speed: float = 0.0
    go_arounds: int = 0
    warning: str | None = None
    paused: bool = False
    pause_reason: str | None = None
    report: dict | None = None

    def finish(self, outcome):
        if self.report is not None:
            return
        self.phase, self.autopilot = "debrief", False
        self.paused, self.pause_reason, self.warning = False, None, None
        grade = "F"
        if outcome == "runway":
            grade = "B" if self.belly or not 110 <= self.runway_pos <= 773 else "A"
        self.report = {"outcome": outcome, "grade": grade, "bellyLanding": self.belly,
                       "hull": round(self.hull, 2), "elapsedSec": round(self.elapsed, 2),
                       "touchdownSpeedKmh": round(self.touchdown_speed * 3.6, 2),
                       "runwayPosM": round(self.runway_pos, 2), "servedCount": 0,
                       "targetServeCount": 0, "serviceEnabled": False, "goArounds": self.go_arounds}

    def step(self, dt, axes, pilot_present):
        if self.phase == "debrief" or self.paused:
            return
        throttle, pitch, roll, brake = axes
        self.braking = False
        self.warning = None
        if self.phase == "boarding":
            if self.door_open or not pilot_present:
                self.throttle, self.speed = 0.0, 0.0
                if throttle > 0 and self.door_open:
                    self.warning = "CLOSE_DOOR"
                return
            self.throttle = clamp(self.throttle + throttle * 0.45 * dt, 0, 1)
            if self.throttle <= 0.22:
                return
            self.phase = "takeoff"
        self.elapsed += dt
        if self.elapsed >= 360:
            self.finish("timeout")
            return
        if self.phase == "rollout":
            braking = bool(brake or throttle < 0)
            self.braking = braking
            self.throttle = max(0.0, self.throttle - (1.8 if braking else 0.6) * dt)
            deceleration = (10 if braking else 1.2) + (2 if self.belly else 0) - self.throttle * 4
            self.speed = max(0.0, self.speed - deceleration * dt)
            self.runway_pos += self.speed * dt
            self.lateral += roll * 4 * dt
            if abs(self.lateral) > ROUTE["runwayWidthM"] / 2 and self.speed > 3:
                self.hull = 0
                self.finish("crash")
            elif self.runway_pos >= 920 and self.speed > 22 / 3.6:
                self.finish("overrun")
            elif self.speed <= 3.5 / 3.6 or self.runway_pos >= 920:
                self.finish("runway")
            return
        if self.autopilot:
            self.throttle += (0.80 - self.throttle) * min(1, dt)
            target_pitch = clamp((CRUISE_ALTITUDE_M - self.altitude) * 0.12, -9, 9)
            target_roll = clamp(-self.lateral * 0.12, -12, 12)
        else:
            self.throttle = clamp(self.throttle + throttle * 0.45 * dt, 0, 1)
            target_pitch, target_roll = pitch * 12, roll * 20
        self.pitch += (target_pitch - self.pitch) * min(1, 3 * dt)
        self.roll += (target_roll - self.roll) * min(1, 3 * dt)
        desired_speed = max(0.0, 110 * self.throttle * (0.86 if self.gear_down else 0.94) - self.pitch * 0.20)
        self.speed = max(0.0, self.speed + clamp((desired_speed - self.speed) * 0.5, -8, 4) * dt)
        if self.phase == "takeoff":
            if self.altitude <= 0:
                self.takeoff_roll += self.speed * dt
            self.vertical_speed = max(0.0, self.pitch * 2) if self.speed >= 58 else 0.0
            self.altitude += self.vertical_speed * dt
            if self.takeoff_roll >= 920 and self.altitude <= 0:
                self.finish("overrun")
            elif self.altitude >= 180:
                self.phase = "cruise"
            return
        self.vertical_speed = self.pitch * 2 - (15 if self.speed < 40 else 0)
        if self.speed < 40:
            self.warning = "STALL"
        self.altitude = max(0.0, self.altitude + self.vertical_speed * dt)
        self.lateral += self.roll * 0.8 * dt
        self.threshold -= self.speed * TIME_SCALE * dt
        if self.phase == "cruise" and self.threshold <= 6000:
            self.warning = "RETURN_TO_COCKPIT"
        if self.phase == "cruise" and self.threshold <= 4000:
            self.phase = "approach"
            if not pilot_present:
                self.threshold = 4000.0
                self.paused, self.pause_reason = True, "awaiting_pilot"
                return
            self.autopilot = False
        if self.altitude <= 0:
            position = -self.threshold
            if self.phase != "approach" or position < 0:
                self.finish("water")
            elif position > 920 or abs(self.lateral) > ROUTE["runwayWidthM"] / 2 or self.vertical_speed < -8 or abs(self.roll) > 12:
                self.hull = 0
                self.finish("crash")
            elif not self.gear_down and self.speed > 300 / 3.6:
                self.hull = 0
                self.finish("crash")
            else:
                self.phase, self.runway_pos = "rollout", position
                self.belly = not self.gear_down
                self.hull -= 32 if self.belly else (10 if self.speed > 265 / 3.6 else 0)
                self.touchdown_speed = self.speed
                self.pitch = self.roll = self.vertical_speed = 0.0
            return
        if self.phase == "approach" and self.threshold < -920:
            if self.go_arounds >= 1:
                self.finish("missed_approach")
            else:
                self.go_arounds += 1
                self.threshold = 3500.0
                self.warning = "GO_AROUND"

    def snapshot(self, pilot_id):
        return {"doorOpen": self.door_open, "throttle": round(self.throttle, 5),
                "braking": self.braking, "speedKmh": round(self.speed * 3.6, 4),
                "altitudeM": round(self.altitude, 4), "verticalSpeedMps": round(self.vertical_speed, 4),
                "pitchDeg": round(self.pitch, 4), "rollDeg": round(self.roll, 4),
                "headingOffsetKm": round(self.lateral / 1000, 6), "lateralOffsetM": round(self.lateral, 4),
                "distanceRemainingKm": round(max(0.0, self.threshold) / 1000, 6),
                "thresholdDistanceM": round(self.threshold, 4), "totalDistanceKm": 12.0,
                "runwayLengthM": 920, "runwayPosM": round(self.runway_pos, 4),
                "brakeZoneStartM": 110, "brakeZoneEndM": 773,
                "hull": round(self.hull, 4), "autopilot": self.autopilot, "gearDown": self.gear_down,
                "flapsDown": True, "bellyLanding": self.belly, "elapsedSec": round(self.elapsed, 4),
                "servedCount": 0, "targetServeCount": 0, "serviceEnabled": False,
                "pilotId": pilot_id, "paused": self.paused, "pauseReason": self.pause_reason,
                "warning": self.warning, "goArounds": self.go_arounds,
                "report": dict(self.report) if self.report else None}
