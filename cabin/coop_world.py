"""Protocol 3 authority; original V1 and FlightWorld rules remain unchanged."""
from .flight_world import FlightWorld
from .engine import ITEMS, STEP
from .flight_layout import STATIONS, visible_station
from .protocol import ACTION_FIELDS, DRIVING_ACTIONS

COOP_REVISION = "flight-coop-v1.0"
HEAT_SECONDS = 10.0
PASSENGERS = (
    {"id": "pax_1", "name": "林旅客", "seatLabel": "3C", "x": .91, "y": 1.18, "z": .1, "reach": 1.85},
    {"id": "pax_2", "name": "陈旅客", "seatLabel": "2B", "x": -.91, "y": 1.18, "z": -1.8, "reach": 1.85},
)


def coop_capabilities():
    return {"driving": True, "meals": True, "crewModels": False, "revision": COOP_REVISION,
            "actions": [*DRIVING_ACTIONS, "microwave", "serve_passenger"]}


class CoopWorld(FlightWorld):
    def __init__(self, host_id):
        super().__init__(host_id)
        self._reset_service()

    def _reset_service(self):
        self.items = {it["id"]: dict(it, owner=None, location="world", heated=False)
                      for it in ITEMS if it["id"] not in {"meal", "cup"}}
        for index, x in enumerate((1.26, -1.26), 1):
            key = f"meal_{index}"
            self.items[key] = {"id": key, "kind": "meal", "name": f"冷餐盒 {index}", "category": "service",
                               "x": x, "y": .99, "z": 5.25, "owner": None, "location": "world",
                               "heated": False, "color": "#93c5fd"}
        self.passengers = {p["id"]: dict(p, served=False) for p in PASSENGERS}
        self.microwave = {"state": "idle", "timer": 0.0, "remainingSec": 0.0,
                          "durationSec": HEAT_SECONDS, "itemId": None}
        self.service_closed = False

    def _reset_flight(self):
        super()._reset_flight()
        self._reset_service()

    def drop(self, player):
        key = player.held
        ok = super().drop(player)
        if ok:
            self.items[key]["location"] = "world"
        return ok

    def service_window(self):
        if self.service_closed or self.flight.phase in {"approach", "rollout", "debrief"}:
            return "closed"
        if self.flight.phase != "cruise":
            return "preflight"
        return "paused" if self.flight.paused else "open"

    def _service_error(self):
        window = self.service_window()
        if window == "closed":
            return "SERVICE_CLOSED", "已进入进近，配餐窗口结束；请准备降落。"
        if self.flight.paused:
            return "SERVICE_PAUSED", "航班暂停，加热和送餐也暂停。"
        if window != "open":
            return "SERVICE_NOT_OPEN", "巡航后才开放加热和送餐，可先准备冷餐盒。"
        return None

    def action(self, user_id, packet):
        finish = lambda ok, code="OK", message="操作完成。": self.result(packet, ok, code, message)
        kind = packet.get("type")
        if (not isinstance(kind, str) or kind not in ACTION_FIELDS
                or set(packet) != {"type", "runId", "actionId"} | ACTION_FIELDS[kind]
                or type(packet.get("actionId")) is not int or not 1 <= packet["actionId"] < 2**31):
            return finish(False, "BAD_PACKET", "动作格式或序号无效。")
        if packet.get("runId") != self.run_id:
            return finish(False, "STALE_RUN", "航班已更新，请等待同步。")
        player = self.players.get(user_id)
        if not player or not player.connected:
            return finish(False, "TARGET_UNAVAILABLE", "连接已结束。")
        if kind not in {"microwave", "serve_passenger"}:
            if kind in {"grab", "give"} and self.flight.phase != "debrief":
                if kind == "grab":
                    key = packet.get("item")
                    it = self.items.get(key) if isinstance(key, str) else None
                    if not it or it["location"] != "world" or it["owner"] is not None:
                        return finish(False, "ITEM_TAKEN", "物品已被拿走、放进炉内或送达。")
                    target = {**it, "y": it["y"] + .08}
                else:
                    target_id = packet.get("target")
                    peer = self.players.get(target_id) if type(target_id) is int else None
                    target = {"x": peer.x, "y": 1.3, "z": peer.z} if peer else None
                if target and not visible_station(player, target, self.colliders):
                    return finish(False, "BLOCKED", "目标被遮挡，请换到过道或靠近目标。")
            result = super().action(user_id, packet)
            if result["ok"] and kind in {"grab", "give"}:
                for it in self.items.values():
                    if it["owner"] is not None:
                        it["location"] = "held"
            return result
        if self.flight.phase == "debrief" or self.pilot_id == user_id:
            return finish(False, "WRONG_PHASE", "驾驶或结算时无法配餐。")
        if kind == "microwave":
            error = self._station_error(player, "microwave")
            if error:
                return finish(False, *error)
            mw = self.microwave
            if self.flight.paused:
                return finish(False, "SERVICE_PAUSED", "航班暂停，加热和取餐也暂停。")
            if mw["state"] == "cooking":
                return finish(False, "MICROWAVE_BUSY", "炉内已有餐盒，等待服务器确认加热完成。")
            if mw["state"] == "ready":
                if player.held:
                    return finish(False, "HANDS_FULL", "先空出双手，再取出热餐。")
                it = self.items[mw["itemId"]]
                it.update(owner=user_id, location="held")
                player.held = it["id"]
                self.microwave = {"state": "idle", "timer": 0.0, "remainingSec": 0.0,
                                  "durationSec": HEAT_SECONDS, "itemId": None}
                self.revision += 1
                return finish(True, message="已取出热餐，可递给队友或送给指定乘客。")
            error = self._service_error()
            if error:
                return finish(False, *error)
            if not player.held:
                return finish(False, "MICROWAVE_EMPTY", "先拿起冷餐盒，再对准微波炉按 E。")
            it = self.items[player.held]
            if it["id"] not in {"meal_1", "meal_2"} or it["heated"]:
                return finish(False, "WRONG_ITEM", "这里只能加热尚未加热的航空餐盒。")
            it.update(owner=None, location="microwave", x=STATIONS["microwave"]["x"],
                      y=STATIONS["microwave"]["y"], z=STATIONS["microwave"]["z"])
            player.held = None
            mw.update(state="cooking", itemId=it["id"], timer=0.0, remainingSec=HEAT_SECONDS)
            self.revision += 1
            return finish(True, message="冷餐已入炉，服务器开始计时加热。")
        error = self._service_error()
        if error:
            return finish(False, *error)
        target_id = packet.get("targetId")
        target = self.passengers.get(target_id) if isinstance(target_id, str) else None
        if not target:
            return finish(False, "TARGET_UNAVAILABLE", "没有这个配餐座位。")
        if target["served"]:
            return finish(False, "ALREADY_SERVED", "这位乘客已收到热餐，不会重复计数。")
        if not self.facing(player, target["x"], target["z"], target["reach"]):
            return finish(False, "OUT_OF_REACH", "靠近并面向指定乘客，再交付热餐。")
        if not visible_station(player, target, self.colliders):
            return finish(False, "BLOCKED", "乘客被遮挡，请从过道服务。")
        it = self.items.get(player.held)
        if not it or it["id"] not in {"meal_1", "meal_2"}:
            return finish(False, "WRONG_ITEM", "请手持航空热餐。")
        if not it["heated"]:
            return finish(False, "NOT_HOT", "这是冷餐，先放入微波炉加热。")
        it.update(owner=None, location="served", x=target["x"], y=.7, z=target["z"])
        player.held = None
        target["served"] = True
        self.revision += 1
        return finish(True, message=f"已将热餐送达 {target['seatLabel']}，服务器已确认完成。")

    def step(self, now=None):
        previous = self.flight.phase
        super().step(now)
        if previous in {"approach", "rollout", "debrief"} or self.flight.phase in {"approach", "rollout", "debrief"}:
            self.service_closed = True
        mw = self.microwave
        if mw["state"] == "cooking" and self.service_window() == "open":
            mw["timer"] = min(HEAT_SECONDS, mw["timer"] + STEP)
            mw["remainingSec"] = max(0.0, HEAT_SECONDS - mw["timer"])
            if mw["remainingSec"] < 1e-8:
                mw.update(state="ready", timer=HEAT_SECONDS, remainingSec=0.0)
                it = self.items[mw["itemId"]]
                it.update(heated=True, kind="hot_meal", name=it["name"].replace("冷", "热"), color="#fbbf24")
            self.revision += 1

    def snapshot(self):
        state = super().snapshot()
        served = sum(p["served"] for p in self.passengers.values())
        state.update(protocol=3, capabilities=coop_capabilities(), microwave=dict(self.microwave),
                     service={"window": self.service_window(), "ordersTotal": 2, "completed": served},
                     passengers=[{**p, "need": None if p["served"] else {"kind": "hot_meal", "label": "热航空餐"}}
                                 for p in self.passengers.values()])
        counters = {"servedCount": served, "targetServeCount": 2, "serviceEnabled": True}
        state["flight"].update(counters)
        if state["flight"]["report"]:
            state["flight"]["report"].update(counters)
        return state
