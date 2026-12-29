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


@login_required
@require_GET
def cabin_view(request, room_id):
    with mutation():
        seat = authorized_room(request, room_id)
        if seat.room.state != "briefing":
            messages.info(request, "请先由房主在成员准备好后打开航班简报。")
            return redirect("room", room_id=room_id)
        Membership.objects.filter(pk=seat.pk).update(last_seen=timezone.now())
    template = "cabin/cabin_legacy.html" if request.GET.get("client") == "legacy" else "cabin/cabin.html"
    return render(request, template, {"room": seat.room, "config": {
        "room": str(room_id), "code": seat.room.code, "name": request.user.username,
        "self": request.user.pk, "ticketUrl": f"/rooms/{room_id}/cabin/ticket/",
        "socketPath": f"/ws/cabin/{room_id}/", "roomUrl": f"/rooms/{room_id}/",
        "mode": "cloud-training", "layout": public_layout(),
    }})


@login_required
@require_POST
def ticket_view(request, room_id):
    with mutation():
        seat = authorized_room(request, room_id)
        if seat.room.state != "briefing":
            return JsonResponse({"error": "机舱已关闭，请返回准备室。"}, status=403)
        if limited(request.user.pk, "cabin-ticket", 20, 60):
            return JsonResponse({"error": "重连过于频繁，请稍后再试。"}, status=429)
        now = timezone.now()
        CabinTicket.objects.filter(user=request.user).delete()
        CabinTicket.objects.filter(expires_at__lte=now).delete()
        token = secrets.token_urlsafe(32)
        CabinTicket.objects.create(token_digest=digest(token), session_digest=digest(request.session.session_key),
            user=request.user, room=seat.room, expires_at=now + timedelta(seconds=30))
    return JsonResponse({"ticket": token, "protocol": 1})
