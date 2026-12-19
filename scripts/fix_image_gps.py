#!/usr/bin/env python3
"""
Remove GPS data from the repository's images.

Finds images the same way as check_image_gps.py and edits them in place.
Only the GPS data goes: the picture is not re-encoded, and the rest of its
metadata (date, camera, orientation) stays.  Review and commit the result.

This can't help with images that are already in git history.

Usage:
    scripts/fix_image_gps.py

Exit status:
    0  no GPS data is left
    1  some could not be removed (listed on stdout)
    2  the job could not be completed
"""

import subprocess
import sys

from check_image_gps import BATCH, REPO_ROOT, find_images, scan


def main() -> int:
    found, unreadable = scan(find_images())
    for problem in unreadable:
        print(f"could not read: {problem}", file=sys.stderr)

    for i in range(0, len(found), BATCH):
        # -gps:all is the EXIF GPS block; -gps* is GPS tags anywhere else (XMP).
        run = subprocess.run(
            ["exiftool", "-q", "-P", "-overwrite_original",
             "-gps:all=", "-gps*=", "--"]
            + [f"./{f}" for f in found[i:i + BATCH]],
            cwd=REPO_ROOT, capture_output=True, text=True,
        )
        if run.stderr.strip():
            print(run.stderr.strip(), file=sys.stderr)

    # Trust a fresh look at the files over exiftool's exit status.
    left = scan(found)[0] if found else []
    for name in found:
        print(f"{'STILL HAS GPS data' if name in left else 'removed GPS data'}: {name}")
    print(f"Fixed {len(found) - len(left)} of {len(found)} images with GPS data.")
    if left:
        return 1
    return 2 if unreadable else 0


if __name__ == "__main__":
    sys.exit(main())
