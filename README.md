# 小小航空：私人训练房与 V2 联机短途航班

已完成：私人账号、首次改密、六人房间、邀请、准备与房主管理，以及**真正的第一人称 3D 机舱**。机舱内可多人移动、碰撞、拿起和放下物品，并将物品递给空手队友。角色和物品状态通过 WebSocket 同步。

当前提供两种固定房型：**V1 训练房**（多人走动、拿放和递交）与 **V2 短途航班**（关门、入座、驾驶、起飞、巡航、落地、房主重开）。V2 保留物品协作；餐饮、故障与经营尚未开放。服务器决定航班物理和结算，客户端只发送输入。

现有私人内测服务为 [小小航空](https://private-flight-beta-06v1.onrender.com/)。使用各自已有的私人账号，首次登录先改密；可单人准备试飞，也可分享房间码或邀请链接给朋友。账号、房间与密码保存在既有数据库中，重开航班只更换本轮 runId。部署沿用原 Free 单实例和 Free PostgreSQL，配置见 `render.yaml`、`deploy/`。

技术：Python 3.11+、Django 5.2 LTS、Channels、Uvicorn、Three.js/WebGL 2。账号沿用 django-axes 和 Argon2id。Three.js 已打包为本地静态文件，无第三方 CDN 脚本。源码附带已构建的前端文件，直接运行不需要 Node.js。

## V2 操作

首页选择「创建 V2 短途航班」。后舱准星对准登机门按 E 关门，空手走到前舱驾驶位按 E 入座。
Shift 加油门；约 205–220km/h 后 S 拉起，W 压低，A/D 滚转；P 自动驾驶，L 起落架。
巡航 180m 以上、距跑道超过 4km 时可开 AP；目标高度 600m，巡航开 AP 后可离座。
距跑道 6km 返回驾驶席，4km 开始手动进近，放下起落架；Ctrl 减油门，Space 地面刹车，停在绿色区域。
结算后房主点击「再来一趟」。离线不能操作；切出窗口清空按键，驾驶输入超时会暂停航班。
生产启用需 `HUB_FLIGHT_V2_ENABLED=1`；关闭开关后保留 V1。房型创建后不能切换，旧 V1 房保持原协议。

## 本地运行

在本目录打开终端，依次运行：

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python manage.py migrate
.venv/bin/python manage.py provision_pilot captain
.venv/bin/python run_cabin.py
```

打开 <http://127.0.0.1:8000/>。创建账号时终端会交互询问临时密码，输入不会显示。临时密码至少 15 位、最多 128 位，24 小时有效。首次登录后，账号必须设置不同的新密码才能创建或加入房间。源码不附带任何可直接使用的默认账号或密码。

为朋友分别运行 `provision_pilot friend_name`。账号为 3–32 位小写字母、数字或下划线，以字母开头。通过已有的私人联系渠道分别转交账号与临时密码，朋友改密后，你不知道他们的新密码。

本地的 `127.0.0.1` 邀请链接只适用于同一台电脑；发给朋友不会连接到你的电脑。跨互联网使用需要部署。当前没有把 Mac 端口开放到公网。

**请使用 `run_cabin.py` 启动。** 普通 Django `runserver` 只提供原来的 HTTP 页面，不提供本项目的实时机舱通道。

## 进入 3D 机舱

一至六位成员登录、加入同一房间并全部准备后，房主进入简报，所有成员点击“进入 3D 机舱”。每人使用自己的账号；同账号的新机舱连接会替换旧连接。

| 操作 | 键鼠 |
| --- | --- |
| 移动 | WASD |
| 转视角 | 鼠标；浏览器不支持锁定鼠标时，按住画面拖动 |
| 拿起 | 看向近处物品，按 E |
| 递交 | 面向近处的空手队友，按 G |
| 放下 | Q |
| 释放鼠标 | Esc |

后舱两侧物品台有咖啡、瓶装水、餐盒、小包裹、抱枕和空杯。每人同时拿一件，服务器检查归属、距离、朝向以及接收者是否空手。放下采用受控位置与过渡动画，暂不模拟自由投掷、弹跳或复杂刚体物理。

### 新 3D 训练客户端

`client/cabin3d/` 包含接入的 Three.js 场景、训练 HUD 和本地玩法源代码。
公网入口始终使用服务器的私人账号、房间与一次性票据；云端训练目前只开放
移动、拿取、放下、递交。V2 的驾驶通过服务器运行；详见 [冻结协议](docs/FLIGHT_V2.md)。

构建与检查（从本仓库根目录运行）：

```sh
npm ci
npm run build
node --test client/tests/socket-transport.test.mjs
python manage.py test cabin lobby
python tools/realtime_smoke.py
```

生产资源由已锁定的 esbuild / Three.js 0.188.0 构建并随仓库发布，Render
运行原有 Python 构建流程即可，无需增加服务。构建生成同源 JS/CSS 和 Django
模板，配置 JSON 编入产物；生成页面不需要 CDN 或内联执行脚本。

本地完整玩法使用 Vite：进入 `client/cabin3d/`，运行 `npm ci` 和 `npm run dev`。
可用 `npm run build:embed` 验证独立嵌入包。源代码使用构建时 JSON/CSS 导入，
不支持通过 Python 静态服务器直接打开源文件。

每次进入机舱后先点击“进入 3D 机舱”；右上角可切换低画质。断线时操作暂停，
界面提供重连和返回入口。同账号被替换或权限失效时返回机组室处理，避免自动
重连互相顶号。需要临时回到旧客户端时，在已授权机舱地址末尾加
`?client=legacy`，账号与房间检查仍然生效。

### 首次打开与进入机舱

Render Free 在无入站流量 15 分钟后会休眠，下次请求唤醒通常约需一分钟。
这段等待发生在页面返回前，游戏内加载条无法消除；当前继续保持免费服务。
提前打开一次链接、等登录页出现后再邀请朋友测试即可，不添加定时保活服务。
参见 [Render 免费服务说明](https://render.com/docs/free#spinning-down-on-idle)。

成员进入简报后，只预载机舱代码，不执行游戏、不申请票据、不建立 WebSocket。
进入机舱时，小入口先显示资源、验证、连接、同步、场景和首帧的实际阶段；
第一帧绘制成功后进入按钮才启用。准备失败可重试或返回，长时间等待也保留退出入口。
构建器为 app/start/style/shell 生成含内容指纹的文件名，WhiteNoise 仅对这些文件
启用 immutable 缓存并提供预压缩资源。私人页面、会话与票据继续 no-store。

定位耗时时可看 Navigation/Resource Timing、`cabin:startup:*` 的 Performance marks
和动态响应的 `Server-Timing: app;dur=...`；只包含时长，不上传诊断记录。
“首个页面首字节慢”和“已进入后的 RTT”需要分别测量。

可复跑生产资源的浏览器启动验收（复用下方构建好的 probe 目录）：

```sh
python tools/browser_probe.py --assets /tmp/flight-probe-assets --directory /tmp/flight-startup-runtime --port 8096 --deployed-static --ticket-delay-ms 200 --asset-delay-ms 500
```

打开 `http://127.0.0.1:8096/__probe__/launch?actor=a&kind=startup&series=example&prepare=1`，
会经过真实登录与简报页后使用生产脚本，保存 3 个启动样本；不加 `prepare=1` 可测直接进入。
人为延迟只用于可控实验，不能当成公网提速幅度。用 `fault=asset`、`fault=ticket`
或 `fault=frame` 可分别检查资源加载、登机失败和首帧失败的回退入口。
全部诊断地址只存在于本地测试服务，生产应用不导入这些路由。

### V2 驾驶协议与回归

冻结规范为 `docs/FLIGHT_V2.md` 和 `docs/flight-v2.contract.json`，样例在
`client/tests/fixtures/flight-v2/`。`Room.game=flight` 保留 V1；`flight_mvp` 使用 V2。
生产默认关闭 V2；本次在原免费服务通过 `HUB_FLIGHT_V2_ENABLED=1` 启用，未增加资源。
热餐接口保留但 capability 为 false，返回 NOT_AVAILABLE；本轮先验证驾驶闭环。

```sh
python tools/export_flight_contract.py
python manage.py test cabin lobby
node --test client/tests/experience.test.mjs client/tests/socket-transport.test.mjs client/tests/flight-transport.test.mjs
python tools/realtime_smoke.py
python tools/flight_smoke.py /tmp/flight-v2-acceptance.json
```

最后一项用隔离数据库、六个生成的测试账号及真实 HTTP/WS 约需三分钟，
按正常 20Hz 服务端时钟走到驾驶舱，抢座、起飞、AP、断线重连、4km 队友接管、落地刹车、
一致结算和房主重开。不会修改真实账号，也不连接公网。

另可用 `node client/tests/build-flight-scene-probe.mjs /tmp/flight-scene-assets`，
再把该目录传给 `tools/browser_probe.py --assets ... --directory ... --port 8101 --deployed-static`，
打开本地 launch?actor=a，验证八个权威状态样例的实际 WebGL 绘制。
此项是渲染契约检查，不是浏览器键鼠完成一趟联机驾驶的验收。

浏览器键鼠闭环使用 `client/tests/browser-flight-probe.js`。将该入口通过 esbuild 打包为
临时 `probe.js`，运行 `tools/browser_probe.py --game flight_mvp --deployed-static --assets ... --directory ... --port 8104`，
依次打开 `http://localhost:8104/__probe__/launch?actor=b` 和 `http://127.0.0.1:8104/__probe__/launch?actor=a`。
脚本使用 DOM 键盘和拖动鼠标事件经过正式 InputController/main/SocketTransport，经过正常登录、票据和真实 WS。
不会赋值飞行状态、跳过时间或直接调用协议动作。保留驾驶页前台，等待约三分钟自动起飞、落地和重开。
此项属于自动事件验收；真实鼠标锁定许可与跨地区多人体验仍由玩家实测。
`browser-v1-release-probe.js` 可用默认 `--game flight` 回归双人走动、拿取、递交和放下。

### 渲染资源与浏览器回归

资源所有权的 Node 测试使用真实 Three.js 对象，验证释放事件和共享资源保留；
GPU 数量、界面布局和网络交互由本地浏览器验收工具另测：

```sh
node --test client/tests/experience.test.mjs client/tests/socket-transport.test.mjs
node client/tests/build-probe.mjs /tmp/flight-probe-assets
python tools/browser_probe.py --assets /tmp/flight-probe-assets --directory /tmp/flight-probe-runtime
```

在同一浏览器中分别打开 `http://localhost:8091/__probe__/launch?actor=b` 和
`http://127.0.0.1:8091/__probe__/launch?actor=a`。两份文档使用不同来源的隔离
会话，通过真实登录、CSRF、一次性票据和 WebSocket 运行生产客户端。
工具会预热后执行 20 轮物品交互、5 次退出重进、HUD 更新计数、指针锁定
拒绝回退，并在 900/560 像素的布局样本中检查边界与按钮命中。

结果和 Canvas 画面保存在指定运行目录。测试角色退出时等待服务器的宽限期
结束，确认队友模型确实被移除再重进。比较 GPU 计数时使用相同成员/物品
状态，允许预热缓存，不能以“计数未归零”单独判断泄漏。

此工具强制本地模式、独立 SQLite 目录和回环地址，使用独立 Cookie 名称，
生产模式拒绝启动；诊断入口和驱动不包含在生产浏览器 bundle 中。

页面会显示连接状态、往返延迟、在线成员、手中物品和成功递交次数。浏览器需要 WebGL 2；当前以桌面键鼠为目标，没有手机触屏操控。

## 实时同步与重连

- 服务器以 20 Hz 计算移动和碰撞，以 10 Hz 广播快照；客户端预测自身移动并用服务器确认校正，对队友做平滑显示。
- 客户端发送输入意图，不能直接修改坐标或物品所有者。刷输入包不会增加服务器模拟时间。
- 移动输入超过 250 毫秒未更新则停止角色，避免掉线后一直走。
- 短暂断线后点击重新连接；服务端为角色和手持物保留十秒。超过十秒会释放座位并把物品放到安全位置，之后重连重新出生。
- 每账号只保留一个实时连接；开新页面会替换旧页面，不复制角色或物品。
- 实时会话每秒重新核对登录和房间资格；退出、停用、改密失效或房间阶段改变会使连接失效。
- 当前机舱状态保存在一个进程内；服务器重启会重置机舱，账号和房间仍在数据库中。空机舱五分钟后清理。

**当前必须保持一个 ASGI 工作进程。** 使用附带启动器，不要为它配置多个 worker 或直接水平扩容。需要扩容时，应先加入房间路由和独立状态协调。

## 修改前端

已构建文件在 `lobby/static/lobby/cabin.bundle.js`，源文件在 `client/cabin.js`。修改后运行：

```sh
npm ci
npm run build
```

开发依赖由 `package-lock.json` 固定；第三方许可见 `THIRD_PARTY_NOTICES.md`。替换静态构建后在浏览器刷新页面。

## 常用维护

```sh
.venv/bin/python manage.py provision_pilot friend_name --reset
.venv/bin/python manage.py provision_pilot friend_name --disable
.venv/bin/python manage.py axes_reset_username friend_name
.venv/bin/python manage.py cleanup_hub
.venv/bin/python manage.py test
```

重置密码会让旧会话的认证校验失效，并重新要求首次改密。停用账号会拒绝之后的认证请求。`axes_reset_username` 只清除相应账号的尝试记录；若共享 IP 也触发限流，需由管理员核实后使用 Axes 的 IP 重置命令。每天执行一次清理命令，删除过期房间、会话和超过七天的登录元数据。

`var/` 保存数据库与本地随机密钥，被 `.gitignore` 排除。不要分享、提交或放进静态资源目录。数据库备份同样含有密码哈希、会话和安全日志，应单独保护。

## 房间规则

- 每个账号最多占用一个房间座位；每房最多六人。
- 房间码十位，六小时后房间过期；邀请 GET 只显示确认页，不自动占座。
- 只有已完成改密的有效账号可以凭码申请加入未锁定的准备中房间。
- 当前成员才能读取成员名单或操作房间；知道房间 UUID 不提供权限。
- 只有房主能锁房、更新码、移除成员、进入简报或返回准备室。
- 被移除者在本房间生命周期内不能再次加入；旧邀请码轮换后失效。
- 至少一位在线成员且全部准备后可进入简报；新成员加入、移除成员或房主交接会重置准备状态。
- 页面关闭或网络中断超过 45 秒显示暂时离线，不自动踢人；房主回来可继续。显式离开会将房主交给最早加入的剩余成员，最后一人离开则关闭房间。
- 同一账号的多个准备室标签页共用一个座位；实时机舱只允许其中一个连接有效。

## 公网部署边界

请先阅读上一级目录的《安全边界与部署方案》。生产开关不等于安全部署已经完成。

安装 `requirements-production.txt` 后，生产环境需要这些变量：

| 变量 | 用途 |
| --- | --- |
| `HUB_ENV=production` | 关闭调试、启用安全 Cookie、HTTPS 跳转和 HSTS |
| `DJANGO_SECRET_KEY` | 至少 50 字符的独立随机秘密；由部署系统安全注入 |
| `HUB_HOSTS` | 精确域名，以逗号分隔，禁止通配符；Render 自动加入其分配的 `RENDER_EXTERNAL_HOSTNAME` |
| `HUB_DATA_DIR` | 应用私有可写数据目录 |
| `PGDATABASE` / `PGUSER` / `PGPASSWORD` / `PGHOST` | 私网 PostgreSQL，不公开数据库端口 |
| `PGPORT` | 可选，默认 5432 |
| `HUB_TRUST_TLS_PROXY=1` | 仅在私有反向代理确实覆盖转发协议头时启用；由 Uvicorn 校验代理 IP 后处理 |
| `HUB_WS_ORIGINS` | 可选的精确 WebSocket 来源列表；生产默认使用 `https://` 加 `HUB_HOSTS` |
| `HUB_PROXY_IPS` | 允许提供转发头的代理 IP/CIDR；禁止 `*` 和整个互联网范围 |
| `HUB_PORT` | 可选监听端口；本地使用非 8000 端口时还须设置对应 `HUB_WS_ORIGINS` |

部署时先运行迁移、`collectstatic --noinput`、`check --deploy`，再用 `python run_cabin.py` 运行单进程 Uvicorn ASGI 服务，绑定私有接口，由支持 WebSocket 升级的 HTTPS 代理转发。不要使用旧版的 WSGI 多进程启动方式。[Django 部署文档](https://docs.djangoproject.com/en/5.2/howto/deployment/checklist/)

应用限流默认只信任直连对端 IP，不读取用户自报的 `X-Forwarded-For`。代理部署必须同时配置边缘限流和可信真实 IP 传递；否则所有用户会被算在代理的同一 IP 下，可能一起触发登录冷却。不要仅修改一个请求头名称就认为已配置完成。

启动器已设置全局并发上限与 WebSocket 队列/帧限制；ASGI 入口将登录、改密的并发密码验证限制为两个。健康检查 `/healthz/` 仅返回可用性，不能登录、创建账号或读取房间。

公网验证覆盖 HTTPS、健康、登录页、匿名访问拒绝与发布资源指纹。跨地区六台设备的驾驶体验及备份恢复仍需单独验收；本地自动化测试不等于真实网络体验。

## 后续游戏接入

房间已有固定的 `game` 字段，首个值是 `flight`；未来新增游戏时再加入服务器白名单与对应场景，账号、邀请和房主权限可继续沿用。目前没有任意远程脚本或插件加载能力。

实时机舱已经使用 30 秒有效、单次使用、绑定账号/会话/房间的入局凭证，且不把凭证拼到 URL 中。来源检查采用精确 Origin 列表，生产只允许 WSS。消息大小、频率、输入字段和物品操作继续在服务端验证。

## 验证范围

自动化测试覆盖原来的账号/房间边界，以及移动速度、碰撞、无效输入、物品独占、递交、放下、重连回收、准入票据、机舱权限、权限存储故障、云端账号初始化、私密凭据交付、Host/代理校验与密码验证并发限制。运行 `python manage.py test`。

另外运行 `python tools/realtime_smoke.py`，会自动使用临时数据库、六个测试账号和仅监听本机的服务器，经过真实 HTTP 登录与六条 WebSocket 连接检查移动、抢物、递交、重连、旧连接替换、票据重放拒绝与退出撤销。不会使用已有账号或房间数据。

浏览器中已经人工操作验证 3D 渲染、移动、拖动视角和拿起瓶装水。六客户端测试为协议客户端，不能等同于六台电脑上的六个 3D 浏览器。

并发测试使用本地 SQLite；生产 PostgreSQL 和真实网络仍需单独验证。没有进行外部目标扫描或大流量压测。
