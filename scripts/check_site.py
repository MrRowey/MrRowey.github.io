"""Validate generated public pages using only the Python standard library."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import sys

ROOT = Path(sys.argv[1] if len(sys.argv) > 1 else "_site").resolve()


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__(convert_charrefs=True)
        self.ids = Counter()
        self.tags = Counter()
        self.links = []
        self.issues = []
        self.feed(file.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags[tag] += 1
        if attrs.get("id"):
            self.ids[attrs["id"]] += 1
        if tag == "img" and "alt" not in attrs:
            self.issues.append("image missing alt attribute")
        if tag == "a" and "href" in attrs:
            self.links.append(attrs["href"])
        if tag in ("img", "script") and "src" in attrs:
            self.links.append(attrs["src"])
        if tag == "link" and attrs.get("rel") in ("stylesheet", "icon", "manifest"):
            self.links.append(attrs.get("href", ""))
        if tag == "link" and attrs.get("rel") == "canonical":
            self.tags["canonical"] += 1
        if tag == "meta" and attrs.get("name") == "description":
            self.tags["description"] += 1

    handle_startendtag = handle_starttag


pages = {path: Page(path) for path in ROOT.rglob("*.html")}
errors = []
for required in ("index.html", "cv.html", "contact.html", "blog.html", "projects/index.html", "404.html", "feed.xml", "sitemap.xml"):
    if not (ROOT / required).is_file():
        errors.append(f"Missing generated output: {required}")

for path, page in pages.items():
    name = path.relative_to(ROOT)
    for tag in ("title", "h1", "main", "canonical", "description"):
        if page.tags[tag] != 1:
            # 404 may intentionally have no canonical depending on SEO plugin.
            if name.as_posix() == "404.html" and tag == "canonical" and page.tags[tag] == 0:
                continue
            errors.append(f"{name}: expected one {tag}, found {page.tags[tag]}")
    for id_, count in page.ids.items():
        if count > 1:
            errors.append(f"{name}: duplicate id {id_}")
    errors.extend(f"{name}: {issue}" for issue in page.issues)
    for link in page.links:
        if link == "#":
            errors.append(f"{name}: placeholder link")
            continue
        parsed = urlsplit(link)
        if parsed.scheme or parsed.netloc:
            continue
        if not parsed.path:
            target = path
        else:
            relative = unquote(parsed.path)
            target = ROOT / relative.lstrip("/") if relative.startswith("/") else path.parent / relative
            target = target.resolve()
            if target.is_dir():
                target = target / "index.html"
            elif not target.exists() and not target.suffix:
                target = target.with_suffix(".html")
        if not target.is_file():
            errors.append(f"{name}: missing local target {link}")
        elif parsed.fragment and target in pages and unquote(parsed.fragment) not in pages[target].ids:
            errors.append(f"{name}: missing anchor {link}")

if errors:
    print("\n".join(errors))
    sys.exit(1)
print(f"Validated {len(pages)} HTML pages and local links.")
