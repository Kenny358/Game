"""Bound expensive public authentication work before password hashing begins."""
import asyncio


class AuthWorkGuard:
    def __init__(self, app, limit=2, wait=0.25):
        self.app = app
        self.slots = asyncio.Semaphore(limit)
        self.wait = wait

    async def __call__(self, scope, receive, send):
        sensitive = (scope["type"] == "http" and scope.get("method") == "POST"
                     and scope.get("path") in ("/login/", "/password/"))
        if not sensitive:
            return await self.app(scope, receive, send)
        try:
            await asyncio.wait_for(self.slots.acquire(), timeout=self.wait)
        except asyncio.TimeoutError:
            body = "登录服务暂时繁忙，请稍后重试。".encode()
            await send({"type": "http.response.start", "status": 429, "headers": [
                (b"content-type", b"text/plain; charset=utf-8"), (b"retry-after", b"2"),
                (b"cache-control", b"no-store"), (b"x-content-type-options", b"nosniff"),
            ]})
            await send({"type": "http.response.body", "body": body})
            return
        try:
            await self.app(scope, receive, send)
        finally:
            self.slots.release()
