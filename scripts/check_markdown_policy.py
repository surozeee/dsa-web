#!/usr/bin/env python3
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKIP = {".git", "node_modules"}


def main() -> int:
    bad = []
    for path in ROOT.rglob("*"):
        if not path.is_file() or path.suffix.lower() not in {".md", ".mdx"}:
            continue
        rel = path.relative_to(ROOT).as_posix()
        if any(p in SKIP for p in path.parts):
            continue
        if rel == "README.md":
            continue
        if rel.startswith("tests/fixtures/"):
            continue
        bad.append(rel)
    if bad:
        print("check_markdown_policy: FAILED")
        for line in sorted(bad)[:30]:
            print(" ", line)
        return 1
    print("check_markdown_policy: OK")
    return 0


if __name__ == "__main__":
    sys.exit(main())