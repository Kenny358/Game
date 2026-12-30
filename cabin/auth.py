import hashlib
from datetime import timedelta

from channels.db import database_sync_to_async
from django.contrib.auth import get_user
from django.contrib.sessions.backends.db import SessionStore
from django.http import HttpRequest
from django.utils import timezone

from lobby.models import CabinTicket, Membership, Room
from lobby.services import mutation
from .protocol import game_spec


def digest(value):
    return hashlib.sha256(value.encode()).hexdigest()


@database_sync_to_async
def validate_access(session_key, room_id, user_id):
    request = HttpRequest()
    request.session = SessionStore(session_key=session_key)
    user = get_user(request)
    issued = request.session.get("issued_at")
    now = timezone.now()
    if (not user.is_authenticated or user.pk != user_id or user.must_change_password
            or type(issued) not in (int, float) or now.timestamp() - issued > 8 * 3600):
        return False
    return Membership.objects.filter(user=user, room_id=room_id, room__state="briefing",
                                     room__expires_at__gt=now).exists()


@database_sync_to_async
def room_context(room_id):
    room = Room.objects.filter(pk=room_id, state="briefing", expires_at__gt=timezone.now()).first()
    if not room:
        return None
    try:
        return {**game_spec(room.game), "hostId": room.host_id}
    except ValueError:
        return None


@database_sync_to_async
def consume_ticket(token, session_key, room_id, user_id):
    if not isinstance(token, str) or not 32 <= len(token) <= 100:
        return False
    with mutation():
        count, _ = CabinTicket.objects.filter(token_digest=digest(token), user_id=user_id,
                    room_id=room_id, session_digest=digest(session_key), expires_at__gt=timezone.now()).delete()
    return count == 1


@database_sync_to_async
def heartbeat(user_id, room_id):
    Membership.objects.filter(user_id=user_id, room_id=room_id).update(last_seen=timezone.now())
