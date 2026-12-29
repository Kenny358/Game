import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const config = JSON.parse(document.getElementById('cabin-config').textContent);
const $ = id => document.getElementById(id);
const canvas = $('scene');
const colours = [0xe8b85e, 0x94b7b3, 0xc99e8d, 0xc3cf91, 0xaaa8ce, 0xd39eac];
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xabcbd0);
const camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.04, 90);
camera.rotation.order = 'YXZ';
camera.position.set(-0.32, 1.58, 5.9);
let renderer;
try {
  renderer = new THREE.WebGLRenderer({canvas, antialias: true, powerPreference: 'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
} catch {
  fatal('当前浏览器无法创建 WebGL 2 画面。请开启浏览器图形加速，并使用较新的 Chrome、Edge 或 Safari。', false);
  throw new Error('WebGL 2 unavailable');
}
scene.add(new THREE.HemisphereLight(0xe4f3ee, 0x7a7560, 2.2));
const sunlight = new THREE.DirectionalLight(0xffecd0, 3.5);
sunlight.position.set(8, 12, 3);
sunlight.castShadow = true;
sunlight.shadow.mapSize.set(1024, 1024);
Object.assign(sunlight.shadow.camera, {left: -10, right: 10, top: 11, bottom: -11, near: 0.1, far: 35});
sunlight.shadow.bias = -0.0005;
scene.add(sunlight);
const interiorLight = new THREE.PointLight(0xffefce, 15, 18, 1.7);
interiorLight.position.set(0, 2.2, 3.8);
scene.add(interiorLight);

function material(colour, extra = {}) {
  return new THREE.MeshStandardMaterial({color: colour, roughness: 0.75, ...extra});
}
const mats = {
  cream: material(0xe5ded0), trim: material(0xc5c7b7), white: material(0xf0e8d8),
  dark: material(0x23434b), seat: material(0x64847f), seatBack: material(0x345e60),
  floor: material(0x354a4c), metal: material(0x9faeaa, {metalness: 0.4, roughness: 0.35}),
  gold: material(0xdfba68), rubber: material(0x283d3d), light: material(0xfff5d8, {emissive: 0xffe3a9, emissiveIntensity: 0.8}),
};
function box(parent, size, pos, mat, rounded = 0) {
  const geometry = rounded ? new RoundedBoxGeometry(...size, 2, rounded) : new THREE.BoxGeometry(...size);
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.position.set(...pos);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function cylinder(parent, radius, height, pos, mat, top = radius) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(top, radius, height, 16), mat);
  mesh.position.set(...pos); mesh.castShadow = true; parent.add(mesh); return mesh;
}
function label(text, colour = '#e1ead5', background = null, width = 512, height = 96) {
  const surface = document.createElement('canvas');
  surface.width = width; surface.height = height;
  const ctx = surface.getContext('2d');
  if (background) {ctx.fillStyle = background; ctx.fillRect(0, 0, width, height);}
  ctx.fillStyle = colour; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '600 36px -apple-system, "PingFang SC", sans-serif';
  ctx.fillText(text, width / 2, height / 2);
  const texture = new THREE.CanvasTexture(surface); texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
function sign(parent, text, pos, width, height, colour = '#dce6d4', background = '#28474a') {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({map: label(text, colour, background), transparent: true, side: THREE.DoubleSide}));
  mesh.position.set(...pos); parent.add(mesh); return mesh;
}
function roundedShape(width, height, radius) {
  const shape = new THREE.Shape(); const x = -width / 2, y = -height / 2;
  shape.moveTo(x + radius, y); shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius); shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height); shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius); shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y); return shape;
}
let layout;
let built = false;
function buildCabin(data) {
  layout = data;
  if (built) return;
  built = true;
  const cabin = new THREE.Group(); scene.add(cabin);
  box(cabin, [3.8, 0.16, 15], [0, -0.09, 0], mats.floor);
  box(cabin, [1.14, 0.015, 14.2], [0, 0.002, 0], material(0x64766c));
  for (const x of [-0.57, 0.57]) box(cabin, [0.025, 0.018, 13.9], [x, 0.008, 0], mats.gold);
  for (let z = -5.7; z < 3.3; z += 0.8) box(cabin, [0.03, 0.02, 0.15], [0, 0.01, z], mats.trim);
  box(cabin, [3.85, 0.12, 15.1], [0, 2.7, 0], mats.cream);
  for (const side of [-1, 1]) {
    box(cabin, [0.14, 1.05, 15], [side * 1.92, 0.49, 0], mats.cream);
    box(cabin, [0.14, 0.45, 15], [side * 1.92, 2.43, 0], mats.cream);
    box(cabin, [0.72, 0.34, 10.6], [side * 1.48, 2.34, -1.15], mats.white, 0.13);
    box(cabin, [0.035, 0.045, 10.5], [side * 1.07, 2.35, -1.15], mats.light);
    box(cabin, [0.10, 0.06, 14.6], [side * 1.8, 1.02, 0], mats.metal, 0.025);
    for (let z = -6.5; z <= 4.0; z += 1.9) {
      box(cabin, [0.14, 1.3, 0.72], [side * 1.92, 1.6, z], mats.cream);
    }
    for (let z = -5.55; z < 4; z += 1.9) {
      const outer = roundedShape(1.21, 1.11, 0.28);
      const hole = roundedShape(0.90, 0.77, 0.24);
      outer.holes.push(hole);
      const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(outer, {depth: 0.07, bevelEnabled: false}), mats.white);
      frame.position.set(side * 1.86, 1.61, z); frame.rotation.y = -side * Math.PI / 2; cabin.add(frame);
      const glass = new THREE.Mesh(new THREE.ShapeGeometry(roundedShape(0.9, 0.77, 0.24)),
        new THREE.MeshPhysicalMaterial({color: 0xc3e5e4, transparent: true, opacity: 0.12, roughness: 0.12, metalness: 0.1, side: THREE.DoubleSide}));
      glass.position.set(side * 1.94, 1.61, z); glass.rotation.y = -side * Math.PI / 2; cabin.add(glass);
    }
    box(cabin, [0.14, 1.3, 3.1], [side * 1.92, 1.6, 5.95], mats.cream);
    const door = box(cabin, [0.10, 1.95, 1.05], [side * 1.81, 1.04, 6.5], mats.trim, 0.07);
    box(cabin, [0.12, 0.045, 0.32], [side * 1.73, 1.05, 6.5], mats.metal, 0.015);
    for (let z = -5.7; z < 3.9; z += 1.9) {
      box(cabin, [0.035, 0.025, 0.02], [side * 1.095, 2.31, z], mats.metal);
    }
  }
  for (const seat of data.seats) {
    const group = new THREE.Group(); group.position.set(seat.x, 0, seat.z); cabin.add(group);
    box(group, [0.47, 0.15, 0.61], [0, 0.48, -0.04], mats.seat, 0.055);
    const back = box(group, [0.48, 0.94, 0.14], [0, 0.91, 0.32], mats.seatBack, 0.065); back.rotation.x = -0.08;
    box(group, [0.32, 0.22, 0.05], [0, 1.23, 0.22], mats.white, 0.04);
    box(group, [0.29, 0.23, 0.035], [0, 0.87, 0.42], mats.trim, 0.025);
    for (const x of [-0.25, 0.25]) {
      box(group, [0.045, 0.06, 0.59], [x, 0.69, -0.01], mats.dark, 0.015);
      box(group, [0.035, 0.38, 0.035], [x, 0.23, 0.22], mats.metal);
    }
    box(group, [0.44, 0.025, 0.045], [0, 0.57, -0.06], mats.rubber);
    box(group, [0.07, 0.035, 0.055], [0.04, 0.59, -0.06], mats.metal, 0.01);
  }
  for (const counter of data.counters) {
    box(cabin, [counter.width, counter.height, counter.depth], [counter.x, counter.height / 2, counter.z], mats.dark, 0.05);
    box(cabin, [counter.width + 0.05, 0.06, counter.depth + 0.04], [counter.x, counter.height, counter.z], mats.white, 0.02);
    for (let z = counter.z - 0.5; z < counter.z + 0.8; z += 0.55) {
      box(cabin, [0.025, 0.025, 0.22], [counter.x < 0 ? counter.x + 0.44 : counter.x - 0.44, 0.65, z], mats.metal, 0.01);
    }
  }
  box(cabin, [3.8, 2.65, 0.22], [0, 1.325, -6.65], mats.dark, 0.04);
  box(cabin, [0.8, 2.08, 0.10], [0, 1.04, -6.48], mats.trim, 0.07);
  sign(cabin, 'CREW TRAINING', [0, 2.30, -6.50], 1.6, 0.3);
  sign(cabin, '驾驶与故障 · 后续开放', [0, 1.62, -6.40], 0.72, 0.14, '#365653', '#c5c7b7');
  sign(cabin, '↑  AISLE  /  机舱', [0, 2.42, 3.55], 1.35, 0.22);
  box(cabin, [3.8, 2.65, 0.16], [0, 1.325, 7.52], mats.cream);
  const backSign = sign(cabin, 'WELCOME ABOARD', [0, 1.9, 7.39], 1.9, 0.32, '#345452', '#e5ded0'); backSign.rotation.y = Math.PI;
  for (const z of [-4.5, -1.5, 1.5, 4.5]) {
    box(cabin, [0.42, 0.035, 0.54], [0, 2.62, z], mats.light, 0.04);
  }
  const outside = new THREE.Group(); scene.add(outside);
  const ground = box(outside, [150, 0.2, 150], [0, -1.4, 0], material(0x93aea4)); ground.receiveShadow = false;
  for (const side of [-1, 1]) {
    const wing = box(outside, [5, 0.1, 1.8], [side * 4.2, 0.37, 0.8], mats.white, 0.04); wing.rotation.y = side * -0.19;
    for (let i = 0; i < 5; i++) {
      const cloud = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), material(0xeaf0dc));
      cloud.position.set(side * (12 + i * 7), 5 + (i % 2) * 3, -18 + i * 8);
      cloud.scale.set(3 + i % 2, 0.8, 1.3); outside.add(cloud);
    }
  }
}

const itemMeshes = new Map();
const avatarMeshes = new Map();
function itemModel(item) {
  const group = new THREE.Group();
  const paper = material(0xf2e4c9), coffee = material(0x5a3927);
  if (item.kind === 'coffee') {
    cylinder(group, 0.07, 0.17, [0, 0.085, 0], paper, 0.088);
    cylinder(group, 0.088, 0.015, [0, 0.17, 0], item.id === 'cup' ? paper : coffee);
    box(group, [0.135, 0.06, 0.14], [0, 0.09, 0], mats.gold, 0.01);
  } else if (item.kind === 'bottle') {
    cylinder(group, 0.065, 0.25, [0, 0.14, 0], material(0x7caeae, {roughness: 0.3}), 0.055);
    cylinder(group, 0.032, 0.045, [0, 0.287, 0], mats.white);
    cylinder(group, 0.068, 0.07, [0, 0.13, 0], paper);
  } else if (item.kind === 'meal') {
    box(group, [0.33, 0.09, 0.22], [0, 0.055, 0], mats.metal, 0.025);
    box(group, [0.31, 0.025, 0.2], [0, 0.11, 0], paper, 0.015);
    box(group, [0.06, 0.027, 0.21], [0, 0.125, 0], mats.gold);
  } else if (item.kind === 'parcel') {
    box(group, [0.32, 0.28, 0.26], [0, 0.14, 0], material(0xb8966b), 0.025);
    box(group, [0.055, 0.285, 0.265], [0, 0.14, 0], paper);
  } else {
    box(group, [0.38, 0.16, 0.31], [0, 0.09, 0], material(0xcacb9a), 0.075);
  }
  group.traverse(mesh => {mesh.userData.item = item.id;});
  group.position.set(item.x, item.y, item.z);
  group.userData.target = group.position.clone();
  scene.add(group); itemMeshes.set(item.id, group); return group;
}
function avatarModel(player) {
  const group = new THREE.Group();
  const uniform = material(colours[player.colour]);
  const skin = material(0xe3bba0);
  box(group, [0.34, 0.48, 0.24], [0, 0.95, 0], uniform, 0.09);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 12), skin);
  head.position.set(0, 1.40, 0); head.scale.set(0.9, 1.08, 0.9); group.add(head);
  const cap = cylinder(group, 0.18, 0.08, [0, 1.58, 0], mats.dark);
  box(group, [0.29, 0.025, 0.15], [0, 1.56, -0.10], mats.dark, 0.025);
  for (const x of [-0.06, 0.06]) box(group, [0.03, 0.035, 0.025], [x, 1.43, -0.171], mats.dark, 0.008);
  box(group, [0.04, 0.29, 0.025], [0, 1.01, -0.13], mats.white, 0.008);
  box(group, [0.05, 0.08, 0.03], [0, 1.12, -0.15], mats.gold, 0.012);
  const arms = [-1, 1].map(side => box(group, [0.12, 0.43, 0.13], [side * 0.24, 0.96, 0], uniform, 0.045));
  for (const side of [-1, 1]) cylinder(group, 0.055, 0.12, [side * 0.24, 0.69, 0], skin);
  const legs = [-1, 1].map(side => box(group, [0.13, 0.55, 0.16], [side * 0.10, 0.39, 0], mats.dark, 0.03));
  for (const side of [-1, 1]) box(group, [0.16, 0.09, 0.26], [side * 0.10, 0.075, -0.04], mats.rubber, 0.025);
  const badge = new THREE.Sprite(new THREE.SpriteMaterial({map: label(player.name), transparent: true, depthTest: false}));
  badge.position.set(0, 1.92, 0); badge.scale.set(0.95, 0.18, 1); group.add(badge);
  group.traverse(mesh => {
    mesh.userData.player = player.id;
    if (mesh.material && !mesh.isSprite) mesh.material = mesh.material.clone();
  });
  group.userData.arms = arms; group.userData.legs = legs;
  group.position.set(player.x, 0, player.z); group.rotation.y = player.yaw;
  scene.add(group); avatarMeshes.set(player.id, group); return group;
}

let state = null, socket = null, connected = false, entered = false, seq = 0, pending = [];
let yaw = 0, pitch = -0.03, predicted = {x: -0.32, z: 5.9};
let lastState = 0, reconnectAttempt = 0, reconnectTimer = null, intentional = false;
let manifestKey = '', toastTimer = null, actionAt = 0;
const keys = new Set();
const inputVector = () => ({forward: Number(keys.has('KeyW') || keys.has('ArrowUp')) - Number(keys.has('KeyS') || keys.has('ArrowDown')),
  strafe: Number(keys.has('KeyD') || keys.has('ArrowRight')) - Number(keys.has('KeyA') || keys.has('ArrowLeft'))});
function localWalkable(x, z) {
  if (!layout || Math.abs(x) > layout.width / 2 - layout.radius - 0.06 || Math.abs(z) > layout.length / 2 - layout.radius - 0.16) return false;
  for (const b of layout.colliders) {
    const nx = THREE.MathUtils.clamp(x, b.x - b.width / 2, b.x + b.width / 2);
    const nz = THREE.MathUtils.clamp(z, b.z - b.depth / 2, b.z + b.depth / 2);
    if ((x - nx) ** 2 + (z - nz) ** 2 < layout.radius ** 2) return false;
  }
  for (const p of state?.players ?? []) if (p.id !== config.self && (x - p.x) ** 2 + (z - p.z) ** 2 < (layout.radius * 2) ** 2) return false;
  return true;
}
function predict(pos, command) {
  const scale = Math.max(1, Math.hypot(command.forward, command.strafe));
  const dx = (-Math.sin(command.yaw) * command.forward + Math.cos(command.yaw) * command.strafe) * layout.speed * 0.05 / scale;
  const dz = (-Math.cos(command.yaw) * command.forward - Math.sin(command.yaw) * command.strafe) * layout.speed * 0.05 / scale;
  if (localWalkable(pos.x + dx, pos.z)) pos.x += dx;
  if (localWalkable(pos.x, pos.z + dz)) pos.z += dz;
}
function send(packet) {
  if (socket?.readyState === WebSocket.OPEN && socket.bufferedAmount < 32768) socket.send(JSON.stringify(packet));
}
function inputTick() {
  if (!connected || !layout || performance.now() - lastState > 1200) return;
  const vector = entered && !document.hidden ? inputVector() : {forward: 0, strafe: 0};
  const command = {type: 'input', seq: ++seq, ...vector, yaw, pitch};
  pending.push(command);
  if (pending.length > 100) pending.shift();
  predict(predicted, command); send(command);
}
setInterval(inputTick, 50);
setInterval(() => {if (connected) send({type: 'ping', time: Date.now()});}, 2000);
function toast(message) {
  $('toast').textContent = message; $('toast').classList.remove('hidden');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').classList.add('hidden'), 2500);
}
function fatal(message, retry = true) {
  $('fatal-message').textContent = message; $('fatal').classList.remove('hidden');
  $('retry').classList.toggle('hidden', !retry);
}
function applyState(next, initial = false) {
  const old = state;
  state = next; lastState = performance.now();
  const self = next.players.find(p => p.id === config.self);
  if (!self) return;
  if (initial || old?.epoch !== next.epoch) {
    pending = []; seq = self.ack; predicted = {x: self.x, z: self.z};
    yaw = self.yaw; camera.position.set(self.x, 1.58, self.z);
  } else {
    pending = pending.filter(command => command.seq > self.ack);
    predicted = {x: self.x, z: self.z};
    for (const command of pending) predict(predicted, command);
  }
  const liveIds = new Set(next.players.map(p => p.id));
  for (const [id, group] of avatarMeshes) if (!liveIds.has(id)) {scene.remove(group); disposeGroup(group); avatarMeshes.delete(id);}
  for (const p of next.players) {
    if (p.id === config.self) continue;
    const group = avatarMeshes.get(p.id) ?? avatarModel(p);
    group.userData.target = p; group.visible = true;
    group.traverse(mesh => {if (mesh.material?.opacity !== undefined && !mesh.isSprite) {mesh.material.transparent = !p.connected; mesh.material.opacity = p.connected ? 1 : 0.4;}});
  }
  for (const item of next.items) {
    const group = itemMeshes.get(item.id) ?? itemModel(item);
    group.userData.item = item.id;
    group.userData.owner = item.owner;
    if (item.owner === null) group.userData.target.set(item.x, item.y, item.z);
  }
  $('held-item').textContent = next.items.find(item => item.id === self.held)?.name ?? '双手空空';
  $('transfer-count').textContent = String(next.transfers);
  if (old && !old.players.find(p => p.id === config.self)?.held && self.held) {
    const before = old.items.find(i => i.id === self.held);
    if (before?.owner && before.owner !== config.self) toast('队友递给了你' + next.items.find(i => i.id === self.held).name);
  }
  const key = JSON.stringify(next.players.map(p => [p.id, p.connected, p.held]));
  if (key !== manifestKey) {
    manifestKey = key; $('players').replaceChildren();
    for (const p of next.players) {
      const row = document.createElement('div'); row.className = 'player-row' + (p.connected ? '' : ' offline');
      const dot = document.createElement('i'); dot.className = 'player-dot'; dot.style.backgroundColor = '#' + colours[p.colour].toString(16);
      const name = document.createElement('span'); name.className = 'player-name'; name.textContent = p.name + (p.id === config.self ? ' · 你' : '');
      const held = document.createElement('span'); held.className = 'player-held'; held.textContent = p.connected ? (p.held ? '手持物品' : '空手') : '重连中';
      row.append(dot, name, held); $('players').append(row);
    }
  }
  const count = next.players.filter(p => p.connected).length;
  $('player-count').textContent = `${count} / 6`;
  $('network').textContent = `已连接 · ${count} 人在舱内`;
  $('live-dot').classList.add('connected');
}
function disposeGroup(group) {
  group.traverse(mesh => {
    if (mesh.geometry) mesh.geometry.dispose();
    // Shared cabin materials are retained; dispose only per-avatar label textures.
    if (mesh.isSprite) {mesh.material.map.dispose(); mesh.material.dispose();}
    else if (mesh.material) mesh.material.dispose();
  });
}
async function connect() {
  if (socket && [WebSocket.CONNECTING, WebSocket.OPEN].includes(socket.readyState)) return;
  intentional = false; connected = false; $('fatal').classList.add('hidden');
  $('network').textContent = reconnectAttempt ? '连接中断，正在重新登机…' : '正在连接机组…';
  $('live-dot').classList.remove('connected');
  try {
    const token = document.querySelector('#session-form [name=csrfmiddlewaretoken]').value;
    const response = await fetch(config.ticketUrl, {method: 'POST', credentials: 'same-origin', headers: {'X-CSRFToken': token}, signal: AbortSignal.timeout(7000)});
    if (response.redirected || response.status === 403 || response.status === 404) {
      fatal('登录或房间状态已改变。请返回机组室，确认账号和房间仍然有效。', false); return;
    }
    if (!response.ok) throw new Error('ticket unavailable');
    const ticket = await response.json();
    socket = new WebSocket(`${location.protocol === 'https:' ? 'wss:' : 'ws:'}//${location.host}${config.socketPath}`);
    const thisSocket = socket;
    socket.addEventListener('open', () => send({type: 'hello', protocol: ticket.protocol, ticket: ticket.ticket}));
    socket.addEventListener('message', event => {
      if (thisSocket !== socket) return;
      const packet = JSON.parse(event.data);
      if (packet.type === 'welcome') {
        buildCabin(packet.layout); connected = true; reconnectAttempt = 0; seq = 0; pending = [];
        applyState(packet.state, true);
        $('enter').disabled = false; $('enter').textContent = '进入 3D 机舱 ↗';
        if (entered) toast('已重新连接，欢迎归队');
      } else if (packet.type === 'state') applyState(packet);
      else if (packet.type === 'session_end') {
        intentional = true; connected = false; keys.clear(); pending = [];
        clearTimeout(reconnectTimer); reconnectTimer = null;
        $('live-dot').classList.remove('connected'); $('network').textContent = '本次连接已结束';
        document.exitPointerLock?.();
        if (packet.reason === 'replaced') fatal('这个账号已在另一个页面进入机舱。每个账号同时只保留一个连接。', false);
        else if (packet.reason === 'access_denied') fatal('登录或房间权限已失效，请返回机组室。', false);
        else fatal('服务暂时不可用，请稍后重新连接。');
        thisSocket.close();
      }
      else if (packet.type === 'result') toast(packet.message);
      else if (packet.type === 'pong') $('latency').textContent = `${Math.max(0, Date.now() - packet.time)} ms`;
    });
    socket.addEventListener('close', event => {
      if (thisSocket !== socket) return;
      connected = false; keys.clear(); $('live-dot').classList.remove('connected');
      if (intentional) return;
      if (event.code === 4409) {fatal('这个账号已在另一个页面进入机舱。每个账号同时只保留一个连接。', false); return;}
      if (event.code === 4403) {fatal('登录或房间权限已失效，请返回机组室。', false); return;}
      if (event.code === 4429) {fatal('连接过于频繁或机舱暂时已满，请稍后重试。'); return;}
      scheduleReconnect();
    });
    socket.addEventListener('error', () => {$('network').textContent = '连接暂不可用';});
  } catch {scheduleReconnect();}
}
function scheduleReconnect() {
  connected = false; $('network').textContent = '连接中断，正在重新登机…'; $('live-dot').classList.remove('connected');
  clearTimeout(reconnectTimer);
  if (++reconnectAttempt > 8) {fatal('暂时连不上机舱。请检查网络，或返回机组室后重试。'); return;}
  reconnectTimer = setTimeout(connect, Math.min(8000, 700 * 2 ** (reconnectAttempt - 1)));
}
$('retry').addEventListener('click', () => {reconnectAttempt = 0; socket?.close(); socket = null; connect();});

let dragging = false, previousPointer = null;
function lockPointer() {
  canvas.focus();
  const result = canvas.requestPointerLock?.();
  result?.catch?.(() => toast('可按住画面拖动来转动视角'));
}
$('enter').addEventListener('click', () => {entered = true; $('entry').classList.add('hidden'); lockPointer();});
canvas.addEventListener('pointerdown', event => {
  if (!entered) return;
  dragging = true; previousPointer = {x: event.clientX, y: event.clientY};
  if (event.button === 0 && document.pointerLockElement !== canvas) lockPointer();
});
window.addEventListener('pointerup', () => {dragging = false;});
window.addEventListener('mousemove', event => {
  if (!entered) return;
  let dx = 0, dy = 0;
  if (document.pointerLockElement === canvas) {dx = event.movementX; dy = event.movementY;}
  else if (dragging && previousPointer) {dx = event.clientX - previousPointer.x; dy = event.clientY - previousPointer.y;}
  else return;
  previousPointer = {x: event.clientX, y: event.clientY};
  yaw = THREE.MathUtils.euclideanModulo(yaw - dx * 0.0026, Math.PI * 2);
  pitch = THREE.MathUtils.clamp(pitch - dy * 0.0026, -1.25, 1.25);
});
document.addEventListener('pointerlockchange', () => {if (document.pointerLockElement !== canvas) keys.clear();});
window.addEventListener('blur', () => {keys.clear(); dragging = false;});
document.addEventListener('visibilitychange', () => {keys.clear(); dragging = false;});
const raycaster = new THREE.Raycaster(); let focus = null;
function updateFocus() {
  focus = null;
  if (!entered || !connected || !state) {$('prompt').classList.add('hidden'); return;}
  const self = state.players.find(p => p.id === config.self);
  raycaster.setFromCamera({x: 0, y: 0}, camera);
  const picks = [...itemMeshes.values()].filter(mesh => mesh.userData.owner === null).concat([...avatarMeshes.values()]);
  const hits = raycaster.intersectObjects(picks, true);
  for (const hit of hits) {
    const itemId = hit.object.userData.item;
    const playerId = hit.object.userData.player;
    if (itemId) {
      const item = state.items.find(i => i.id === itemId);
      if (!item || item.owner !== null || Math.hypot(item.x - predicted.x, item.z - predicted.z) > 1.85) continue;
      focus = {item: itemId};
      $('prompt').textContent = self.held ? `${item.name} · 先放下手中的物品` : `E  拿起${item.name}`;
      break;
    }
    if (playerId) {
      const player = state.players.find(p => p.id === playerId);
      if (!player || !player.connected || Math.hypot(player.x - predicted.x, player.z - predicted.z) > 1.7) continue;
      focus = {player: playerId};
      $('prompt').textContent = self.held ? (player.held ? `${player.name} 的手里已经有东西了` : `G  递给 ${player.name}`) : `${player.name} · ${player.held ? '手持物品' : '双手空空'}`;
      break;
    }
  }
  $('prompt').classList.toggle('hidden', !focus);
  $('crosshair').classList.toggle('active', !!focus);
}
window.addEventListener('keydown', event => {
  if (!entered || ['INPUT', 'TEXTAREA'].includes(event.target.tagName)) return;
  if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(event.code)) event.preventDefault();
  keys.add(event.code);
  if (event.repeat || !connected || performance.now() - actionAt < 180) return;
  if (event.code === 'KeyQ') {send({type: 'drop'}); actionAt = performance.now();}
  if (event.code === 'KeyE' && focus?.item) {send({type: 'grab', item: focus.item}); actionAt = performance.now();}
  if (event.code === 'KeyG' && focus?.player) {send({type: 'give', target: focus.player}); actionAt = performance.now();}
});
window.addEventListener('keyup', event => keys.delete(event.code));
window.addEventListener('beforeunload', () => {intentional = true; socket?.close(1000);});
window.addEventListener('resize', () => {camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight);});

let previousFrame = performance.now(), frameCount = 0, fpsAt = previousFrame;
function animate(now) {
  const dt = Math.min(0.05, (now - previousFrame) / 1000); previousFrame = now;
  camera.rotation.set(pitch, yaw, 0, 'YXZ');
  camera.position.x = THREE.MathUtils.lerp(camera.position.x, predicted.x, 1 - Math.exp(-22 * dt));
  camera.position.z = THREE.MathUtils.lerp(camera.position.z, predicted.z, 1 - Math.exp(-22 * dt));
  const vector = inputVector();
  camera.position.y = 1.58 + (entered && connected && (vector.forward || vector.strafe) ? Math.sin(now * 0.010) * 0.012 : 0);
  for (const [id, group] of avatarMeshes) {
    const p = group.userData.target;
    if (!p) continue;
    group.position.x = THREE.MathUtils.lerp(group.position.x, p.x, 1 - Math.exp(-13 * dt));
    group.position.z = THREE.MathUtils.lerp(group.position.z, p.z, 1 - Math.exp(-13 * dt));
    const angle = Math.atan2(Math.sin(p.yaw - group.rotation.y), Math.cos(p.yaw - group.rotation.y));
    group.rotation.y += angle * (1 - Math.exp(-15 * dt));
    const phase = p.moving && p.connected ? Math.sin(now * 0.011 + id) * 0.32 : 0;
    group.userData.legs.forEach((leg, i) => {leg.rotation.x = phase * (i ? -1 : 1);});
    group.userData.arms.forEach((arm, i) => {arm.rotation.x = p.held ? -0.7 : -phase * (i ? -1 : 1);});
  }
  for (const item of state?.items ?? []) {
    const group = itemMeshes.get(item.id); if (!group) continue;
    const owner = state.players.find(p => p.id === item.owner);
    if (owner) {
      const self = owner.id === config.self;
      const position = self ? camera.position : avatarMeshes.get(owner.id)?.position;
      if (position) {
        const angle = self ? yaw : avatarMeshes.get(owner.id).rotation.y;
        const target = new THREE.Vector3(position.x - Math.sin(angle) * 0.43 + Math.cos(angle) * 0.16,
          self ? 1.05 : 1.02, position.z - Math.cos(angle) * 0.43 - Math.sin(angle) * 0.16);
        group.position.lerp(target, 1 - Math.exp(-25 * dt)); group.rotation.y = angle;
      }
    } else {
      group.position.lerp(group.userData.target, 1 - Math.exp(-20 * dt)); group.rotation.y *= Math.exp(-10 * dt);
    }
  }
  updateFocus();
  if (connected && now - lastState > 1400) {$('network').textContent = '同步延迟，等待服务器…'; $('live-dot').classList.remove('connected');}
  renderer.render(scene, camera);
  frameCount++;
  if (now - fpsAt > 1000) {$('fps').textContent = `${Math.round(frameCount * 1000 / (now - fpsAt))} FPS`; frameCount = 0; fpsAt = now;}
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
connect();
