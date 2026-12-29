// Uses disposable local credentials delivered only by the loopback test server.
async function launch() {
  const fixture = JSON.parse(document.getElementById("probe-fixture").textContent);
  const response = await fetch("/login/", { credentials: "same-origin" });
  const dom = new DOMParser().parseFromString(await response.text(), "text/html");
  const token = dom.querySelector("input[name=csrfmiddlewaretoken]")?.value;
  if (!token) throw new Error("本地登录页未提供验证信息");
  const body = new URLSearchParams({ username: fixture.username, password: fixture.password, csrfmiddlewaretoken: token });
  const login = await fetch("/login/", { method: "POST", credentials: "same-origin", headers: { "X-CSRFToken": token }, body });
  if (!login.ok || new URL(login.url).pathname === "/login/") throw new Error("本地测试登录失败");
  sessionStorage.removeItem("probe-rejoins"); sessionStorage.removeItem("probe-rejoins-done");
  location.replace(fixture.target);
}
launch().catch((error) => { document.getElementById("launch-status").textContent = error.message; });
