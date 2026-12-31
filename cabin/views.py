import secrets
from datetime import timedelta

from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.shortcuts import redirect, render
from django.utils import timezone
from django.views.decorators.http import require_GET, require_POST

from lobby.models import CabinTicket, Membership
from lobby.services import limited, mutation
from lobby.views import authorized_room
from .auth import digest
from .layout import public_layout
from .flight_layout import public_flight_layout
from .maintenance_layout import public_maintenance_layout
from .protocol import game_spec, max_players
from .shift_world import public_shift_layout
from django.http import Http404


@login_required
@require_GET
def cabin_view(request, room_id):
    with mutation():
        seat = authorized_room(request, room_id)
        if seat.room.state != "briefing":
            messages.info(request, "请先由房主在成员准备好后打开航班简报。")
            return redirect("room", room_id=room_id)
        Membership.objects.filter(pk=seat.pk).update(last_seen=timezone.now())
        try:
            spec = game_spec(seat.room.game)
        except ValueError:
            raise Http404
    if spec["protocol"] in {2, 3, 4, 5} and request.GET.get("client") == "legacy":
        return JsonResponse({"error": "旧客户端仅支持 V1 训练房。"}, status=409)
    template = "cabin/cabin_legacy.html" if request.GET.get("client") == "legacy" else "cabin/cabin.html"
    return render(request, template, {"room": seat.room, "config": {
        "room": str(room_id), "code": seat.room.code, "name": request.user.username,
        "self": request.user.pk, "ticketUrl": f"/rooms/{room_id}/cabin/ticket/",
        "socketPath": f"/ws/cabin/{room_id}/", "roomUrl": f"/rooms/{room_id}/",
        "mode": spec["mode"], "protocol": spec["protocol"], "hostId": seat.room.host_id,
        "maxPlayers": max_players(seat.room.game),
        "layout": public_shift_layout() if spec["protocol"] == 5 else public_maintenance_layout() if spec["protocol"] == 4 else public_flight_layout() if spec["protocol"] in {2, 3} else public_layout(),
    }})


@login_required
@require_POST
def ticket_view(request, room_id):
    with mutation():
        seat = authorized_room(request, room_id)
        if seat.room.state != "briefing":
            return JsonResponse({"error": "机舱已关闭，请返回准备室。"}, status=403)
        try:
            spec = game_spec(seat.room.game)
        except ValueError:
            return JsonResponse({"error": "该房间类型尚未开放。"}, status=403)
        if limited(request.user.pk, "cabin-ticket", 20, 60):
            return JsonResponse({"error": "重连过于频繁，请稍后再试。"}, status=429)
        now = timezone.now()
        CabinTicket.objects.filter(user=request.user).delete()
        CabinTicket.objects.filter(expires_at__lte=now).delete()
        token = secrets.token_urlsafe(32)
        CabinTicket.objects.create(token_digest=digest(token), session_digest=digest(request.session.session_key),
            user=request.user, room=seat.room, expires_at=now + timedelta(seconds=30))
    return JsonResponse({"ticket": token, "protocol": spec["protocol"]})
