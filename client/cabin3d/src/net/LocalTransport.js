/**
 * Standalone local transport driving FlightWorld at fixed 20Hz.
 * Lets players run and enjoy the full game immediately on macOS via local web server.
 */

import { FlightWorld } from "../../shared/sim/world.js";
import { BaseTransport } from "./Transport.js";

export class LocalTransport extends BaseTransport {
  constructor(config, playerName = "机长 · 你") {
    super();
    this.config = config;
    this.selfId = 1;
    this.world = new FlightWorld(config);
    this.world.attachPlayer(this.selfId, playerName, false);
    this._timer = null;
  }

  async connect() {
    this._emitStatus({ connected: true, mode: "local", label: "本地单机 · 20Hz 权威仿真", latencyMs: 0 });
    this._emitState(this.world.snapshot());
    const stepMs = Math.round(this.config.layout.step * 1000);
    this._timer = setInterval(() => {
      this.world.step();
      this._emitState(this.world.snapshot());
    }, stepMs);
    return { selfId: this.selfId, layout: this.config.layout };
  }

  sendInput(packet) {
    this.world.applyInput(this.selfId, packet);
  }

  sendAction(packet) {
    const res = this.world.performAction(this.selfId, packet);
    this._emitResult(res);
    this._emitState(this.world.snapshot());
    return res;
  }

  getInteractionHint() {
    return this.world.getBestInteraction(this.selfId);
  }

  disconnect() {
    if (this._timer) clearInterval(this._timer);
    this._timer = null;
  }
}
