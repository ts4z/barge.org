#!/usr/bin/env python3
"""
Look for GPS data in the repository's images, so we don't publish where
someone lives along with their photo.

Checks every image that is tracked by git, or that is new and not ignored.
Submodules are not checked.  Needs exiftool (Debian: libimage-exiftool-perl,
Homebrew: exiftool).

Usage:
    scripts/check_image_gps.py

Exit status:
    0  no GPS data found
    1  at least one image has GPS data (listed on stdout)
    2  the check could not be completed

To remove the GPS data, run scripts/fix_image_gps.py.
"""

import json
import shutil
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
EXTENSIONS = {
    ".jpg", ".jpeg", ".png", ".webp", ".gif", ".tif", ".tiff",
    ".heic", ".heif", ".avif", ".dng",
}
# Some software writes the version of the GPS format and nothing else.
HARMLESS = {"GPSVersionID"}
BATCH = 500     # stay well clear of the command-line length limit


def fail(msg: str):
    print(f"error: {msg}", file=sys.stderr)
    sys.exit(2)


def find_images() -> list[str]:
    git = subprocess.run(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
        cwd=REPO_ROOT, capture_output=True, text=True,
    )
    if git.returncode != 0:
        fail(f"git ls-files failed: {git.stderr.strip()}")
    return sorted(
        f for f in set(git.stdout.split("\0"))
        if Path(f).suffix.lower() in EXTENSIONS
        and (REPO_ROOT / f).is_file()   # skip files deleted but not committed
    )


def read_gps(files: list[str]) -> list[dict]:
    """Return exiftool's record for each file: its name, GPS tags, any error."""
    # "./" keeps a file name that starts with "-" from looking like an option.
    # Not using check=True: exiftool also exits nonzero for an unreadable image,
    # which we report by name below.
    run = subprocess.run(
        ["exiftool", "-json", "-q", "-GPS*", "-Error", "--"]
        + [f"./{f}" for f in files],
        cwd=REPO_ROOT, capture_output=True, text=True,
    )
    try:
        records = json.loads(run.stdout)
    except json.JSONDecodeError:
        fail(f"exiftool failed: {run.stderr.strip()}")
    if len(records) != len(files):
        fail(f"exiftool reported on {len(records)} of {len(files)} images: "
             f"{run.stderr.strip()}")
    return records


def scan(images: list[str]) -> tuple[list[str], list[str]]:
    """Return the images with GPS data, and a message for each unreadable one."""
    if not shutil.which("exiftool"):
        fail("exiftool is not installed")
    if not images:
        fail("found no images to check")
    found, unreadable = [], []
    for i in range(0, len(images), BATCH):
        for record in read_gps(images[i:i + BATCH]):
            name = record["SourceFile"].removeprefix("./")
            if any(t.startswith("GPS") and t not in HARMLESS for t in record):
                found.append(name)
            elif "Error" in record:
                unreadable.append(f"{name}: {record['Error']}")
    return found, unreadable


def main() -> int:
    images = find_images()
    found, unreadable = scan(images)

    # Name the files, but not the locations: CI logs are public.
    for name in found:
        print(f"GPS data: {name}")
    for problem in unreadable:
        print(f"could not read: {problem}", file=sys.stderr)
    print(f"Checked {len(images)} images; {len(found)} with GPS data.")
    if found:
        return 1
    return 2 if unreadable else 0


if __name__ == "__main__":
    sys.exit(main())
