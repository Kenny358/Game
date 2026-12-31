import { build } from "esbuild";
import { readFile, writeFile, readdir, unlink } from "node:fs/promises";
import { createHash } from "node:crypto";

// The deployed client uses the existing locked esbuild/Three.js toolchain.
// Keep the legacy bundle and template available for an immediate fallback.
const staticDirectory = "lobby/static/lobby/";
// Remove only our generated copies; never touch Gemini's source or other assets.
for (const name of await readdir(staticDirectory)) {
  if (/^cabin3d-(app|start|style|shell)-[a-f0-9]{12}\.(js|css)$/.test(name)) await unlink(staticDirectory + name);
}
const appBuild = await build({ entryPoints: ["client/cabin3d/src/main.js"], bundle: true,
  format: "esm", target: "es2022", minify: true, legalComments: "eof",
  outfile: "lobby/static/lobby/cabin3d.bundle.js", metafile: true,
});
const startBuild = await build({ entryPoints: ["client/cabin3d/src/cloud-start.js"], bundle: true,
  format: "esm", target: "es2022", minify: true, legalComments: "eof",
  outfile: staticDirectory + "cabin3d.start.js", metafile: true });

const assets = {};
for (const [kind, source] of Object.entries({ app: "cabin3d.bundle.js", start: "cabin3d.start.js", style: "cabin3d.bundle.css", shell: "cabin3d-shell.css" })) {
  const data = await readFile(staticDirectory + source);
  const hash = createHash("sha256").update(data).digest("hex").slice(0, 12);
  const name = `cabin3d-${kind}-${hash}.${source.endsWith(".css") ? "css" : "js"}`;
  await writeFile(staticDirectory + name, data);
  assets[kind] = { path: "lobby/" + name, bytes: data.length, sha256: createHash("sha256").update(data).digest("hex") };
}
await writeFile("validation/cabin3d-build.json", JSON.stringify({
  outputs: Object.fromEntries(Object.entries({ ...appBuild.metafile.outputs, ...startBuild.metafile.outputs }).map(([path, data]) => [path, { bytes: data.bytes }])),
  inputs: Object.keys(appBuild.metafile.inputs).length, assets,
}, null, 2) + "\n");
await writeFile("lobby/templates/lobby/cabin3d-preload.html", `{% load static %}\n<link rel="modulepreload" href="{% static '${assets.app.path}' %}">\n`);
let html = await readFile("client/cabin3d/index.html", "utf8");
html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi, "")
  .replace(/\sstyle="[^"]*"/gi, "");
html = "{% load static %}\n" + html.replace("</head>", `
  <link rel="stylesheet" href="{% static '${assets.style.path}' %}">
  <link rel="stylesheet" href="{% static '${assets.shell.path}' %}">
  <link id="cabin-app-module" rel="modulepreload" href="{% static '${assets.app.path}' %}">
  <script id="cabin-launcher" type="module" src="{% static '${assets.start.path}' %}"></script>
</head>`).replace("</body>", `
  <nav class="cloud-room-bar"><a href="{% url 'room' room.pk %}">← 返回机组室</a><span id="cloud-summary">正在连接同舱队友…</span></nav>
  <div id="cloud-entry" class="cloud-overlay"><section class="cloud-card">
    <small>PRIVATE CREW / {% if room.game == 'flight_mvp' or room.game == 'flight_coop' or room.game == 'flight_maintenance' or room.game == 'flight_shift' %}{% if room.game == 'flight_shift' %}CREW SHIFT / PROTOCOL 5{% elif room.game == 'flight_maintenance' %}MAINTENANCE / PROTOCOL 4{% elif room.game == 'flight_coop' %}MEAL CO-OP / PROTOCOL 3{% else %}SHORT FLIGHT V2{% endif %}{% else %}3D TRAINING V1{% endif %}</small><h1>欢迎来到新机舱</h1>
    <p>房间 {{ room.code }} · 最多 {% if room.game == 'flight_shift' %}3{% else %}6{% endif %} 人<br>走近物品，面向它按 E；面向空手队友按 G 递交；按 Q 放下。</p>
    <p id="cloud-startup" class="cloud-note" role="status" aria-live="polite" data-stage="pending">正在加载 3D 资源…</p>
    <button id="cloud-enter" disabled>正在准备机舱…</button>
    <p class="cloud-note"><span id="cloud-loading-hint">首次准备可能需要一点时间，请保持此页面。</span> <a href="{% url 'cabin' room.pk %}">重新尝试</a> · <a href="{% url 'room' room.pk %}">返回机组室</a></p>
    <noscript><p>请启用 JavaScript 后重新尝试，或<a href="{% url 'room' room.pk %}">返回机组室</a>。</p></noscript>
    <p class="cloud-note">WASD 移动 · 鼠标转向，也可按住左键拖动 · Esc 松开鼠标<br>{% if room.game == 'flight_mvp' or room.game == 'flight_coop' or room.game == 'flight_maintenance' or room.game == 'flight_shift' %}{% if room.game == 'flight_shift' %}完整短航班：安全落地、修好漏水、送达两份热餐；巡航开放任务。{% elif room.game == 'flight_maintenance' %}维修短航班：关门入座，巡航后机组持扳手对准漏水按 E。{% else %}V2 短途航班：关门入座，Shift 加速，S 拉起，P 自动驾驶，L 起落架，Space 地面刹车。{% endif %}{% else %}当前为 V1 联机训练，支持移动、拿取与递交。{% endif %}</p>
  </section></div>
  <div id="cloud-error" class="cloud-overlay hidden" role="alert"><section class="cloud-card">
    <h1>暂时无法继续联机</h1><p id="cloud-error-message">连接已中断。</p>
    <button id="cloud-retry">重新连接</button><a href="{% url 'room' room.pk %}">返回机组室</a>
  </section></div>
  <form id="session-form" hidden>{% csrf_token %}</form>{{ config|json_script:"cabin-config" }}
</body>`);
await writeFile("cabin/templates/cabin/cabin.html", html);
console.log("Built new 3D cabin and same-origin Django template; legacy fallback retained.");
