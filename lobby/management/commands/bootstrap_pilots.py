import json
import os
import re
from datetime import timedelta

from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.utils import timezone

from lobby.models import Pilot


class Command(BaseCommand):
    help = "Initialize private beta accounts from a secret environment variable; never reset existing users."

    def handle(self, **options):
        raw = os.environ.get("HUB_BOOTSTRAP_ACCOUNTS", "")
        if not raw:
            return
        if len(raw) > 8192:
            raise CommandError("账号初始化配置过大。")
        try:
            accounts = json.loads(raw)
        except (ValueError, RecursionError):
            raise CommandError("账号初始化配置必须是有效 JSON；未输出其内容。") from None
        if not isinstance(accounts, list) or not 1 <= len(accounts) <= 6:
            raise CommandError("一次初始化一至六个私人账号。")
        checked = []
        names = set()
        for record in accounts:
            if not isinstance(record, dict) or set(record) != {"username", "password"}:
                raise CommandError("每个账号必须仅包含 username 和 password。")
            username, password = record["username"], record["password"]
            if (not isinstance(username, str) or not re.fullmatch(r"[a-z][a-z0-9_]{2,31}", username)
                    or username in names or not isinstance(password, str) or not 15 <= len(password) <= 128):
                raise CommandError("账号格式、唯一性或口令长度不符合要求。")
            user = Pilot(username=username)
            try:
                validate_password(password, user)
            except ValidationError:
                raise CommandError("临时口令不符合密码策略；未输出口令内容。") from None
            names.add(username)
            checked.append((username, password))
        created = 0
        with transaction.atomic():
            for username, password in checked:
                if Pilot.objects.filter(username=username).exists():
                    continue
                Pilot.objects.create_user(username=username, password=password, must_change_password=True,
                    temporary_expires_at=timezone.now() + timedelta(hours=24))
                created += 1
        self.stdout.write(f"已初始化 {created} 个私人账号；未修改已有账号，未输出口令。")
