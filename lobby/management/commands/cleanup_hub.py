from datetime import timedelta
from django.core.management.base import BaseCommand
from django.contrib.sessions.models import Session
from django.utils import timezone
from axes.models import AccessAttempt, AccessLog
from lobby.models import CabinTicket, RateWindow, Room


class Command(BaseCommand):
    help = "Remove expired rooms, sessions and old security metadata. Run daily."

    def handle(self, **options):
        now = timezone.now()
        Room.objects.filter(expires_at__lte=now).delete()
        CabinTicket.objects.filter(expires_at__lte=now).delete()
        Session.objects.filter(expire_date__lte=now).delete()
        RateWindow.objects.filter(started_at__lt=now - timedelta(days=1)).delete()
        AccessAttempt.objects.filter(attempt_time__lt=now - timedelta(days=7)).delete()
        AccessLog.objects.filter(attempt_time__lt=now - timedelta(days=7)).delete()
        self.stdout.write("过期数据已清理。")
