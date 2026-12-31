"""P5 combines the proven maintenance flight with finite authority-owned meals."""
import json
from pathlib import Path

from .engine import STEP
from .flight_layout import visible_station
from .maintenance_world import MaintenanceWorld
from .maintenance_layout import MAINT_STATIONS, public_maintenance_layout
from .shift_protocol import ACTION_FIELDS, capabilities

CONTRACT = json.loads((Path(__file__).parent.parent / 'docs/flight-shift.contract.json').read_text())
HEAT_SECONDS = CONTRACT['heatSeconds']
MEALS = {'meal_1', 'meal_2'}


def public_shift_layout():
    layout = public_maintenance_layout()
    layout['spawns'] = layout['spawns'][:3]
    return layout


class ShiftWorld(MaintenanceWorld):
    action_fields = ACTION_FIELDS

    def _reset_maintenance(self):
        super()._reset_maintenance()
        self.items = {i['id']: dict(i, owner=None, location='world', heated=False)
                      for i in CONTRACT['initialItems']}
        self.passengers = {p['id']: dict(p, served=False) for p in CONTRACT['passengers']}
        self.microwave = {'state': 'idle', 'timer': 0., 'remainingSec': 0.,
                          'durationSec': HEAT_SECONDS, 'itemId': None}
        self.service_closed = False

    def attach(self, user_id, name, now=None):
        if user_id not in self.players and len(self.players) >= 3:
            raise ValueError('合作短航班最多3人。')
        return super().attach(user_id, name, now)

    def service_window(self):
        if self.service_closed or self.flight.phase in {'approach', 'rollout', 'debrief'}:
            return 'closed'
        if self.flight.phase != 'cruise':
            return 'preflight'
        return 'paused' if self.flight.paused else 'open'

    def _service_error(self):
        window = self.service_window()
        if window == 'closed':
            return 'SERVICE_CLOSED', '首次进近后配餐关闭，请准备安全落地。'
        if self.flight.paused:
            return 'SERVICE_PAUSED', '航班暂停，配餐也暂停。'
        if window != 'open':
            return 'SERVICE_NOT_OPEN', '巡航后开放加热和送餐，可先拿冷餐。'

    def action(self, user_id, packet):
        finish = lambda ok, code='OK', message='操作完成。': self.result(packet, ok, code, message)
        kind = packet.get('type')
        if (not isinstance(kind, str) or kind not in ACTION_FIELDS
                or set(packet) != {'type', 'runId', 'actionId'} | ACTION_FIELDS[kind]
                or type(packet.get('actionId')) is not int or not 1 <= packet['actionId'] < 2**31):
            return finish(False, 'BAD_PACKET', '动作格式或序号无效。')
        if packet.get('runId') != self.run_id:
            return finish(False, 'STALE_RUN', '航班已更新，请等待同步。')
        player = self.players.get(user_id)
        if not player or not player.connected:
            return finish(False, 'TARGET_UNAVAILABLE', '连接已结束。')
        if kind not in {'microwave', 'serve_passenger'}:
            if kind == 'grab':
                item = self.items.get(packet.get('item')) if isinstance(packet.get('item'), str) else None
                if not item or item['location'] != 'world' or item['owner'] is not None:
                    return finish(False, 'ITEM_TAKEN', '物品已被拿走、放入炉内或送达。')
            return super().action(user_id, packet)
        if self.flight.phase == 'debrief' or self.pilot_id == user_id:
            return finish(False, 'WRONG_PHASE', '驾驶或结算时无法配餐。')
        if kind == 'microwave':
            error = self._station_error(player, 'microwave')
            if error:
                return finish(False, *error)
            mw = self.microwave
            if self.flight.paused:
                return finish(False, 'SERVICE_PAUSED', '航班暂停，恢复后再操作炉。')
            if mw['state'] == 'cooking':
                return finish(False, 'MICROWAVE_BUSY', '炉内已有餐盒，等待服务器加热完成。')
            if mw['state'] == 'ready':
                if player.held:
                    return finish(False, 'HANDS_FULL', '先空出双手，再取热餐。')
                item = self.items[mw['itemId']]
                item.update(owner=user_id, location='held')
                player.held = item['id']
                self.microwave = {'state': 'idle', 'timer': 0., 'remainingSec': 0.,
                                  'durationSec': HEAT_SECONDS, 'itemId': None}
                self.revision += 1
                return finish(True, message='已取出热餐，可递给队友或送给3C/2B等待的乘客。')
            error = self._service_error()
            if error:
                return finish(False, *error)
            if not player.held:
                return finish(False, 'MICROWAVE_EMPTY', '先拿起冷餐盒。')
            item = self.items[player.held]
            if item['id'] not in MEALS or item['heated']:
                return finish(False, 'WRONG_ITEM', '这里只能加热未加热的航空餐。')
            point = MAINT_STATIONS['microwave']
            item.update(owner=None, location='microwave', x=point['x'], y=point['y'], z=point['z'])
            player.held = None
            mw.update(state='cooking', itemId=item['id'], timer=0., remainingSec=HEAT_SECONDS)
            self.revision += 1
            return finish(True, message='冷餐已入炉，服务器加热10秒；可趁等待处理漏水。')
        error = self._service_error()
        if error:
            return finish(False, *error)
        target = self.passengers.get(packet.get('targetId')) if isinstance(packet.get('targetId'), str) else None
        if not target:
            return finish(False, 'TARGET_UNAVAILABLE', '没有这个配餐座位。')
        if target['served']:
            return finish(False, 'ALREADY_SERVED', '乘客已收到热餐，不重复计数。')
        if not self.facing(player, target['x'], target['z'], target['reach']):
            return finish(False, 'OUT_OF_REACH', '靠近并面向乘客，再送餐。')
        if not visible_station(player, target, self.colliders):
            return finish(False, 'BLOCKED', '目标被遮挡，请从过道服务。')
        item = self.items.get(player.held)
        if not item or item['id'] not in MEALS:
            return finish(False, 'WRONG_ITEM', '请手持航空热餐。')
        if not item['heated']:
            return finish(False, 'NOT_HOT', '这是冷餐，请先加热。')
        item.update(owner=None, location='served', x=target['x'], y=.7, z=target['z'])
        player.held = None
        target['served'] = True
        self.revision += 1
        return finish(True, message=f"热餐已送达 {target['seatLabel']}。")

    def step(self, now=None):
        previous = self.flight.phase
        super().step(now)
        if previous in {'approach', 'rollout', 'debrief'} or self.flight.phase in {'approach', 'rollout', 'debrief'}:
            self.service_closed = True
        mw = self.microwave
        if mw['state'] == 'cooking' and self.service_window() == 'open':
            mw['timer'] = min(HEAT_SECONDS, mw['timer'] + STEP)
            mw['remainingSec'] = max(0., HEAT_SECONDS - mw['timer'])
            if mw['remainingSec'] < 1e-8:
                mw.update(state='ready', timer=HEAT_SECONDS, remainingSec=0.)
                item = self.items[mw['itemId']]
                item.update(heated=True, kind='hot_meal', name=item['name'].replace('冷', '热'), color='#fbbf24')
            self.revision += 1

    def snapshot(self):
        state = super().snapshot()
        served = sum(p['served'] for p in self.passengers.values())
        report = state['flight']['report']
        landed = bool(report and report['outcome'] == 'runway')
        mission_state = ('complete' if landed and self.repaired == 1 and served == 2 else 'incomplete' if landed else 'failed') if self.flight.phase == 'debrief' else 'preflight' if self.flight.phase in {'boarding', 'takeoff'} else 'active'
        state.update(protocol=5, capabilities=capabilities(), microwave=dict(self.microwave),
                     service={'window': self.service_window(), 'ordersTotal': 2, 'completed': served},
                     passengers=[{**p, 'need': None if p['served'] else {'kind': 'hot_meal', 'label': '热航空餐'}} for p in self.passengers.values()],
                     mission={'state': mission_state, 'landed': landed, 'repaired': self.repaired,
                              'served': served, 'targetRepairs': 1, 'targetMeals': 2})
        counters = {'servedCount': served, 'targetServeCount': 2, 'serviceEnabled': True, 'missionEnabled': True}
        state['flight'].update(counters)
        if report:
            report.update(counters, missionState=mission_state, missionComplete=mission_state == 'complete')
        return state
