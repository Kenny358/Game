import math

from django.test import SimpleTestCase
from cabin.engine import GRACE, STEP, World, moved, walkable
from cabin.layout import RADIUS, SPEED, WIDTH


class WorldTests(SimpleTestCase):
    def setUp(self):
        self.world = World()
        self.player = self.world.attach(1, "captain", now=0)

    def packet(self, seq=1, **values):
        return dict(type="input", seq=seq, forward=0, strafe=0, yaw=0, pitch=0, **values)

    def hold(self, key="meal", player=None):
        player = player or self.player
        player.held = key
        self.world.items[key]["owner"] = player.id

    def test_six_separate_collision_free_spawns_and_seventh_rejected(self):
        for user_id in range(2, 7):
            self.world.attach(user_id, f"player{user_id}", now=0)
        positions = [(p.x, p.z) for p in self.world.players.values()]
        self.assertEqual(len(set(positions)), 6)
        for i, (x, z) in enumerate(positions):
            for x2, z2 in positions[i + 1:]:
                self.assertGreaterEqual(math.hypot(x2 - x, z2 - z), RADIUS * 2)
        with self.assertRaises(ValueError):
            self.world.attach(7, "extra", now=0)

    def test_input_cannot_teleport_and_spam_does_not_advance_time(self):
        start = (self.player.x, self.player.z)
        for seq in range(1, 101):
            self.assertTrue(self.world.input(1, dict(self.packet(seq), forward=1), now=0))
        self.assertEqual((self.player.x, self.player.z), start)
        self.world.step(now=0.05)
        self.assertAlmostEqual(start[1] - self.player.z, SPEED * STEP)
        self.assertFalse(self.world.input(1, dict(self.packet(101), x=1000), now=0.1))

    def test_invalid_nonfinite_boolean_and_old_sequence_rejected(self):
        for value in (float("nan"), float("inf"), -float("inf"), True, "1", None, 2):
            self.assertFalse(self.world.input(1, dict(self.packet(), forward=value), now=0))
        self.assertFalse(self.world.input(1, dict(self.packet(), seq=True), now=0))
        self.assertFalse(self.world.input(1, self.packet(300), now=0))
        self.assertTrue(self.world.input(1, self.packet(), now=0))
        self.assertFalse(self.world.input(1, self.packet(), now=0))

    def test_missing_input_stops_movement_after_quarter_second(self):
        self.world.input(1, dict(self.packet(), forward=1), now=0)
        self.world.step(now=0.05)
        position = (self.player.x, self.player.z)
        self.world.step(now=0.3)
        self.assertEqual(position, (self.player.x, self.player.z))

    def test_diagonal_speed_is_normalized(self):
        x, z = moved(0, 5.9, 0, 1, 1, STEP)
        self.assertAlmostEqual(math.hypot(x, z - 5.9), SPEED * STEP)

    def test_cannot_walk_through_seats_bulkhead_or_walls(self):
        self.assertFalse(walkable(0.91, 2.0))
        self.assertFalse(walkable(0, -6.65))
        self.assertFalse(walkable(WIDTH / 2, 5.9))
        self.player.x, self.player.z = 0.91, 3.0
        for seq in range(1, 70):
            now = seq * STEP
            self.world.input(1, dict(self.packet(seq), forward=1), now=now)
            self.world.step(now=now)
        self.assertGreater(self.player.z, 2.6)

    def test_players_cannot_walk_through_each_other(self):
        other = self.world.attach(2, "friend", now=0)
        self.player.x, self.player.z = 0, 5.9
        other.x, other.z = 0, 5.0
        for seq in range(1, 40):
            self.world.input(1, dict(self.packet(seq), forward=1), now=seq * STEP)
            self.world.step(now=seq * STEP)
        self.assertGreaterEqual(self.player.z - other.z, RADIUS * 2)

    def test_only_one_player_can_grab_same_item(self):
        other = self.world.attach(2, "friend", now=0)
        for p in (self.player, other):
            p.x, p.z, p.yaw = 0, 5.25, -math.pi / 2
        self.assertTrue(self.world.action(1, {"type": "grab", "item": "meal"})[0])
        self.assertFalse(self.world.action(2, {"type": "grab", "item": "meal"})[0])
        self.assertEqual(self.world.items["meal"]["owner"], 1)
        self.assertIsNone(other.held)

    def test_grab_requires_range_facing_empty_hands_and_known_item(self):
        self.player.x, self.player.z = 0, 5.25
        self.assertFalse(self.world.action(1, {"type": "grab", "item": "unknown"})[0])
        self.player.yaw = math.pi / 2
        self.assertFalse(self.world.action(1, {"type": "grab", "item": "meal"})[0])
        self.player.x = -1
        self.player.yaw = -math.pi / 2
        self.assertFalse(self.world.action(1, {"type": "grab", "item": "meal"})[0])
        self.player.x = 0
        self.hold("cup")
        self.assertFalse(self.world.action(1, {"type": "grab", "item": "meal"})[0])

    def test_give_transfers_both_hands_and_owner_atomically(self):
        other = self.world.attach(2, "friend", now=0)
        self.player.x, self.player.z, self.player.yaw = 0, 5.9, -math.pi / 2
        other.x, other.z = 0.8, 5.9
        self.hold()
        self.assertTrue(self.world.action(1, {"type": "give", "target": 2})[0])
        self.assertIsNone(self.player.held)
        self.assertEqual(other.held, "meal")
        self.assertEqual(self.world.items["meal"]["owner"], 2)
        self.assertEqual(self.world.transfers, 1)
        self.assertFalse(self.world.action(1, {"type": "give", "target": 2})[0])

    def test_give_rejects_self_occupied_offline_far_and_behind_target(self):
        other = self.world.attach(2, "friend", now=0)
        self.player.x, self.player.z, self.player.yaw = 0, 5.9, -math.pi / 2
        other.x, other.z = 0.8, 5.9
        self.hold()
        self.assertFalse(self.world.action(1, {"type": "give", "target": 1})[0])
        self.hold("cup", other)
        self.assertFalse(self.world.action(1, {"type": "give", "target": 2})[0])
        self.world.drop(other)
        other.connected = False
        self.assertFalse(self.world.action(1, {"type": "give", "target": 2})[0])
        other.connected, other.z = True, 1
        self.assertFalse(self.world.action(1, {"type": "give", "target": 2})[0])
        other.z, self.player.yaw = 5.9, math.pi / 2
        self.assertFalse(self.world.action(1, {"type": "give", "target": 2})[0])

    def test_drop_falls_back_to_safe_floor_not_inside_counter(self):
        self.player.x, self.player.z, self.player.yaw = 0.45, 4.7, -math.pi / 2
        self.hold()
        self.assertTrue(self.world.action(1, {"type": "drop"})[0])
        item = self.world.items["meal"]
        self.assertIsNone(item["owner"])
        self.assertTrue(walkable(item["x"], item["z"]))
        self.assertEqual(item["y"], 0.08)

    def test_reconnect_preserves_hand_and_position_but_one_account_one_player(self):
        self.hold()
        original = (self.player.x, self.player.z)
        self.world.detach(1, now=1)
        self.world.step(now=5)
        reconnected = self.world.attach(1, "captain", now=6)
        self.assertEqual((reconnected.x, reconnected.z), original)
        self.assertEqual(reconnected.held, "meal")
        self.assertEqual(len(self.world.players), 1)

    def test_long_disconnect_releases_item_and_slot(self):
        self.hold()
        self.world.detach(1, now=1)
        self.world.step(now=1 + GRACE)
        self.assertNotIn(1, self.world.players)
        self.assertIsNone(self.world.items["meal"]["owner"])

    def test_authorization_revocation_removes_player_immediately(self):
        self.hold()
        self.world.detach(1, immediate=True)
        self.assertNotIn(1, self.world.players)
        self.assertIsNone(self.world.items["meal"]["owner"])

    def test_snapshot_does_not_mutate_after_ownership_changes(self):
        snapshot = self.world.snapshot()
        self.hold()
        self.assertIsNone(next(i for i in snapshot["items"] if i["id"] == "meal")["owner"])
