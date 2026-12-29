"""Prepare private delivery files when the cloud deployment is ready.

The files must stay OUTSIDE the source repository. Nothing secret is printed.
"""
import argparse
import json
import os
from pathlib import Path
import re
import secrets


def generate_bundle(directory, usernames):
    if (not 1 <= len(usernames) <= 6 or len(set(usernames)) != len(usernames)
            or any(not re.fullmatch(r"[a-z][a-z0-9_]{2,31}", name) for name in usernames)):
        raise ValueError("Provide one to six unique valid private account names.")
    directory = Path(directory)
    directory.mkdir(mode=0o700, parents=False, exist_ok=False)
    accounts = [{"username": name, "password": "crew-" + secrets.token_urlsafe(24)} for name in usernames]
    environment = {"DJANGO_SECRET_KEY": secrets.token_urlsafe(64),
                   "HUB_BOOTSTRAP_ACCOUNTS": json.dumps(accounts, ensure_ascii=False)}
    delivery = "私人内测初始账号（仅交付本人各自的一行；首次登录必须改密）\n"
    delivery += "临时密码在服务器创建账号后24小时过期。请勿上传此文件或加入源码包。\n\n"
    delivery += "\n".join(account["username"] + "\t" + account["password"] for account in accounts) + "\n"
    for filename, content in (("render-secrets.json", json.dumps(environment, indent=2) + "\n"),
                              ("private-accounts.txt", delivery)):
        fd = os.open(directory / filename, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600)
        with os.fdopen(fd, "w") as file:
            file.write(content)
    return directory


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", help="New private directory outside the source repository")
    parser.add_argument("usernames", nargs="*", default=["captain", "crew01", "crew02", "crew03", "crew04", "crew05"])
    args = parser.parse_args()
    destination = Path(args.directory).resolve()
    source = Path(__file__).resolve().parent.parent
    if destination == source or source in destination.parents:
        raise SystemExit("Keep delivery credentials outside the source repository.")
    generate_bundle(destination, args.usernames)
    print("Private delivery files created with owner-only permissions; secret values were not printed.")
