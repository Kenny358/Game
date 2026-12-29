from django import forms
from django.contrib.auth.forms import AuthenticationForm, PasswordChangeForm
from django.core.exceptions import ValidationError
from django.utils import timezone


class PilotLoginForm(AuthenticationForm):
    username = forms.CharField(max_length=32, label="账号")
    password = forms.CharField(max_length=128, label="密码", strip=False,
                               widget=forms.PasswordInput(attrs={"autocomplete": "current-password"}))
    error_messages = {"invalid_login": "账号或密码不正确，或账号暂不可用。", "inactive": "账号或密码不正确，或账号暂不可用。"}

    def clean_username(self):
        return self.cleaned_data["username"].strip().lower()

    def confirm_login_allowed(self, user):
        super().confirm_login_allowed(user)
        if user.must_change_password and (not user.temporary_expires_at or user.temporary_expires_at <= timezone.now()):
            raise ValidationError(self.error_messages["invalid_login"], code="invalid_login")


class PilotPasswordForm(PasswordChangeForm):
    old_password = forms.CharField(label="当前密码", strip=False, max_length=128,
        widget=forms.PasswordInput(attrs={"autocomplete": "current-password"}))
    new_password1 = forms.CharField(label="新密码", strip=False, max_length=128,
        widget=forms.PasswordInput(attrs={"autocomplete": "new-password"}))
    new_password2 = forms.CharField(label="再次输入新密码", strip=False, max_length=128,
        widget=forms.PasswordInput(attrs={"autocomplete": "new-password"}))

    def clean_new_password1(self):
        value = self.cleaned_data["new_password1"]
        if self.user.check_password(value):
            raise ValidationError("新密码需要与当前密码不同。")
        return value
