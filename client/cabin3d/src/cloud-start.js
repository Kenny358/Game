// Small independent entry: paint useful feedback even while Three.js downloads.
import { startupStage, startupFailure } from "./Startup.js";

startupStage("assets");
const timer = setTimeout(() => {
  const stage = document.getElementById("cloud-startup")?.dataset.stage;
  if (stage && !["ready", "failed"].includes(stage)) {
    const hint = document.getElementById("cloud-loading-hint");
    if (hint) hint.textContent = "准备时间稍长，可以继续等待；连接失败时可重试或返回机组室。";
  }
}, 8000);
const finish = ({ detail }) => {
  if (["ready", "failed"].includes(detail?.stage)) {
    clearTimeout(timer); window.removeEventListener("cabin:startup", finish);
  }
};
window.addEventListener("cabin:startup", finish);
const module = document.getElementById("cabin-app-module")?.href;
if (!module || new URL(module).origin !== location.origin) {
  startupFailure("缺少机舱资源地址，请返回机组室重试。");
} else {
  import(module).catch(() => startupFailure("机舱资源加载失败，请检查网络后重试，或返回机组室。"));
}
