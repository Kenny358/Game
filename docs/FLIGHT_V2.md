# flight-v2.0：联机驾驶接口（冻结）

本轮是驾驶阶段：真实起飞、巡航、进近、接地、刹车、结算、房主重开。
热餐、四按钮完整表现、GLB 与新音频尚未接入；不得在 UI 显示已开放。
机器可读清单见 `flight-v2.contract.json`；完整 JSON 样例在
`client/tests/fixtures/flight-v2/`，由实际 Python 权威服导出。

## 房间与版本

| Room.game | protocol | 页面 mode | 行为 |
| --- | --- | --- | --- |
| flight（原默认值） | 1 | cloud-training | 原训练协议、物品与规则保持兼容 |
| flight_mvp | 2 | cloud-flight | 本文驾驶规则 |

使用现有 `POST /rooms/create/`，默认不传 game 仍建 V1；V2 传 `game=flight_mvp`。
真实私人登录、CSRF、准备/简报、加入限制沿用 V1；房间类型创建后不切换。
`HUB_FLIGHT_V2_ENABLED` 本地默认 1，生产默认 0；没有为本轮改动云配置或创建资源。
当前产品 HUD 尚待 Gemini 接线，首页暂不展示 V2 房间按钮；本轮通过协议客户端验证。
V2 不能使用 `?client=legacy`，返回 409。未知房间类型/协议拒绝，不降级。

`Room.state` 的 waiting/briefing/closed 与游戏的 phase 是两套不同状态。
返回准备室、踢人或退出导致准备重置时，旧实时世界与连接失效，重新开舱获得新 epoch。

## 登录与握手

1. 正常登录、进入有效房间的 briefing。
2. 用页面 CSRF 令牌 POST `/rooms/{id}/cabin/ticket/`，返回 `{ticket, protocol:2}`。
3. 以正常会话 Cookie、同源 Origin 打开 `/ws/cabin/{id}/`；票据不放 URL。
4. 首包严格为 `{"type":"hello","protocol":2,"ticket":"..."}`。
5. welcome 为 `{type, protocol:2, self, layout, state}`。

房间、票据响应、hello、welcome 的版本必须一致。票据仍为 30 秒、单次、绑定用户/会话/房间。
ping/pong、session_end、匿名/跨源拒绝、单账号单连接、原有速率与包体限制保持原义。

## 输入：每秒 20 次

```json
{"type":"input","runId":"11111111111111111111111111111111","seq":1,"yaw":0,"pitch":-0.04,"forward":0,"strafe":0,"pilotThrottle":1,"pilotPitch":0,"pilotRoll":0,"pilotBrake":false}
```

以上是全部字段，不发送 crouching、pilotBoost 或本地其它字段。
seq 为连接内递增整数（1 至 2^31-1，单次跃迁最多 200）；重连按 welcome 自身 ack 初始化。
yaw 有限、范围 ±100000；pitch 有限、范围 ±1.3；走路与三个驾驶轴为有限 [-1,1]；brake 为严格布尔。
runId 为当前航班的 32 位小写十六进制 ID，不是登录秘密。

pilotThrottle 是油门变化方向，不是目标油门；pilotPitch 正数抬头；pilotRoll 正数右滚。
非驾驶员必须发送中性驾驶轴；驾驶员 forward/strafe 必须为 0。违规输入拒绝，不替玩家控制飞机。
超过 250ms 未收到输入清除运动轴；活动飞行中驾驶员超过 1 秒未更新则暂停推进。
失焦、隐藏与失去操作权限时客户端应立即发送全中性输入，不重放积压操作。

## 动作与回执

动作公共字段恰为 `type/runId/actionId`，另加表中参数；actionId 为连接内递增整数 1..2^31-1。

| type | 额外字段 | 本阶段 |
| --- | --- | --- |
| grab | item:非空字符串，≤64 | 可用；沿用权威物品范围与归属 |
| drop | 无 | 可用 |
| give | target:正整数用户 ID | 可用；不能向正在驾驶者递东西 |
| enter_cockpit | 无 | 近且面向站点、无阻挡、空手、驾驶席空闲 |
| leave_cockpit | 无 | 地面停稳，或巡航 AP 已开启；需有安全出口 |
| toggle_door | 无 | 仅 boarding，近且面向舱门 |
| toggle_autopilot | 无 | 当前驾驶员，cruise、≥180m、距阈值>4km |
| toggle_gear | 无 | 当前驾驶员，takeoff/cruise/approach |
| restart_flight | 无 | 仅房主、仅 debrief |
| microwave | 无 | 保留，返回 NOT_AVAILABLE |
| serve_passenger | targetId:非空字符串，≤64 | 保留，返回 NOT_AVAILABLE |

V1 原动作包不加这两个 ID，也不接受上述新动作；仅 V2 用新格式。
物品与新站点分别按 layout 提供的水平范围校验；站点额外检查布局遮挡。

回执格式固定：

```json
{"type":"result","actionId":1,"actionType":"toggle_gear","runId":"11111111111111111111111111111111","currentRunId":"11111111111111111111111111111111","ok":true,"code":"OK","message":"操作完成。","revision":24}
```

runId 对应请求，currentRunId 对应服务端当前航班。因此成功 restart 的两个 ID 不同。
schema 错误且无法关联动作时 actionId/actionType/runId 可为 null。
同连接缓存最近 128 次已处理动作的原始参数与回执；相同 actionId/相同参数重回原回执，
不同参数返回 ACTION_ID_REUSED；已淘汰的旧 ID 返回 ACTION_ID_OLD。STALE_RUN 与速率拒绝不执行动作。
每航班 ID 检查先于缓存，旧 restart 重发不会重开新航班。重连不自动重放动作。
错误码全集在 contract JSON，UI 应按 code 映射提示，不把 message 当逻辑条件。

## 权威状态与表现

state 顶层：type/protocol/epoch/runId/tick/revision/hostId/capabilities/phase/route/
players/items/flight/microwave/passengers/events/transfers。
字段和类型请直接读取完整阶段样例，不以本地 World 的完整经济快照为协议。

- epoch 是实时世界 ID；tick 是 20Hz 模拟步序号；revision 为单调修改序号。
- restart 只换 runId，保留 epoch、tick、连接内输入序号和登录；各客户端清 pending/插值并重新接受玩家位置。
- players 保留 V1 字段，增加 y:0、zone:cabin、piloting；唯一真相为 flight.pilotId，服务端派生各玩家 piloting。
- capabilities.driving=true，meals=false，crewModels=false；actions 白名单给出当前可用动作。
- route/layout 由服务器选择；机舱局部米坐标与飞机海拔分离，玩家 y 不加 altitudeM。
- flight 含 speedKmh、altitudeM、verticalSpeedMps、pitchDeg、rollDeg、throttle、braking、doorOpen、
  autopilot、gearDown、flapsDown:true、hull、bellyLanding、pilotId、paused、pauseReason、warning、
  distanceRemainingKm、thresholdDistanceM、lateralOffsetM、headingOffsetKm、totalDistanceKm、
  runwayLengthM、runwayPosM、brakeZoneStartM、brakeZoneEndM、elapsedSec、goArounds、report。
- thresholdDistanceM 是到到达跑道入口的**有符号米数**，入口前正、过入口负；lateralOffsetM 为横向米。
  headingOffsetKm 仅是后者除以 1000 的旧表现兼容字段；不能把 1.75km 当着陆容差。
- elapsedSec 是从滑跑开始的有效模拟用时，暂停不增长。tick 不是此计时器。
- 当前 servedCount/targetServeCount=0，serviceEnabled=false，passengers/events 为空，microwave idle/timer=0。
  UI 隐藏餐食任务，不显示“0/2 失败”或假完成。热餐开放后保持字段结构，显式更新 capability。
- 不在客户端积分飞机或补算评分。渲染适配可以填纯表现默认值，不能填假的权威成功结果。

## 飞行、暂停与结算规则

固定晴天 12km、跑道 920m、绿区 110–773m；巡航距离推进系数 1.45。
`route.runwayWidthM=50`，跑道视觉宽度与横向偏移必须按同一比例换算；
旧 SkyAndRunway 的 `headingOffsetKm*9/12` 与仪表 2.2km 偏航阈值不适用于 V2。
AP 从 180m 起可启用，稳定目标为 **600m**，本轮按可完成的约 146 秒驾驶轨迹调参；
这是刻意修订草案的 1200m/本地 1500m，不复制旧 9km 提前断开规则。
距入口 6km 提醒返回驾驶舱，4km 转进近；无驾驶员时在 4km 暂停等待接管，AP 不先放任失控。

- 驾驶员断线：保留驾驶席 10 秒，冻结飞行，pauseReason=pilot_disconnected；重连清旧轴。
- 宽限期到期移除/放下物品并释放驾驶席；有人在舱但无人接手：awaiting_pilot。
- 驾驶员仍连着但输入超过 1 秒未更新：pilot_unresponsive；全员离线：empty_cabin。
- 暂停仅冻结飞机推进，其他连着的乘员仍可走去接管；授权监测与房间有效期继续按现实时间运行。

起飞需关门，地面抬轮需 ≥58m/s；爬升到 180m 为 cruise。起飞滑跑超 920m 未抬轮为 overrun。
接地仅在跑道纵向 0..920m 内、横向±25m、下降速度不超过 8m/s、坡度不超过12°时进入 rollout；
跑道前触地为 water，其它严重偏离/硬接地为 crash。机腹着地扣 32 耐久，高速机腹着地失败。
滑跑刹车由 pilotBrake 或负油门触发，≤3.5km/h 结算；超过跑道仍>22km/h 为 overrun。
越过跑道末端仍在空中最多复飞一次，下一次 missed_approach；有效飞行时间≥360 秒 timeout。

outcome 枚举：runway/crash/water/overrun/missed_approach/timeout。
阶段一评分只有 A/B/F：安全停在绿区为 A，非绿区或机腹停稳为 B，其余 F；餐食未开放所以不发 S。
report 包含 outcome/grade/bellyLanding/hull/elapsedSec/touchdownSpeedKmh/runwayPosM/
servedCount/targetServeCount/serviceEnabled/goArounds，生成后冻结。
debrief 期间走路、物品和驾驶动作拒绝；清空控制轴，驾驶席释放，仅房主重开。

## Gemini 接线要点

先按样例适配 HUD：驾驶阶段、暂停/接管、6km 提醒、起落架、刹车、完整失败结算、isHost 重开。
按 `lateralOffsetM/runwayWidthM` 将横向误差映射到实际绘制的跑道宽度，
进近越过入口使用有符号 `thresholdDistanceM`，不要仅以被截为 0 的剩余 km 定位跑道。
当 serviceEnabled=false 隐藏热餐；不要默认给 A；暂只开放 GEAR/AUTO，不开放 PA/FLAPS/Boost。
InputController 显式区分三种模式；main.js、SocketTransport、共享配置和构建由 GPT 接线。
GLB/音频、动态 HUD/准星分别交付，先不混入本轮驾驶协议验证。
