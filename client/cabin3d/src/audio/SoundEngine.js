/**
 * Event-driven Web Audio synthesizer for all cabin sounds, slap, megaphone,
 * cork blaster pop, microwave ding, engine drone, and roof wind roar.
 */

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.engineOsc = null;
    this.engineGain = null;
    this.windGain = null;
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this._initAmbience();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  setMuted(flag) {
    this.muted = Boolean(flag);
    if (this.ctx && this.muted) {
      if (this.engineGain) this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
      if (this.windGain) this.windGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
    }
  }

  _initAmbience() {
    const osc = this.ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.value = 50;
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 145;
    const gain = this.ctx.createGain();
    gain.gain.value = 0;
    osc.connect(lp);
    lp.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    this.engineOsc = osc;
    this.engineGain = gain;

    const len = this.ctx.sampleRate * 2;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 460;
    bp.Q.value = 0.85;
    const wGain = this.ctx.createGain();
    wGain.gain.value = 0;
    src.connect(bp);
    bp.connect(wGain);
    wGain.connect(this.ctx.destination);
    src.start();
    this.windGain = wGain;
  }

  updateAmbience({ throttle = 0, turbulence = 0, onRoof = false, doorOpen = false, airborne = false }) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    this.engineOsc.frequency.setTargetAtTime(46 + throttle * 56 + (airborne ? 14 : 0), t, 0.14);
    this.engineGain.gain.setTargetAtTime(0.012 + throttle * 0.04, t, 0.14);
    const wind = (onRoof ? 0.095 : 0) + (doorOpen && airborne ? 0.055 : 0) + turbulence * 0.045;
    this.windGain.gain.setTargetAtTime(Math.min(0.14, wind), t, 0.12);
  }

  play(name) {
    if (!this.ctx || this.muted || !name) return;
    const t = this.ctx.currentTime;
    switch (name) {
      case "chime":
      case "pa":
        this._tone(880, t, 0.15, 0.08, "sine");
        this._tone(659.25, t + 0.16, 0.26, 0.08, "sine");
        break;
      case "ding":
        this._tone(1318.5, t, 0.35, 0.09, "sine");
        break;
      case "pickup":
        this._tone(520, t, 0.06, 0.07, "triangle");
        this._tone(740, t + 0.05, 0.08, 0.07, "triangle");
        break;
      case "click":
        this._tone(620, t, 0.045, 0.06, "square");
        break;
      case "success":
        this._tone(523.25, t, 0.08, 0.07, "triangle");
        this._tone(659.25, t + 0.08, 0.08, 0.07, "triangle");
        this._tone(783.99, t + 0.16, 0.16, 0.08, "triangle");
        break;
      case "error":
        this._tone(210, t, 0.12, 0.07, "sawtooth");
        this._tone(155, t + 0.11, 0.16, 0.07, "sawtooth");
        break;
      case "alarm":
        this._tone(960, t, 0.11, 0.06, "square");
        this._tone(710, t + 0.12, 0.11, 0.06, "square");
        break;
      case "slap":
        this._noiseBurst(t, 0.085, 1600, 0.22);
        this._tone(240, t, 0.06, 0.1, "triangle");
        break;
      case "tape":
        this._noiseBurst(t, 0.18, 2400, 0.12);
        break;
      case "spray":
        this._noiseBurst(t, 0.28, 3200, 0.12);
        break;
      case "hammer":
        this._tone(420, t, 0.06, 0.12, "square");
        this._tone(280, t + 0.07, 0.09, 0.1, "triangle");
        break;
      case "pop":
        this._sweep(220, 680, t, 0.07, 0.14);
        break;
      case "boing":
        this._sweep(260, 720, t, 0.16, 0.11);
        break;
      case "bonk":
        this._sweep(310, 120, t, 0.11, 0.14);
        break;
      case "megaphone":
        this._tone(580, t, 0.12, 0.1, "sawtooth");
        this._tone(780, t + 0.12, 0.24, 0.1, "sawtooth");
        break;
      case "whoosh":
        this._noiseBurst(t, 0.14, 900, 0.09);
        break;
      case "thud":
        this._sweep(125, 34, t, 0.26, 0.18);
        break;
      default:
        break;
    }
  }

  _tone(freq, start, dur, vol, type = "sine") {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    g.gain.setValueAtTime(vol, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  _sweep(f0, f1, start, dur, vol) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f0, start);
    osc.frequency.exponentialRampToValueAtTime(f1, start + dur);
    g.gain.setValueAtTime(vol, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  _noiseBurst(start, dur, freq, vol) {
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const flt = this.ctx.createBiquadFilter();
    flt.type = "bandpass";
    flt.frequency.value = freq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(this.ctx.destination);
    src.start(start);
  }
}
