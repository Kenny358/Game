// Local-only timing marks. No account, ticket, or network payload is recorded.
const labels = {
  assets: "正在加载 3D 资源…",
  config: "正在准备机舱配置…",
  ticket: "正在验证登机资格…",
  socket: "正在建立联机连接…",
  handshake: "正在同步同舱机组…",
  scene: "正在布置 3D 机舱…",
  frame: "正在绘制第一帧…",
  ready: "机舱已准备好，可以进入。",
  failed: "准备未完成，请重试或返回机组室。",
};

export function startupStage(stage) {
  const root = document.getElementById("cloud-startup");
  if (!root || !labels[stage] || ["ready", "failed"].includes(root.dataset.stage)) return;
  root.dataset.stage = stage;
  root.textContent = labels[stage];
  performance.mark(`cabin:startup:${stage}`);
  window.dispatchEvent(new CustomEvent("cabin:startup", { detail: { stage, at: Math.round(performance.now()) } }));
}

export function startupFailure(message) {
  startupStage("failed");
  const enter = document.getElementById("cloud-enter");
  if (enter) enter.disabled = true;
  const reason = document.getElementById("cloud-error-message");
  if (reason) reason.textContent = message;
  document.getElementById("cloud-entry")?.classList.add("hidden");
  document.getElementById("cloud-error")?.classList.remove("hidden");
}
