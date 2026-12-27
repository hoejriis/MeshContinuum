#!/usr/bin/env python3
"""Checks the links in a built site and in the repository's Markdown.

    python3 site/tools/check_links.py     # after python3 site/build.py [--map]

Built site (site/dist/):
  - every href, src, srcset, poster, CSS url() and og:/twitter: image under /site/<version>/
    names a file in the build
  - every relative reference resolves to a file in the build
  - every #fragment in index.html names an id in index.html
  - the only other same-origin path is the consumer's sign-in route (CONTRACT.md section 4)
  - every link to this repository's files on GitHub (github.com/hoejriis/MeshContinuum/blob|tree/main/)
    names a file that exists here, and its #fragment a heading of it
  - no documentation link points at the forge (git.deimos.dk): documentation is read on GitHub;
    the forge keeps releases, Issues, pull requests and CI, and links to those stay there
  Third-party files under vendor/ are not checked: they are kept as upstream ships them.

Markdown (every tracked-looking *.md outside site/dist/):
  - every relative link, reference definition and HTML href/src/srcset names a file or
    directory that exists
  - a #fragment on a link to a Markdown file names one of its headings (the anchors
    GitHub gives them) or an explicit id in it
  - no documentation link points at the forge (git.deimos.dk), as for the built site

External links are not fetched: the check stays deterministic and needs no network.
Exit status 1 and one line per broken link when anything fails.
"""

import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]
DIST = ROOT / "site" / "dist"
# Same-origin routes the page links to that the consumer serves, not the artifact.
CONSUMER_ROUTES = {"/sign-in"}
REPO_BLOB = re.compile(r"^https://github\.com/hoejriis/MeshContinuum/(?:blob|tree)/main/([^#?]*)(?:#(.*))?")
# Documentation is read on GitHub; the forge keeps releases, Issues, pull requests and CI. A link to
# the forge is allowed only to those (and to the forge's account page); any other is documentation.
FORGE = re.compile(r"^(?:https?:)?//git\.deimos\.dk(?:/|$)", re.I)
FORGE_KEPT = re.compile(
    r"^https://git\.deimos\.dk/hoejriis(?:/?$|/[^/]+/(?:releases|issues|pulls|actions)(?:[/?#]|$))"
)
FORGE_DOC = "a documentation link on the forge; link to github.com/hoejriis/<repo> (blob/main/<path>) instead"
# An issue-form link names its template by path; that file must exist here.
REPO_TEMPLATE = re.compile(r"^https://git\.deimos\.dk/hoejriis/MeshContinuum/issues/new\?(?:.*&)?template=([^&#]+)")
SKIP_DIRS = {".git", "dist", "node_modules", ".claude"}

# (?<![\w-]) keeps data-href, data-src and the like out.
ATTR = re.compile(r"""(?<![\w-])(?:href|src|poster)\s*=\s*["']([^"']*)["']""", re.I)
SRCSET = re.compile(r"""(?<![\w-])srcset\s*=\s*["']([^"']*)["']""", re.I)
META_IMAGE = re.compile(
    r"""<meta\b[^>]*\b(?:property|name)\s*=\s*["'](?:og|twitter):image(?::url)?["'][^>]*>""", re.I
)
META_CONTENT = re.compile(r"""\bcontent\s*=\s*["']([^"']*)["']""", re.I)
CSS_URL = re.compile(r"""url\(\s*["']?([^"')]+)["']?\s*\)""")
SCRIPT = re.compile(r"(<script\b[^>]*>).*?(</script>)", re.I | re.S)
HTML_ID = re.compile(r"""(?<![\w-])(?:id|name)\s*=\s*["']([^"']+)["']""", re.I)
MD_LINK = re.compile(r"!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+\"[^\"]*\")?\s*\)")
MD_DEF = re.compile(r"^\s{0,3}\[[^\]]+\]:\s*<?(\S+?)>?(?:\s+.*)?$")
MD_HEADING = re.compile(r"^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$")
FENCE = re.compile(r"^\s*(```|~~~)")


def html_refs(text: str) -> list[str]:
    text = SCRIPT.sub(r"\1\2", text)  # strings inside inline scripts are not links; the tag's src is
    refs = ATTR.findall(text) + CSS_URL.findall(text)
    for value in SRCSET.findall(text):
        refs += [c.split()[0] for c in value.split(",") if c.strip()]
    for tag in META_IMAGE.findall(text):
        refs += META_CONTENT.findall(tag)
    return refs


def check_site(errors: list[str]) -> int:
    index = DIST / "index.html"
    if not index.is_file():
        errors.append("site/dist/index.html is missing: run python3 site/build.py first")
        return 0
    ids = set(HTML_ID.findall(index.read_text("utf-8")))
    count = 0
    for path in sorted(DIST.rglob("*")):
        if path.suffix not in (".html", ".css") or not path.is_file():
            continue
        if "vendor" in path.relative_to(DIST).parts:
            continue  # third-party files as shipped upstream; their unused images are left out on purpose
        text = path.read_text("utf-8")
        refs = html_refs(text) if path.suffix == ".html" else CSS_URL.findall(text)
        where = path.relative_to(DIST).as_posix()
        for ref in refs:
            count += 1
            problem = site_ref_problem(ref, path, ids)
            if problem:
                errors.append(f"site/dist/{where}: {ref}: {problem}")
    return count


def site_ref_problem(ref: str, source: Path, ids: set[str]) -> str | None:
    parts = urlsplit(ref)
    if parts.scheme in ("http", "https"):
        if FORGE.match(ref) and not FORGE_KEPT.match(ref):
            return FORGE_DOC
        m = REPO_BLOB.match(ref)
        if m:
            return repo_target_problem(ROOT / unquote(m.group(1)), m.group(2))
        return None
    if parts.scheme or ref.startswith("//"):
        return None  # mailto:, data: and other schemes are not files
    if not parts.path:
        frag = parts.fragment
        if frag and source.name == "index.html" and frag not in ids:
            return "no element with this id"
        return None
    if parts.path.startswith("/"):
        if parts.path in CONSUMER_ROUTES:
            return None
        if not parts.path.startswith("/site/"):
            return "same-origin path outside /site/ that is not a known consumer route"
        target = DIST / unquote(parts.path.lstrip("/"))
    else:
        target = source.parent / unquote(parts.path)
    return None if target.is_file() else "not in the build"


def heading_anchor(heading: str) -> str:
    """The anchor GitHub gives a Markdown heading: lower case, every character other than a
    letter, a digit, _, - or a space removed, then each space becomes one - (so "A — B" is
    "a--b" and "1.2 Text" is "12-text")."""
    text = re.sub(r"!?\[([^\]]*)\]\([^)]*\)", r"\1", heading)  # links keep their text
    text = re.sub(r"<[^>]+>", "", text).replace("`", "")
    return re.sub(r"[^\w\- ]", "", text.strip().lower()).replace(" ", "-")


_anchor_cache: dict[Path, set[str]] = {}


def markdown_anchors(path: Path) -> set[str]:
    if path not in _anchor_cache:
        anchors: set[str] = set()
        seen: dict[str, int] = {}
        fenced = False
        text = path.read_text("utf-8")
        for line in text.splitlines():
            if FENCE.match(line):
                fenced = not fenced
                continue
            m = None if fenced else MD_HEADING.match(line)
            if m:
                base = heading_anchor(m.group(2))
                n = seen.get(base, 0)
                seen[base] = n + 1
                anchors.add(base if n == 0 else f"{base}-{n}")
        anchors |= set(HTML_ID.findall(text))
        _anchor_cache[path] = anchors
    return _anchor_cache[path]


def repo_target_problem(target: Path, fragment: str | None) -> str | None:
    if not target.exists():
        return "no such file in this repository"
    if fragment and target.is_file() and target.suffix == ".md" and fragment not in markdown_anchors(target):
        return "no such heading or id in that file"
    return None


def markdown_files() -> list[Path]:
    return sorted(
        p for p in ROOT.rglob("*.md")
        if not SKIP_DIRS.intersection(p.relative_to(ROOT).parts[:-1])
        and p.relative_to(ROOT).parts[:2] != ("site", "dist")
    )


def check_markdown(errors: list[str]) -> int:
    count = 0
    for path in markdown_files():
        fenced = False
        for n, line in enumerate(path.read_text("utf-8").splitlines(), 1):
            if FENCE.match(line):
                fenced = not fenced
                continue
            if fenced:
                continue
            bare = re.sub(r"`[^`]*`", "", line)
            refs = MD_LINK.findall(bare) + html_refs(bare)
            d = MD_DEF.match(bare)
            if d:
                refs.append(d.group(1))
            for ref in refs:
                parts = urlsplit(ref)
                if parts.scheme in ("http", "https"):
                    if FORGE.match(ref) and not FORGE_KEPT.match(ref):
                        errors.append(f"{path.relative_to(ROOT).as_posix()}:{n}: {ref}: {FORGE_DOC}")
                        continue
                    t = REPO_TEMPLATE.match(ref)
                    if t:
                        count += 1
                        if not (ROOT / unquote(t.group(1))).is_file():
                            errors.append(f"{path.relative_to(ROOT).as_posix()}:{n}: {ref}: no such issue template")
                        continue
                    m = REPO_BLOB.match(ref)
                    if not m:
                        continue
                    target, frag = ROOT / unquote(m.group(1)), m.group(2)
                elif parts.scheme or ref.startswith("//"):
                    continue
                elif not parts.path:
                    target, frag = path, parts.fragment
                else:
                    base = ROOT if parts.path.startswith("/") else path.parent
                    target, frag = base / unquote(parts.path.lstrip("/")), parts.fragment
                count += 1
                problem = repo_target_problem(target, frag or None)
                if problem:
                    errors.append(f"{path.relative_to(ROOT).as_posix()}:{n}: {ref}: {problem}")
    return count


def main() -> int:
    errors: list[str] = []
    site = check_site(errors)
    md = check_markdown(errors)
    for e in errors:
        print(e, file=sys.stderr)
    print(f"{site} site references, {md} Markdown links checked; {len(errors)} broken")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
