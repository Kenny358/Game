# 配餐实验房：flight-coop-v1.0

本协议先于实现冻结。房型 `flight_coop`，WebSocket 协议号 **3**，表现模式复用 `cloud-flight`；必须匹配 `capabilities.revision="flight-coop-v1.0"`。独立开关 `HUB_COOP_ENABLED` 默认关闭。现有 `flight` / 协议1、`flight_mvp` / 协议2和 `flight-v2.0` 原样保留。

机器契约见 `flight-coop.contract.json`。所有登录、CSRF、房间成员、票据、同源校验、速率限制和主机权限沿用现有边界。协议号不匹配不能登机。最多6人，首版配餐工作量面向2–3人。

## 输入与动作

输入沿用 V2 的精确字段：`type,runId,seq,yaw,pitch,forward,strafe,pilotThrottle,pilotPitch,pilotRoll,pilotBrake`。序号、有限数值、驾驶席和旧轮限制不变。

动作均包含 `type,runId,actionId`，字段必须精确匹配：

| 动作 | 额外字段 | 条件 |
| --- | --- | --- |
| grab | item:string | 空手、物品 location=world、无人持有、可达且视线未被阻挡 |
| drop | 无 | 持物，保留冷热状态，落点沿用现有安全规则 |
| give | target:正整数 | 面向1.7m内空手在线队友、视线无遮挡，双方均未驾驶 |
| microwave | 无 | 面向既有微波炉锚点、1.95m内且无遮挡；空炉+持冷餐开始加热，ready+空手取出 |
| serve_passenger | targetId:string | 持热餐、指定乘客未服务、1.85m内且无遮挡 |
| enter_cockpit / leave_cockpit / toggle_door / toggle_autopilot / toggle_gear / restart_flight | 无 | 沿用原 V2 驾驶规则与房主重开限制 |

`microwave` 的加热和 `serve_passenger` 仅在巡航服务窗口开放且未暂停时允许。取出已完成热餐可在任何未暂停、未结算阶段进行。拿取、放下、递交保留原驾驶房的非驾驶员操作范围。

## 有限物品与订单

两个稳定餐盒 ID：`meal_1`、`meal_2`，替换训练库存中的餐盒和空纸杯；其余训练道具不增加。总共6件物品，不设无限餐源。每个物品额外有 `location=world|held|microwave|served` 和严格布尔 `heated`。冷餐 kind=`meal`，热餐 kind=`hot_meal`；`owner` 仍为玩家 ID 或 null。炉内和已送达物品禁止直接 grab。

初始冷餐在左右后舱台面 `(±1.26,0.99,5.25)`。微波炉沿用 V2 锚点 `(1.28,1.22,5.32)`，不新增可行走碰撞。

乘客固定 `pax_1`（座位3C，x=.91,z=.1）和 `pax_2`（座位2B，x=-.91,z=-1.8）；交互目标 y=1.18，reach=1.85。`served=false` 时 `need={kind:"hot_meal",label:"热航空餐"}`，已送达时 served=true、need=null。任意一份热餐可完成任意一位乘客的一单，每份餐最多完成一单。

## 时间、阶段与一致性

微波炉状态为 `idle|cooking|ready`。`itemId` 指向炉内餐盒或null；`timer` 为服务器累计的有效加热秒数，范围[0,10]，`durationSec=10`，`remainingSec` 仅 cooking 时为10-timer，否则0。客户端不得以本地时钟判定就绪。

`service={window,ordersTotal:2,completed}`。window 为 preflight（登机/起飞）、open（巡航且未暂停）、paused（巡航暂停）、closed（已进入过进近或已结算）。进入过第一次进近后锁闭服务窗口，复飞不重新打开；关闭/暂停后不继续加热。没有烤焦、订单超时惩罚或经济系统。

物品所有权、炉占用和订单变更都由单实例权威世界串行提交。同一 actionId 的同一请求返回缓存回执；相同 ID 换内容报 ACTION_ID_REUSED，过期报 ACTION_ID_OLD，旧 run 报 STALE_RUN。重复交付报 ALREADY_SERVED，不消费第二份餐或重复计数。

短暂断线沿用10秒宽限期和持物保留；超时移除后安全放下物品。炉内加热属于世界，不属于启动者；重连不重置进度。房间授权撤销沿用原有世界失效行为。

房主仅在 debrief 重开：新 runId、两份冷餐、两位未服务乘客、空炉、窗口锁清零。客户端新轮清理挂起动作和旧状态。飞行评级仍由原 V2 驾驶判定产生；快照及结算附加真实 servedCount / targetServeCount=2 / serviceEnabled=true，服务数量不掩盖失败结局。

## 必须验证

并发抢同物、重复交付、冷餐/错误目标、炉忙/空炉、远程/穿墙请求、暂停、持物断线/恢复及超时释放、加热中重开、旧轮请求、非房主重开、服务关闭及复飞不重开。V1与原V2、单人入口须全部回归；正式部署只能使用原免费资源。
