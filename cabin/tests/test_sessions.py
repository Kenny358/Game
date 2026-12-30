import asyncio
import json
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from asgiref.testing import ApplicationCommunicator
from django.test import SimpleTestCase

from cabin.realtime import CabinConsumer, runtimes


class SessionNoticeTests(SimpleTestCase):
    def test_replacement_notifies_old_connection_before_closing_and_keeps_one_player(self):
        asyncio.run(self.exercise(replacement=True))

    def test_revocation_notifies_client_and_releases_held_item(self):
        asyncio.run(self.exercise(replacement=False))

    async def exercise(self, replacement):
        clients = []
        scope = {"type": "websocket", "path": "/ws/cabin/test/", "scheme": "ws",
                 "url_route": {"kwargs": {"room_id": "notice-test"}},
                 "user": SimpleNamespace(pk=1, username="pilot", is_authenticated=True),
                 "session": SimpleNamespace(session_key="test-session")}
        access = AsyncMock(return_value=True)
        async def output(client, kind):
            while True:
                message = await client.receive_output(timeout=3)
                if message["type"] == "websocket.send":
                    packet = json.loads(message["text"])
                    if packet["type"] == kind:
                        return packet
                elif message["type"] == kind:
                    return message
        async def connect():
            client = ApplicationCommunicator(CabinConsumer.as_asgi(), dict(scope))
            clients.append(client)
            await client.send_input({"type": "websocket.connect"})
            self.assertEqual((await client.receive_output())["type"], "websocket.accept")
            await client.send_input({"type": "websocket.receive", "text": json.dumps(
                {"type": "hello", "protocol": 1, "ticket": "test-ticket"})})
            return client
        with patch.dict(runtimes, {}, clear=True), patch("cabin.realtime.validate_access", access), patch(
                "cabin.realtime.consume_ticket", AsyncMock(return_value=True)), patch(
                "cabin.realtime.room_context", AsyncMock(return_value={"game": "flight", "protocol": 1, "mode": "cloud-training", "hostId": 1})):
            try:
                first = await connect()
                await output(first, "welcome")
                world = runtimes["notice-test"].world
                world.players[1].held = "meal"
                world.items["meal"]["owner"] = 1
                if replacement:
                    second = await connect()
                    self.assertEqual(await output(first, "session_end"),
                                     {"type": "session_end", "reason": "replaced"})
                    self.assertEqual((await output(first, "websocket.close"))["code"], 4409)
                    welcome = await output(second, "welcome")
                    self.assertEqual(len(welcome["state"]["players"]), 1)
                    self.assertEqual(welcome["state"]["players"][0]["held"], "meal")
                    await first.send_input({"type": "websocket.receive", "text": json.dumps(
                        {"type": "drop"})})
                    await asyncio.sleep(0)
                    self.assertEqual(world.players[1].held, "meal")
                else:
                    access.return_value = False
                    self.assertEqual(await output(first, "session_end"),
                                     {"type": "session_end", "reason": "access_denied"})
                    self.assertEqual((await output(first, "websocket.close"))["code"], 4403)
                    self.assertNotIn(1, world.players)
                    self.assertIsNone(world.items["meal"]["owner"])
            finally:
                for client in clients:
                    await client.send_input({"type": "websocket.disconnect", "code": 1000})
                    await client.wait(timeout=1)
                tasks = [runtime.task for runtime in runtimes.values()]
                for task in tasks:
                    task.cancel()
                await asyncio.gather(*tasks, return_exceptions=True)
