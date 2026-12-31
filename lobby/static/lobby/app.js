"use strict";
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const field = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(field.value);
      document.getElementById("copy-status").textContent = "链接已复制，发给朋友吧。";
    } catch {
      field.select();
      document.getElementById("copy-status").textContent = "请复制选中的邀请链接。";
    }
  });
});
const room = document.getElementById("room");
if (room) {
  let stopped = false;
  let manifest = null;
  async function refresh() {
    if (stopped || document.hidden) return;
    const status = document.getElementById("connection-status");
    try {
      const response = await fetch(room.dataset.stateUrl, {credentials: "same-origin", cache: "no-store", signal: AbortSignal.timeout(6000)});
      if (response.redirected) { window.location.assign(response.url); return; }
      if (response.status === 404) { window.location.assign("/"); return; }
      if (!response.ok) throw new Error("unavailable");
      const state = await response.json();
      const key = JSON.stringify(state.players.map(p => [p.id, p.name, p.host]));
      if (state.state !== room.dataset.state || String(state.host) !== room.dataset.host || (manifest !== null && key !== manifest)) {
        stopped = true; window.location.reload(); return;
      }
      manifest = key;
      // Reconcile the initial HTML too, in case someone joined during page load.
      const initialIds = [...document.querySelectorAll(".crew-row")].map(row => Number(row.dataset.player));
      if (JSON.stringify(initialIds) !== JSON.stringify(state.players.map(p => p.id))) {
        stopped = true; window.location.reload(); return;
      }
      document.getElementById("crew-count").textContent = `${state.players.length} / ${state.capacity || 6} 已登机`;
      document.getElementById("room-code").textContent = state.code;
      document.getElementById("room-lock").textContent = state.locked ? "房间已锁定" : "持码成员可加入";
      document.getElementById("invite-link").value = `${window.location.origin}/join/${state.code}/`;
      const lock = document.getElementById("lock-button");
      if (lock) lock.textContent = state.locked ? "解锁房间" : "锁定房间";
      document.querySelectorAll(".crew-row").forEach((row, index) => {
        const player = state.players[index];
        const tag = row.querySelector(".ready-tag");
        tag.textContent = player.ready ? "已准备" : "待准备";
        tag.classList.toggle("is-ready", player.ready);
        row.querySelector(".crew-name > span").textContent = `${player.host ? "房主" : "机组成员"} · ${player.online ? "在线" : "暂时离线"}`;
      });
      const self = state.players.find(p => p.id === state.self);
      const ready = document.getElementById("ready-button");
      if (ready && self) ready.textContent = self.ready ? "取消准备" : "我准备好了 ✓";
      const start = document.getElementById("start-button");
      if (start) start.disabled = !state.can_start;
      status.textContent = "机组状态已同步 · 每两秒更新";
    } catch {
      status.textContent = "连接暂时中断，正在重试…";
    }
  }
  // Sequential polling avoids overlapping requests on slow connections.
  async function loop() { await refresh(); if (!stopped) window.setTimeout(loop, 2000); }
  loop();
}
