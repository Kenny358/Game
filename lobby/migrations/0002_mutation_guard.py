from django.db import migrations


def seed_guard(apps, schema_editor):
    apps.get_model("lobby", "MutationGuard").objects.get_or_create(pk=1)


class Migration(migrations.Migration):
    dependencies = [("lobby", "0001_initial")]
    operations = [migrations.RunPython(seed_guard, migrations.RunPython.noop)]
