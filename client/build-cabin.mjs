import { build } from "esbuild";
import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

// The deployed client uses the existing locked esbuild/Three.js toolchain.
// Keep the legacy bundle and template available for an immediate fallback.
await build({ entryPoints: ["client/cabin3d/src/main.js"], bundle: true,
  format: "esm", target: "es2022", minify: true, legalComments: "eof",
  outfile: "lobby/static/lobby/cabin3d.bundle.js", metafile: true,
}).then(async ({ metafile }) => {
  await writeFile("validation/cabin3d-build.json", JSON.stringify({
    outputs: Object.fromEntries(Object.entries(metafile.outputs).map(([path, data]) => [path, { bytes: data.bytes }])),
    inputs: Object.keys(metafile.inputs).length,
  }, null, 2) + "\n");
});

const versions = {};
for (const name of ["cabin3d.bundle.js", "cabin3d.bundle.css", "cabin3d-shell.css"]) {
  versions[name] = createHash("sha256").update(await readFile("lobby/static/lobby/" + name)).digest("hex").slice(0, 12);
}
let html = await readFile("client/cabin3d/index.html", "utf8");
html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi, "")
  .replace(/\sstyle="[^"]*"/gi, "");
html = "{% load static %}\n" + html.replace("</head>", `
  <link rel="stylesheet" href="{% static 'lobby/cabin3d.bundle.css' %}?v=${versions["cabin3d.bundle.css"]}">
  <link rel="stylesheet" href="{% static 'lobby/cabin3d-shell.css' %}?v=${versions["cabin3d-shell.css"]}">
  <script type="module" src="{% static 'lobby/cabin3d.bundle.js' %}?v=${versions["cabin3d.bundle.js"]}"></script>
</head>`).replace("</body>", `
  <nav class="cloud-room-bar"><a href="{% url 'room' room.pk %}">← 返回机组室</a><span id="cloud-summary">正在连接同舱队友…</span></nav>
  <div id="cloud-entry" class="cloud-overlay"><section class="cloud-card">
    <small>PRIVATE CREW / 3D TRAINING</small><h1>欢迎来到新机舱</h1>
    <p>房间 {{ room.code }} · 最多 6 人<br>走近物品，面向它按 E；面向空手队友按 G 递交；按 Q 放下。</p>
    <button id="cloud-enter" disabled>正在准备机舱…</button>
    <p class="cloud-note">WASD 移动 · 鼠标转向，也可按住左键拖动 · Esc 松开鼠标<br>当前为联机训练，驾驶和故障将在后续接入。</p>
  </section></div>
  <div id="cloud-error" class="cloud-overlay hidden" role="alert"><section class="cloud-card">
    <h1>暂时无法继续联机</h1><p id="cloud-error-message">连接已中断。</p>
    <button id="cloud-retry">重新连接</button><a href="{% url 'room' room.pk %}">返回机组室</a>
  </section></div>
  <form id="session-form" hidden>{% csrf_token %}</form>{{ config|json_script:"cabin-config" }}
</body>`);
await writeFile("cabin/templates/cabin/cabin.html", html);
console.log("Built new 3D cabin and same-origin Django template; legacy fallback retained.");
