"""Validate local social-preview assets without accessing live hosting."""
from pathlib import Path
import re
import struct

ROOT = Path(__file__).resolve().parents[1]
PROJECTS = ("aegised", "evalforge", "grid-flex", "edupredict")


def main():
    for slug in PROJECTS:
        page = (ROOT / "projects" / f"{slug}.html").read_text(encoding="utf-8")
        match = re.search(
            r'<meta\s+property="og:image"\s+content="(/assets/[^"]+)"\s*/>',
            page,
        )
        assert match, f"Missing local Open Graph preview: {slug}"
        asset = ROOT / "public" / match.group(1).lstrip("/")
        assert asset.is_file(), f"Missing social image for {slug}: {asset.name}"
        assert asset.stat().st_size > 24, f"Truncated social image for {slug}"
        header = asset.read_bytes()[:24]
        assert header[:8] == b"\x89PNG\r\n\x1a\n", (
            f"Unexpected social image encoding for {slug}"
        )
        assert header[12:16] == b"IHDR", f"Missing PNG header for {slug}"
        width, height = struct.unpack(">II", header[16:24])
        assert 0 < width <= 16384 and 0 < height <= 16384, (
            f"Invalid social image dimensions for {slug}"
        )
        assert width * height <= 50_000_000, f"Social image is too large for {slug}"
        ratio = width / height
        assert 1.2 <= ratio <= 3.0, f"Social image aspect ratio is unsuitable for {slug}: {ratio:.3f}"
    print(f"PASS: all {len(PROJECTS)} case-study preview assets exist")


if __name__ == "__main__":
    main()
