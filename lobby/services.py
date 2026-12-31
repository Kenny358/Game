from contextlib import contextmanager
from datetime import timedelta
from threading import RLock

from django.db import transaction
from django.utils import timezone

from .models import Membership, MutationGuard, RateWindow
from cabin.protocol import max_players

_local_guard = RLock()


@contextmanager
def mutation():
    # The Python lock also protects local SQLite threads. PostgreSQL's row lock
    # coordinates independent production workers. Keep this small for friend rooms.
    with _local_guard, transaction.atomic():
        MutationGuard.objects.select_for_update().get(pk=1)
        yield


def limited(user_id, action, limit=20, seconds=60):
    """Call inside mutation(); never key this table by unbounded external text."""
    now = timezone.now()
    window, _ = RateWindow.objects.get_or_create(key=f"{user_id}:{action}")
    if now - window.started_at >= timedelta(seconds=seconds):
        window.started_at, window.count = now, 0
    if window.count >= limit:
        return True
    window.count += 1
    window.save()
    return False


def current_seat(user):
    seat = Membership.objects.select_related("room").filter(user=user).first()
    if seat and (seat.room.state == "closed" or seat.room.expires_at <= timezone.now()):
        Membership.objects.filter(room=seat.room).delete()
        return None
    return seat


def room_snapshot(room, user):
    now = timezone.now()
    members = list(room.seats.select_related("user").order_by("joined_at", "pk"))
    players = [{"id": s.user_id, "name": s.user.username, "ready": s.ready,
                "host": s.user_id == room.host_id,
                "online": s.last_seen > now - timedelta(seconds=45)} for s in members]
    return {"code": room.code, "state": room.state, "locked": room.locked,
            "capacity": max_players(room.game), "players": players, "self": user.pk, "host": room.host_id,
            "can_start": len(players) >= 1 and all(p["ready"] and p["online"] for p in players),
            "expires_at": room.expires_at.isoformat()}
