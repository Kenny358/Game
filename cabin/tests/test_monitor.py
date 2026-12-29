import asyncio
import time
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from django.db import DatabaseError
from django.test import SimpleTestCase

from cabin.engine import World
from cabin.realtime import CabinConsumer


class MonitorFailureTests(SimpleTestCase):
    def test_authorization_storage_failure_closes_socket_and_releases_item(self):
        world = World()
        player = world.attach(1, "pilot")
        player.held = "meal"
        world.items["meal"]["owner"] = player.id
        consumer = CabinConsumer()
        consumer.user = SimpleNamespace(pk=1)
        consumer.session_key = "test-session"
        consumer.room_id = "test-room"
        consumer.last_message = time.monotonic()
        consumer.runtime = SimpleNamespace(world=world, peers={1: consumer})
        consumer.close = AsyncMock()
        with patch("cabin.realtime.asyncio.sleep", new=AsyncMock()), patch(
            "cabin.realtime.validate_access", new=AsyncMock(side_effect=DatabaseError("storage unavailable"))
        ), self.assertLogs("cabin.realtime", level="WARNING"):
            asyncio.run(consumer.access_monitor())
        consumer.close.assert_awaited_once_with(code=1011)
        self.assertNotIn(player.id, world.players)
        self.assertIsNone(world.items["meal"]["owner"])
