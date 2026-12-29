"""Start exactly one authoritative room worker, serving HTTP and WebSocket together."""
import os
import uvicorn


def server_options():
    return {
        "host": os.environ.get("HUB_BIND", "127.0.0.1"),
        "port": int(os.environ.get("HUB_PORT", os.environ.get("PORT", "8000"))),
        "workers": 1, "lifespan": "off", "ws_max_size": 2048, "ws_max_queue": 8,
        "ws_per_message_deflate": False, "ws_ping_interval": 10, "ws_ping_timeout": 20,
        "proxy_headers": os.environ.get("HUB_TRUST_TLS_PROXY") == "1",
        "forwarded_allow_ips": os.environ.get("HUB_PROXY_IPS", "127.0.0.1,::1"),
        "limit_concurrency": 64, "backlog": 128, "timeout_keep_alive": 5,
        "access_log": False,
    }


if __name__ == "__main__":
    if os.environ.get("WEB_CONCURRENCY", "1") != "1":
        raise SystemExit("Cabin 0.2 uses one authoritative worker; WEB_CONCURRENCY must be 1.")
    uvicorn.run("hub.asgi:application", **server_options())
