"""Static HTML checks; not a live deployment or accessibility audit."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
PROJECTS = ("aegised", "evalforge", "grid-flex", "edupredict")


def main():
    for slug in PROJECTS:
        path = ROOT / "projects" / f"{slug}.html"
        content = path.read_text(encoding="utf-8")
        assert '<html lang="en">' in content, f"Missing page language: {slug}"
        assert '<div id="root"></div>' in content, f"Missing application mount: {slug}"
        social = re.search(
            r'<meta\s+property="og:description"\s+content="([^"]+)"',
            content,
            re.S,
        )
        assert social and social.group(1).strip(), (
            f"Missing social description: {slug}"
        )
        titles = re.findall(r"<title>(.*?)</title>", content, re.S)
        assert len(titles) == 1 and titles[0].strip(), f"Missing or ambiguous page title: {slug}"
        description = re.search(
            r'<meta\s+name="description"\s+content="([^"]+)"', content, re.S
        )
        assert description, f"Missing description: {slug}"
        assert 30 <= len(description.group(1).strip()) <= 180, (
            f"Description length outside expected range: {slug}"
        )
        assert 'class="skip-link" href="#main"' in content, f"Missing skip link: {slug}"
        assert '<meta name="viewport"' in content, f"Missing responsive viewport: {slug}"
        assert 'property="og:image"' in content, f"Missing social preview image: {slug}"
        assert 'name="twitter:card"' in content, f"Missing social card metadata: {slug}"
        assert 'href="/assets/favicon.svg"' in content, f"Missing favicon: {slug}"
        assert '/resume/Yatharth_Goyal_Resume.pdf' in content, f"Missing noscript resume: {slug}"
    app_source = (ROOT / "src" / "App.tsx").read_text(encoding="utf-8")
    assert re.search(r"<main\\b(?=[^>]*\\bid=\\"main\\")[^>]*>", app_source), (
        "The React application must provide the #main target used by each case-study skip link"
    )
    print(f"PASS: {len(PROJECTS)} case-study HTML entries have metadata and skip links")


if __name__ == "__main__":
    main()
