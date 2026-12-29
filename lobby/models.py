import uuid
from datetime import timedelta

from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils import timezone
from django.utils.crypto import get_random_string


def room_code():
    return get_random_string(10, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789")


def room_expiry():
    return timezone.now() + timedelta(hours=6)


class Pilot(AbstractUser):
    must_change_password = models.BooleanField(default=True)
    temporary_expires_at = models.DateTimeField(null=True, blank=True)


class Room(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    code = models.CharField(max_length=10, default=room_code, unique=True)
    host = models.ForeignKey(Pilot, on_delete=models.CASCADE, related_name="hosted_rooms")
    game = models.CharField(max_length=32, default="flight")
    state = models.CharField(max_length=16, default="waiting")
    locked = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField(default=room_expiry)


class Membership(models.Model):
    # Each account occupies at most one seat across all rooms.
    user = models.OneToOneField(Pilot, on_delete=models.CASCADE, related_name="seat")
    room = models.ForeignKey(Room, on_delete=models.CASCADE, related_name="seats")
    ready = models.BooleanField(default=False)
    joined_at = models.DateTimeField(auto_now_add=True)
    last_seen = models.DateTimeField(default=timezone.now)


class RoomBan(models.Model):
    room = models.ForeignKey(Room, on_delete=models.CASCADE)
    user = models.ForeignKey(Pilot, on_delete=models.CASCADE)

    class Meta:
        constraints = [models.UniqueConstraint(fields=["room", "user"], name="unique_room_ban")]


class MutationGuard(models.Model):
    """A single row serializes seat allocation; PostgreSQL uses SELECT FOR UPDATE."""


class RateWindow(models.Model):
    key = models.CharField(max_length=100, primary_key=True)
    started_at = models.DateTimeField(default=timezone.now)
    count = models.PositiveIntegerField(default=0)


class CabinTicket(models.Model):
    token_digest = models.CharField(max_length=64, primary_key=True)
    session_digest = models.CharField(max_length=64)
    user = models.ForeignKey(Pilot, on_delete=models.CASCADE)
    room = models.ForeignKey(Room, on_delete=models.CASCADE)
    expires_at = models.DateTimeField()
