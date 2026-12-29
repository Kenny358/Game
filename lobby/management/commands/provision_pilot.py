import getpass
import re
from datetime import timedelta

from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.management.base import BaseCommand, CommandError
from django.utils import timezone

from lobby.models import Pilot


class Command(BaseCommand):
    help = "Create a private account with an expiring temporary password. No public registration."

    def add_arguments(self, parser):
        parser.add_argument("username")
        parser.add_argument("--reset", action="store_true", help="Replace an existing account's password")
        parser.add_argument("--disable", action="store_true", help="Disable an account and invalidate access")

    def handle(self, username, **options):
        username = username.lower().strip()
        if not re.fullmatch(r"[a-z][a-z0-9_]{2,31}", username):
            raise CommandError("账号需为 3–32 位小写字母、数字或下划线，以字母开头。")
        user = Pilot.objects.filter(username=username).first()
        if options["disable"]:
            if not user:
                raise CommandError("账号不存在。")
            user.is_active = False
            user.save(update_fields=["is_active"])
            self.stdout.write("账号已停用。")
            return
        if user and not options["reset"]:
            raise CommandError("账号已存在；如需重置，使用 --reset。")
        if options["reset"] and not user:
            raise CommandError("账号不存在。")
        user = user or Pilot(username=username)
        password = getpass.getpass("临时密码（至少15位，不显示输入）: ")
        confirm = getpass.getpass("再输入一次: ")
        if password != confirm:
            raise CommandError("两次输入不一致。")
        if len(password) > 128:
            raise CommandError("密码不能超过128位。")
        try:
            validate_password(password, user)
        except ValidationError as error:
            raise CommandError("；".join(error.messages)) from error
        user.set_password(password)
        user.must_change_password = True
        user.temporary_expires_at = timezone.now() + timedelta(hours=24)
        user.save()
        self.stdout.write(self.style.SUCCESS("账号已就绪；临时密码24小时内有效，首次登录必须改密。"))
