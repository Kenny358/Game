import test from "node:test";
import assert from "node:assert/strict";
import { SocketTransport } from "../cabin3d/src/net/SocketTransport.js";

class Socket {
  static OPEN = 1; static CONNECTING = 0; static CLOSING = 2;
  static instances = [];
  constructor() { this.readyState = 0; this.bufferedAmount = 0; this.sent = []; Socket.instances.push(this); }
  open() { this.readyState = 1; this.onopen?.(); }
  receive(packet) { this.onmessage?.({ data: JSON.stringify(packet) }); }
  send(data) { this.sent.push(JSON.parse(data)); }
  close() { if (this.readyState === 3) return; this.readyState = 3; queueMicrotask(() => this.onclose?.({ code: 1006 })); }
}

const layout = { width: 3.8, length: 15, radius: .23, speed: 2.25, colliders: [] };
const state = () => ({ type: "state", tick: 0, players: [{ id: 1, name: "one", x: 0, z: 0, yaw: 0, pitch: 0, ack: 0, connected: true, held: null }], items: [] });
function fixture(options) {
  globalThis.WebSocket = Socket;
  globalThis.location = { protocol: "http:", host: "127.0.0.1:8000" };
  globalThis.document = { querySelector: () => ({ value: "test-csrf" }) };
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ ticket: "test-only", protocol: 1 }) });
  Socket.instances = [];
  const transport = new SocketTransport({ self: 1, code: "test-room", ticketUrl: "/ticket/", socketPath: "/socket/" }, {}, options);
  const statuses = [];
  transport.onStatus((status) => statuses.push(status));
  return { transport, statuses };
}
async function ready(f) {
  const promise = f.transport.connect();
  await new Promise(setImmediate);
  const socket = Socket.instances.at(-1);
  socket.open();
  socket.receive({ type: "welcome", protocol: 1, self: 1, layout, state: state() });
  await promise;
  return socket;
}

test("welcome reports unknown RTT; a matching pong supplies the measurement", async () => {
  const f = fixture();
  try {
    const socket = await ready(f);
    assert.equal(f.statuses.at(-1).latencyMs, null);
    socket.receive({ type: "pong", time: f.transport.pingSentAt });
    assert.equal(typeof f.statuses.at(-1).latencyMs, "number");
    assert.equal(f.transport.lastSnapshot.phase, "boarding");
  } finally { f.transport.disconnect(); }
});

test("V1 sends exact input/action fields and refuses unsupported actions", async () => {
  const f = fixture();
  try {
    const socket = await ready(f);
    f.transport.sendInput({ seq: 1, forward: 1, strafe: 0, yaw: 0, pitch: 0, pilotThrottle: 1 });
    assert.deepEqual(Object.keys(socket.sent.at(-1)).sort(), ["forward", "pitch", "seq", "strafe", "type", "yaw"]);
    f.transport.sendAction({ type: "grab", item: "coffee", label: "untrusted display" });
    assert.deepEqual(socket.sent.at(-1), { type: "grab", item: "coffee" });
    const count = socket.sent.length;
    assert.equal(f.transport.sendAction({ type: "start_route", routeId: "x" }), false);
    assert.equal(socket.sent.length, count);
    socket.bufferedAmount = 32768;
    assert.equal(f.transport.sendInput({ seq: 2 }), false);
  } finally { f.transport.disconnect(); }
});

test("session_end stops sending and preserves the replacement reason on close", async () => {
  const f = fixture();
  const socket = await ready(f);
  socket.receive({ type: "session_end", reason: "replaced" });
  await new Promise(setImmediate);
  assert.equal(f.statuses.at(-1).reason, "replaced");
  assert.equal(f.statuses.at(-1).terminal, true);
  const count = socket.sent.length;
  assert.equal(f.transport.sendAction({ type: "drop" }), false);
  assert.equal(socket.sent.length, count);
  f.transport.disconnect();
});

test("pre-welcome close rejects instead of leaving connect pending", async () => {
  const f = fixture();
  const promise = f.transport.connect();
  await new Promise(setImmediate);
  Socket.instances.at(-1).close();
  await assert.rejects(promise, /登机完成前中断/);
});

test("handshake and ticket request both have a bounded timeout", async () => {
  const f = fixture({ connectTimeoutMs: 15, ticketTimeoutMs: 15 });
  await assert.rejects(f.transport.connect(), /握手超时/);
  const g = fixture({ ticketTimeoutMs: 15 });
  globalThis.fetch = async (_, { signal }) => new Promise((resolve, reject) => signal.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError"))));
  await assert.rejects(g.transport.connect(), /登机验证超时/);
});

test("prediction reconciles acknowledgements and never changes authoritative state", async () => {
  const f = fixture();
  try {
    const socket = await ready(f);
    f.transport.sendInput({ seq: 1, forward: 1, strafe: 0, yaw: 0, pitch: 0 });
    assert.equal(f.transport.predicted.z, -.1125);
    assert.equal(f.transport.lastSnapshot.players[0].z, 0);
    const next = state(); next.players[0].ack = 1; next.players[0].z = -.09;
    socket.receive(next);
    assert.equal(f.transport.pending.length, 0);
    assert.equal(f.transport.predicted.z, -.09);
    assert.equal(f.transport.getRenderState(.05, { yaw: 1, pitch: .2 }).players[0].yaw, 1);
    assert.equal(f.transport.lastSnapshot.players[0].yaw, 0);
    f.transport.lastStateAt = performance.now() - 2000;
    assert.equal(f.transport.sendInput({ seq: 2 }), false);
  } finally { f.transport.disconnect(); }
});
