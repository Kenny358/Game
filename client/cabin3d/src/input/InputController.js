/**
 * Clean first-person keyboard & mouse controller.
 * Supports Pointer Lock AND click-drag look fallback so it works smoothly on macOS trackpads too.
 * Supports mode switching ("local" | "cloud-training") so unsupported flight/gag keys
 * are cleanly ignored in V1 cloud training mode.
 */

export class InputController {
  constructor(canvas, callbacks) {
    this.canvas = canvas;
    this.cb = callbacks;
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
    this.mode = "local"; // "local" | "cloud-training"
    this._bind();
  }

  setMode(mode) {
    this.mode = mode === "cloud-training" ? "cloud-training" : "local";
    if (this.mode === "cloud-training") {
      this.throwCharging = false;
    }
  }

  setEnabled(flag) {
    this.enabled = flag;
    if (!flag) {
      this.keys.clear();
      this.dragging = false;
      this.throwCharging = false;
      if (document.pointerLockElement === this.canvas) {
        document.exitPointerLock?.();
      }
    }
  }

  getThrowCharge() {
    if (this.mode === "cloud-training" || !this.throwCharging) return 0;
    const heldMs = performance.now() - this.throwStartMs;
    if (heldMs < 180) return 0;
    return Math.min(1, (heldMs - 180) / 820);
  }

  _bind() {
    window.addEventListener("keydown", (e) => {
      if (!this.enabled) return;
      if (["Space", "ArrowUp", "ArrowDown"].includes(e.code)) e.preventDefault();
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
      } else if (this.mode !== "cloud-training") {
        if (e.code === "KeyR") this.cb.onSlap?.();
        else if (e.code === "KeyP") this.cb.onAutopilot?.();
        else if (e.code === "KeyL") this.cb.onGear?.();
        else if (e.code === "KeyF") this.cb.onFlapsOrHatch?.();
        else if (e.code === "KeyB") this.cb.onBroadcast?.();
      }
    });

    window.addEventListener("keyup", (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener("blur", () => {
      this.keys.clear();
      this.dragging = false;
      this.throwCharging = false;
    });

    document.addEventListener("pointerlockchange", () => {
      this.locked = document.pointerLockElement === this.canvas;
      this.cb.onLockChange?.(this.locked);
    });

    this.canvas.addEventListener("contextmenu", (e) => e.preventDefault());

    this.canvas.addEventListener("mousedown", (e) => {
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
        if (this.mode === "cloud-training") {
          // In V1 cloud training, right-click cleanly drops item (no throw charge)
          this.cb.onDrop?.();
        } else {
          this.throwCharging = true;
          this.throwStartMs = performance.now();
        }
      }
    });

    window.addEventListener("mouseup", (e) => {
      if (e.button === 0) this.dragging = false;
      if (e.button === 2 && this.throwCharging) {
        const heldMs = performance.now() - this.throwStartMs;
        const charge = this.getThrowCharge();
        this.throwCharging = false;
        if (this.mode === "cloud-training") return;
        if (heldMs < 180) {
          this.cb.onDrop?.();
        } else {
          this.cb.onThrow?.(Math.max(0.25, charge));
        }
      }
    });

    window.addEventListener("mousemove", (e) => {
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
    const crouch = this.keys.has("KeyC");
    const space = this.keys.has("Space");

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
