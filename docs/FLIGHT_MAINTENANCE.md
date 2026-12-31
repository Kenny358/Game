# Protocol 4 · flight-maintenance-v1.0

先冻结本契约，再实现。房型 `flight_maintenance`，模式 `cloud-flight`，独立开关 `HUB_FLIGHT_V4_ENABLED` 默认0。V1训练、V2驾驶、V3配餐及其冻结状态样例保留。本实验不是 Gemini 完整版候选 `flight_full / flight-full-v1.0`；未发布过的完整候选需按后续新契约重新对齐。

固定5米机舱、一条12km晴空平地航线，复用现有驾驶物理和评分。输入精确沿用V2的11字段，不接受jump、Boost或其它额外字段。动作见机器契约 `flight-maintenance.contract.json`：原驾驶/拿放递交动作加 `repair_hazard`；维修额外字段仅 `hazardId`。每条动作必须包含当前runId及1..2^31-1的整数actionId。沿用已有6次/秒动作限制、幂等缓存、票据、成员和同源访问校验。

库存固定六件：coffee、water、meal、parcel、pillow、wrench。wrench替换纸杯；物品location为world或held，owner为玩家ID或null。没有热餐服务、货币或商店。拿取1.85m、递交1.7m；均需面向目标并无遮挡，驾驶员不能持物操作。

一次巡航有效累计10秒后触发 `leak_1 / cabin_leak`。目标固定(.55,.60,2.75)，工具wrench，维修水平距离2m，面向阈值.25，使用现有视线遮挡规则。故障激活后每有效秒损失.2船体耐久；暂停或结算时不推进触发计时及损伤。触发后不再重复生成，即使复飞。

快照 `maintenance={state,planned:1,spawned,repaired,cruiseSec,triggerSec:10}`。state为waiting、active、repaired、ended；cruiseSec范围[0,10]，spawned/repaired为0或1且repaired<=spawned。hazards最多一项；激活且未修复时为契约指定的leak_1，修复后清空；提前失败未触发时spawned=0。结算未修复时state=ended，修复完成则保持repaired。flight额外含maintenanceEnabled=true、hazardsFixed/repaired、hazardsTotal/spawned、plannedHazards=1；report附同名实际计数，不掩盖驾驶失败。

巡航/进近且未暂停时，空闲机组手持自有扳手，对准故障按E，一次服务器事务完成维修，扳手保留。重复维修返回ALREADY_REPAIRED，错误目标HAZARD_NOT_FOUND，错误工具WRONG_TOOL。未进入维修阶段MAINTENANCE_NOT_OPEN，暂停MAINTENANCE_PAUSED。距离、遮挡、满手、驾驶席和旧轮错误沿用既有回执。所有文字/灯光只消费服务器状态，客户端不生成故障或扣血。

断线宽限期十秒保留持物；超时安全落下仍可取回。修复不是某个客户端的个人状态。房主仅结算后可重开，新runId重置六件物品、故障、计时与计数；旧轮输入/动作失效。房间模拟仍为单实例内存状态，服务重启后本局不持久恢复。

必须验证：完整HTTP/票据/WS握手，精确字段与版本不匹配，旧房型无新增输入或能力，R/B/投掷门控，工具并发/递交/断线/超时，远程和穿墙维修，错误工具/重复请求，暂停/复飞/失败/重开，实际走动取工具维修及同场落地。未通过前不启用生产开关。
