import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { SocketTransport } from "../cabin3d/src/net/SocketTransport.js";
import { normalizeFlightState } from "../cabin3d/src/net/FlightState.js";

const directory = new URL("./fixtures/flight-v2/", import.meta.url);
const fixture = async (name) => JSON.parse(await readFile(new URL(name + ".json", directory), "utf8"));
const contract = JSON.parse(await readFile(new URL("../../docs/flight-v2.contract.json", import.meta.url), "utf8"));

class Socket {
  static OPEN = 1; static instances = [];
  constructor() { this.readyState = 0; this.bufferedAmount = 0; this.sent = []; Socket.instances.push(this); }
  send(data) { this.sent.push(JSON.parse(data)); }
  open() { this.readyState = 1; this.onopen?.(); }
  receive(packet) { this.onmessage?.({ data: JSON.stringify(packet) }); }
  close() { this.readyState = 3; queueMicrotask(() => this.onclose?.()); }
}
async function ready() {
  globalThis.document = { querySelector: () => ({ value: "unit-only-csrf" }) };
  globalThis.location = { protocol: "http:", host: "127.0.0.1:8000" };
  globalThis.WebSocket = Socket;
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ protocol: 2, ticket: "unit-only-ticket" }) });
  Socket.instances = [];
  const transport = new SocketTransport({ self: 101, protocol: 2, mode: "cloud-flight", ticketUrl: "/ticket/", socketPath: "/socket/", code: "FIXTURE" }, {});
  const connecting = transport.connect();
  await new Promise(setImmediate);
  const socket = Socket.instances[0];socket.open();
  socket.receive({ type: "welcome", protocol: 2, self: 101, layout: contract.layout, state: await fixture("boarding") });
  await connecting;
  return { transport, socket };
}

test("all authority-generated phase fixtures normalize without inventing a flight result", async () => {
  for (const name of await readdir(directory)) {
    const raw = JSON.parse(await readFile(new URL(name, directory), "utf8"));
    if (raw.type !== "state") continue;
    const state = normalizeFlightState(raw);
    assert.deepEqual(state.flight.report, raw.flight.report);
    assert.equal(state.runId, raw.runId);
    assert.equal(state.flight.altitudeM, raw.flight.altitudeM);
    assert.equal(state.players[0].y, 0);
    assert.equal(state.capabilities.meals, false);
  }
});

test("missing, non-finite or contradictory V2 authority fails visibly", async () => {
  const raw = await fixture("boarding");
  for (const change of [s => { s.flight.speedKmh = NaN; }, s => { delete s.flight.altitudeM; },
      s => { s.players[0].piloting = false; }, s => { s.runId = "old"; }, s => { s.phase = "unknown"; }]) {
    const state = structuredClone(raw);change(state);
    assert.throws(() => normalizeFlightState(state), /V2/);
  }
  const report = await fixture("debrief");delete report.flight.report.grade;
  assert.throws(() => normalizeFlightState(report), /结算/);
});

test("V2 sends the bound protocol and exact input schema without Boost/local fields", async () => {
  const { transport, socket } = await ready();
  try {
    assert.equal(socket.sent[0].protocol, 2);
    assert.equal(transport.sendInput({ seq: 1, pilotThrottle: 1, pilotBrake: false, pilotBoost: true }), true);
    const input = socket.sent.at(-1);
    assert.deepEqual(Object.keys(input).sort(), contract.inputFields);
    assert.equal(input.runId, transport.lastSnapshot.runId);
    assert.equal(input.pilotThrottle, 1);
  } finally { transport.disconnect(); }
});

test("V2 action results correlate by id/type/run and unsupported features never send", async () => {
  const { transport, socket } = await ready();
  try {
    const results = [];transport.onResult((r) => results.push(r));
    assert.equal(transport.sendAction({ type: "toggle_gear", label: "display only", buttonId: "not-wire" }), true);
    const packet = socket.sent.at(-1);
    assert.deepEqual(Object.keys(packet).sort(), ["actionId", "runId", "type"]);
    socket.receive({ type: "result", actionId: packet.actionId, actionType: "wrong", runId: packet.runId, ok: true });
    assert.equal(results.length, 0);
    socket.receive({ type: "result", actionId: packet.actionId, actionType: packet.type, runId: packet.runId, ok: true });
    assert.equal(results.length, 1);
    assert.equal(transport.pendingActions.size, 0);
    const before = socket.sent.length;
    assert.equal(transport.sendAction({ type: "microwave" }), false);
    assert.equal(transport.sendAction({ type: "toggle_flaps" }), false);
    assert.equal(socket.sent.length, before);
  } finally { transport.disconnect(); }
});

test("new run clears pending controls/visual positions but retains action sequence", async () => {
  const { transport, socket } = await ready();
  try {
    transport.sendInput({ seq: 1 });
    transport.sendAction({ type: "toggle_gear" });
    transport.getRenderState(.016, { yaw: 0, pitch: 0 });
    assert.equal(transport.pendingActions.size, 1);
    socket.receive(await fixture("restarted"));
    assert.equal(transport.pending.length, 0);
    assert.equal(transport.pendingActions.size, 0);
    assert.equal(transport.rendered.size, 0);
    transport.sendAction({ type: "toggle_door" });
    assert.equal(socket.sent.at(-1).actionId, 2);
  } finally { transport.disconnect(); }
});

test("room/client mismatch cannot silently become V1 or offline mode", () => {
  assert.throws(() => new SocketTransport({ self: 101, protocol: 1, mode: "cloud-flight" }, {}), /不兼容/);
  assert.throws(() => new SocketTransport({ self: 101, protocol: 3 }, {}), /不兼容/);
});
