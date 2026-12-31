/**
 * Clean first-person keyboard & mouse controller.
 * Supports Pointer Lock AND click-drag look fallback so it works smoothly on macOS trackpads too.
 *
 * Supports three explicit modes:
 * - "local" (default): Full standalone flight & cabin chaos controls.
 * - "cloud-training": V1 multiplayer training (walk, look, grab/drop/give, help only).
 * - "cloud-flight": V2 minimal short-flight multiplayer (walk, look, grab/drop/give,
 *   pilot axes + brake, AP [P], Gear [L]; disables Boost, Slap [R], Throw charge,
 *   Flaps [F], PA [B], and Crouch [C]; right-click drops cleanly).
 */

export class InputController {
  constructor(canvas, callbacks) {
    this.canvas = canvas;
    this.cb = callbacks || {};
    this.keys = new Set();
    this.yaw = 0;
    this.pitch = -0.05;
    this.seq = 0;
    this.locked = false;
    this.dragging = false;
    this.lastX = 0;
    this.lastY = 0;
    this.throwCharging = false;
    this.throwStartMs = 0;
    this.enabled = false;
    this.mode = "local"; // "local" | "cloud-training" | "cloud-flight"
    this.actionPermissions = new Set(["grab", "drop", "give", "toggle_autopilot", "toggle_gear"]);
    this._listeners = [];
    this._bind();
  }

  setMode(mode) {
    if (mode === "cloud-training" || mode === "cloud-flight") {
      this.mode = mode;
    } else {
      this.mode = "local";
    }
    if (this.mode !== "local") {
      this.actionPermissions = new Set(["grab", "drop", "give", ...(this.mode === "cloud-flight" ? ["toggle_autopilot", "toggle_gear"] : [])]);
      this.throwCharging = false;
    }
  }

  setActionPermissions(actions = []) {
    this.actionPermissions = new Set(Array.isArray(actions) ? actions : []);
    if (!this.allows("throw")) this.throwCharging = false;
  }

  allows(action) { return this.mode === "local" || this.actionPermissions.has(action); }

  setEnabled(flag) {
    this.enabled = Boolean(flag);
    if (!this.enabled) {
      this.resetAxes();
      if (typeof document !== "undefined" && document.pointerLockElement === this.canvas) {
        document.exitPointerLock?.();
      }
    }
  }

  /**
   * Clears all held keys, drag state, and throw charge (called on blur, tab hide,
   * disable, or runId reset so stale pilot throttle/pitch/roll/brake never linger).
   */
  resetAxes() {
    this.keys.clear();
    this.dragging = false;
    this.throwCharging = false;
  }

  getThrowCharge() {
    if (!this.allows("throw") || !this.throwCharging) return 0;
    const heldMs = performance.now() - this.throwStartMs;
    if (heldMs < 180) return 0;
    return Math.min(1, (heldMs - 180) / 820);
  }

  _on(target, event, handler) {
    if (!target || typeof target.addEventListener !== "function") return;
    target.addEventListener(event, handler);
    this._listeners.push({ target, event, handler });
  }

  dispose() {
    this.resetAxes();
    for (const { target, event, handler } of this._listeners) {
      target.removeEventListener?.(event, handler);
    }
    this._listeners = [];
  }

  _bind() {
    this._on(window, "keydown", (e) => {
      if (!this.enabled) return;
      if (["Space", "ArrowUp", "ArrowDown"].includes(e.code)) e.preventDefault?.();
      if (e.repeat) return;
      this.keys.add(e.code);

      if (e.code === "KeyE") {
        this.cb.onInteract?.();
      } else if (e.code === "KeyG") {
        this.cb.onGive?.();
      } else if (e.code === "KeyQ" || e.code === "KeyX") {
        this.cb.onDrop?.();
      } else if (e.code === "KeyH") {
        this.cb.onToggleHelp?.();
      } else if (this.mode === "cloud-flight") {
        // V2 whitelist: only AP (P) and Gear (L); Slap (R), Flaps (F), PA (B) disabled
        if (e.code === "KeyP" && this.allows("toggle_autopilot")) this.cb.onAutopilot?.();
        else if (e.code === "KeyL" && this.allows("toggle_gear")) this.cb.onGear?.();
        else if (e.code === "KeyR" && this.allows("slap")) this.cb.onSlap?.();
        else if (e.code === "KeyB" && this.allows("toggle_seatbelt")) this.cb.onSeatbelt?.();
      } else if (this.mode === "local") {
        if (e.code === "KeyR") this.cb.onSlap?.();
        else if (e.code === "KeyP") this.cb.onAutopilot?.();
        else if (e.code === "KeyL") this.cb.onGear?.();
        else if (e.code === "KeyF") this.cb.onFlapsOrHatch?.();
        else if (e.code === "KeyB") this.cb.onBroadcast?.();
      }
    });

    this._on(window, "keyup", (e) => {
      this.keys.delete(e.code);
    });

    this._on(window, "blur", () => {
      this.resetAxes();
    });

    this._on(document, "visibilitychange", () => {
      if (document.hidden) {
        this.resetAxes();
      }
    });

    this._on(document, "pointerlockchange", () => {
      this.locked = document.pointerLockElement === this.canvas;
      this.cb.onLockChange?.(this.locked);
    });

    this._on(this.canvas, "contextmenu", (e) => e.preventDefault?.());

    this._on(this.canvas, "mousedown", (e) => {
      if (!this.enabled) return;
      this.cb.onUserGesture?.();
      if (e.button === 0) {
        if (!this.locked) {
          this.dragging = true;
          this.lastX = e.clientX;
          this.lastY = e.clientY;
          try {
            const req = this.canvas.requestPointerLock?.();
            if (req && typeof req.catch === "function") {
              req.catch(() => {});
            }
          } catch {
            // Keep drag-to-look fallback active when Pointer Lock is denied
          }
        } else {
          this.cb.onPrimaryUse?.();
        }
      } else if (e.button === 2) {
        if (this.mode === "cloud-training" || this.mode === "cloud-flight") {
          // In V1 cloud-training & V2 cloud-flight, right-click cleanly drops item (no throw charge)
          this.cb.onDrop?.();
        } else {
          this.throwCharging = true;
          this.throwStartMs = performance.now();
        }
      }
    });

    this._on(window, "mouseup", (e) => {
      if (e.button === 0) this.dragging = false;
      if (e.button === 2 && this.throwCharging) {
        const heldMs = performance.now() - this.throwStartMs;
        const charge = this.getThrowCharge();
        this.throwCharging = false;
        if (!this.allows("throw")) return;
        if (heldMs < 180) {
          this.cb.onDrop?.();
        } else {
          this.cb.onThrow?.(Math.max(0.25, charge));
        }
      }
    });

    this._on(window, "mousemove", (e) => {
      if (!this.enabled) return;
      if (this.locked) {
        this.yaw -= e.movementX * 0.0023;
        this.pitch = Math.max(-1.22, Math.min(1.22, this.pitch - e.movementY * 0.0022));
      } else if (this.dragging) {
        const dx = e.clientX - this.lastX;
        const dy = e.clientY - this.lastY;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this.yaw -= dx * 0.0045;
        this.pitch = Math.max(-1.22, Math.min(1.22, this.pitch - dy * 0.0042));
      }
    });
  }

  sampleInput(isPiloting) {
    this.seq++;
    const w = this.keys.has("KeyW") ? 1 : 0;
    const s = this.keys.has("KeyS") ? 1 : 0;
    const a = this.keys.has("KeyA") ? 1 : 0;
    const d = this.keys.has("KeyD") ? 1 : 0;

    if (this.mode === "cloud-training") {
      return {
        seq: this.seq,
        yaw: this.yaw,
        pitch: this.pitch,
        forward: w - s,
        strafe: d - a,
        crouching: false,
        pilotThrottle: 0,
        pilotPitch: 0,
        pilotRoll: 0,
        pilotBoost: false,
        pilotBrake: false,
      };
    }

    const shift = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") ? 1 : 0;
    const ctrl = this.keys.has("ControlLeft") || this.keys.has("ControlRight") ? 1 : 0;
    const space = this.keys.has("Space");

    if (this.mode === "cloud-flight") {
      if (isPiloting) {
        return {
          seq: this.seq,
          yaw: this.yaw,
          pitch: this.pitch,
          forward: 0,
          strafe: 0,
          crouching: false,
          pilotThrottle: shift - ctrl,
          pilotPitch: s - w,
          pilotRoll: d - a,
          pilotBoost: false, // Boost disabled in V2 cloud-flight
          pilotBrake: Boolean(ctrl || space),
        };
      }
      return {
        seq: this.seq,
        yaw: this.yaw,
        pitch: this.pitch,
        forward: w - s,
        strafe: d - a,
        crouching: false,
        pilotThrottle: 0,
        pilotPitch: 0,
        pilotRoll: 0,
        pilotBoost: false,
        pilotBrake: false,
      };
    }

    // "local" mode
    const crouch = this.keys.has("KeyC");
    if (isPiloting) {
      return {
        seq: this.seq,
        yaw: this.yaw,
        pitch: this.pitch,
        forward: 0,
        strafe: 0,
        crouching: false,
        pilotThrottle: shift - ctrl,
        pilotPitch: s - w,
        pilotRoll: d - a,
        pilotBoost: space,
        pilotBrake: Boolean(ctrl || space),
      };
    }

    return {
      seq: this.seq,
      yaw: this.yaw,
      pitch: this.pitch,
      forward: w - s,
      strafe: d - a,
      crouching: crouch,
      pilotThrottle: 0,
      pilotPitch: 0,
      pilotRoll: 0,
      pilotBoost: false,
      pilotBrake: false,
    };
  }
}
