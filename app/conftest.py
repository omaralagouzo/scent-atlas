"""Shared test setup: the catalogue ignores the generated note images shipped in data/note_images unless a test
points NOTE_IMAGES_DIR at its own folder, so tests see the same placeholders whatever images the repo holds."""
import os

os.environ.setdefault("NOTE_IMAGES_DIR", os.path.join(os.path.dirname(__file__), "__no_note_images__"))
