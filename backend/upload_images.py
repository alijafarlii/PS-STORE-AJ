import os
import django
from pathlib import Path

os.environ.setdefault(
    "DJANGO_SETTINGS_MODULE",
    "config.settings"
)

django.setup()

from django.conf import settings
from django.core.files import File
from games.models import Game


uploaded = 0
skipped = 0
failed = 0

for game in Game.objects.all():

    if not game.image:
        skipped += 1
        continue

    image_name = game.image.name
    local_path = Path(settings.MEDIA_ROOT) / image_name

    if not local_path.is_file():
        print(f"Skipped: {game.name} - Local file not found")
        skipped += 1
        continue

    try:
        with local_path.open("rb") as image_file:
            game.image.save(
                local_path.name,
                File(image_file),
                save=True
            )

        print(f"Uploaded: {game.name}")
        uploaded += 1

    except Exception as error:
        print(f"Failed: {game.name} - {type(error).__name__}")
        failed += 1


print("\n=========================")
print(f"Uploaded: {uploaded}")
print(f"Skipped: {skipped}")
print(f"Failed: {failed}")
print("=========================")