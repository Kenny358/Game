from django.conf import settings
import re

from django.contrib import messages
from django.contrib.auth import login, logout, update_session_auth_hash
from django.contrib.auth.decorators import login_required
from django.db import IntegrityError
from django.http import Http404, HttpResponse, JsonResponse
from django.shortcuts import redirect, render
from django.utils import timezone
from django.utils.http import url_has_allowed_host_and_scheme
from django.views.decorators.debug import sensitive_post_parameters
from django.views.decorators.http import require_GET, require_POST, require_http_methods

from .forms import PilotLoginForm, PilotPasswordForm
from .models import Membership, Room, RoomBan, room_code
from .services import current_seat, limited, mutation, room_snapshot
from cabin.protocol import game_spec, max_players


def invalidate_cabin(room_id):
    from django.db import transaction
    from cabin.realtime import invalidate_room
    transaction.on_commit(lambda: invalidate_room(room_id))


def safe_next(request):
    target = request.POST.get("next") or request.GET.get("next") or "/"
    return target if url_has_allowed_host_and_scheme(target, {request.get_host()}, require_https=request.is_secure()) else "/"


@sensitive_post_parameters("password")
@require_http_methods(["GET", "POST"])
def login_view(request):
    if request.user.is_authenticated:
        return redirect("home")
    form = PilotLoginForm(request=request, data=request.POST if request.method == "POST" else None)
    if request.method == "POST" and form.is_valid():
        login(request, form.get_user())
        request.session["issued_at"] = timezone.now().timestamp()
        request.session["after_password"] = safe_next(request)
        return redirect("password") if request.user.must_change_password else redirect(safe_next(request))
    return render(request, "lobby/login.html", {"form": form, "next": safe_next(request)})


@login_required
@require_POST
def logout_view(request):
    logout(request)
    return redirect("login")


@sensitive_post_parameters("old_password", "new_password1", "new_password2")
@login_required
@require_http_methods(["GET", "POST"])
def password_view(request):
    if request.method == "POST":
        with mutation():
            throttled = limited(request.user.pk, "password", 8, 300)
        if throttled:
            return HttpResponse("改密尝试过于频繁，请五分钟后再试。", status=429, headers={"Retry-After": "300"})
    form = PilotPasswordForm(request.user, request.POST if request.method == "POST" else None)
    if request.method == "POST" and form.is_valid():
        user = form.save()
        user.must_change_password = False
        user.temporary_expires_at = None
        user.save(update_fields=["must_change_password", "temporary_expires_at"])
        update_session_auth_hash(request, user)
        target = request.session.pop("after_password", "/")
        if not url_has_allowed_host_and_scheme(target, {request.get_host()}, require_https=request.is_secure()):
            target = "/"
        messages.success(request, "密码已更新。其他登录会话会失效。")
        return redirect(target)
    return render(request, "lobby/password.html", {"form": form})


@login_required
@require_GET
def home(request):
    with mutation():
        seat = current_seat(request.user)
    if seat:
        return redirect("room", room_id=seat.room_id)
    return render(request, "lobby/home.html", {"flight_v2_enabled": settings.HUB_FLIGHT_V2_ENABLED,
                                               "coop_enabled": settings.HUB_COOP_ENABLED,
                                               "maintenance_enabled": settings.HUB_FLIGHT_V4_ENABLED,
                                               "shift_enabled": settings.HUB_FLIGHT_V5_ENABLED})


@login_required
@require_POST
def create_room(request):
    game = request.POST.get("game", "flight")
    try:
        game_spec(game)
    except ValueError:
        return HttpResponse("该房间类型尚未开放。", status=400)
    with mutation():
        if limited(request.user.pk, "create", 5, 300):
            return HttpResponse("创建过于频繁，请稍后重试。", status=429)
        seat = current_seat(request.user)
        if seat:
            return redirect("room", room_id=seat.room_id)
        # Collisions are retried inside a savepoint rather than leaking a 500.
        for attempt in range(5):
            try:
                from django.db import transaction
                with transaction.atomic():
                    room = Room.objects.create(host=request.user, game=game)
                break
            except IntegrityError:
                if attempt == 4:
                    return HttpResponse("暂时无法创建房间，请重试。", status=503)
        Membership.objects.create(room=room, user=request.user)
    return redirect("room", room_id=room.pk)


@login_required
@require_http_methods(["GET", "POST"])
def join_room(request, code=""):
    # Opening an invitation GET never joins or reveals room membership.
    if request.method == "GET":
        return render(request, "lobby/join.html", {"code": code})
    code = request.POST.get("code", "").replace(" ", "").replace("-", "").upper()
    with mutation():
        if limited(request.user.pk, "join", 10, 60):
            return HttpResponse("加入尝试过于频繁，请一分钟后重试。", status=429)
        if not re.fullmatch(r"[A-HJ-NP-Z2-9]{10}", code):
            return render(request, "lobby/join.html", {"code": code, "error": "房间不可加入，请检查邀请或联系房主。"}, status=400)
        seat = current_seat(request.user)
        if seat:
            return redirect("room", room_id=seat.room_id)
        room = Room.objects.filter(code=code, state="waiting", locked=False, expires_at__gt=timezone.now()).first()
        if not room or RoomBan.objects.filter(room=room, user=request.user).exists() or room.seats.count() >= max_players(room.game):
            return render(request, "lobby/join.html", {"code": code, "error": "房间不可加入，请检查邀请或联系房主。"}, status=404)
        Membership.objects.create(room=room, user=request.user)
        room.seats.update(ready=False)
    return redirect("room", room_id=room.pk)


def authorized_room(request, room_id):
    seat = current_seat(request.user)
    if not seat or seat.room_id != room_id:
        raise Http404
    return seat


@login_required
@require_GET
def room_view(request, room_id):
    with mutation():
        seat = authorized_room(request, room_id)
        Membership.objects.filter(pk=seat.pk).update(last_seen=timezone.now())
        snapshot = room_snapshot(seat.room, request.user)
    return render(request, "lobby/room.html", {"room": seat.room, "snapshot": snapshot,
        "is_host": seat.room.host_id == request.user.pk,
        "invite": request.build_absolute_uri(f"/join/{seat.room.code}/")})


@login_required
@require_GET
def room_state(request, room_id):
    with mutation():
        seat = authorized_room(request, room_id)
        if limited(request.user.pk, "state", 90, 60):
            return JsonResponse({"error": "请稍后刷新"}, status=429)
        Membership.objects.filter(pk=seat.pk).update(last_seen=timezone.now())
        snapshot = room_snapshot(seat.room, request.user)
    return JsonResponse(snapshot)


@login_required
@require_POST
def room_action(request, room_id, action):
    with mutation():
        seat = authorized_room(request, room_id)
        room = seat.room
        if limited(request.user.pk, "action", 40, 60):
            return HttpResponse("操作过于频繁，请稍后重试。", status=429)
        if action == "ready":
            if room.state == "waiting":
                seat.ready = not seat.ready
                seat.last_seen = timezone.now()
                seat.save(update_fields=["ready", "last_seen"])
        elif action == "leave":
            invalidate_cabin(room.pk)
            seat.delete()
            remaining = room.seats.order_by("joined_at", "pk").first()
            if not remaining:
                room.state, room.locked = "closed", True
            elif room.host_id == request.user.pk:
                room.host = remaining.user
            if remaining:
                room.state = "waiting"
                room.seats.update(ready=False)
            room.save()
            return redirect("home")
        else:
            if room.host_id != request.user.pk:
                return HttpResponse("只有房主可以进行此操作。", status=403)
            if action == "lock":
                room.locked = not room.locked
            elif action == "rotate":
                # Unique collisions are extraordinarily unlikely, but still handled.
                for _ in range(5):
                    candidate = room_code()
                    if not Room.objects.filter(code=candidate).exists():
                        room.code = candidate
                        break
                else:
                    return HttpResponse("暂时无法更新邀请码。", status=503)
            elif action == "kick":
                invalidate_cabin(room.pk)
                target = request.POST.get("target", "")
                if not target.isdecimal() or len(target) > 10 or int(target) == request.user.pk:
                    return HttpResponse("无效操作。", status=400)
                victim = room.seats.filter(user_id=int(target)).first()
                if not victim:
                    raise Http404
                RoomBan.objects.get_or_create(room=room, user_id=victim.user_id)
                victim.delete()
                room.state = "waiting"
                room.seats.update(ready=False)
            elif action == "briefing":
                if room.state != "waiting" or not room_snapshot(room, request.user)["can_start"]:
                    messages.error(request, "支持单人训练；房间内所有成员须在线并准备后，由房主进入简报。离线成员可重新回房，或由房主移除。")
                else:
                    room.state, room.locked = "briefing", True
            elif action == "back":
                invalidate_cabin(room.pk)
                room.state = "waiting"
                room.seats.update(ready=False)
            else:
                raise Http404
            room.save()
    return redirect("room", room_id=room_id)
