#!/usr/bin/env python3
"""Repository hygiene checks: encoding, line endings, whitespace, and secret patterns."""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TEXT_EXTENSIONS = {
    ".ts",
    ".tsx",
    ".js",
    ".mjs",
    ".cjs",
    ".json",
    ".css",
    ".md",
    ".yml",
    ".yaml",
    ".html",
    ".svg",
    ".txt",
    ".py",
    ".gitignore",
    ".gitattributes",
    ".editorconfig",
}
SKIP_DIRS = {".git", "node_modules", ".next", "out", "dist", "build", ".vercel"}
SECRET_PATTERNS = [
    re.compile(r"AKIA[0-9A-Z]{16}"),
    re.compile(r"AIza[0-9A-Za-z\-_]{35}"),
    re.compile(r"ghp_[A-Za-z0-9]{36}"),
    re.compile(r"github_pat_[A-Za-z0-9_]{20,}"),
    re.compile(r"xox[baprs]-[A-Za-z0-9-]{10,}"),
    re.compile(r"-----BEGIN (?:RSA|OPENSSH|EC|DSA|PGP)? ?PRIVATE KEY-----"),
    re.compile(r"(?i)(openai|groq|stripe|twilio|aws|github|api)[_\- ]?(secret|token|key|password)\s*[:=]\s*['\"]?[A-Za-z0-9_\-]{16,}"),
    re.compile(r"(?i)bearer\s+[A-Za-z0-9_\-\.]{20,}"),
]
SECRET_SCAN_SKIP = {"scripts/ci_hygiene.py"}


def is_text_file(path: Path) -> bool:
    if path.name in {".gitignore", ".gitattributes", ".editorconfig", "LICENSE"}:
        return True
    return path.suffix.lower() in TEXT_EXTENSIONS


def iter_files(root: Path) -> list[Path]:
    files: list[Path] = []
    for path in root.rglob("*"):
        if not path.is_file():
            continue
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        if is_text_file(path):
            files.append(path)
    return sorted(files)


def main() -> int:
    errors: list[str] = []
    checked = 0

    for path in iter_files(ROOT):
        rel = path.relative_to(ROOT).as_posix()
        data = path.read_bytes()
        checked += 1

        if data.startswith(b"\xef\xbb\xbf"):
            errors.append(f"{rel}: contains UTF-8 BOM")

        try:
            text = data.decode("utf-8")
        except UnicodeDecodeError:
            errors.append(f"{rel}: not valid UTF-8")
            continue

        if "\r" in text:
            errors.append(f"{rel}: contains CRLF or CR line endings")

        if text and not text.endswith("\n"):
            errors.append(f"{rel}: missing final newline")

        for line_no, line in enumerate(text.splitlines(), start=1):
            if line != line.rstrip(" \t"):
                errors.append(f"{rel}:{line_no}: trailing whitespace")
                break

        for line_no, line in enumerate(text.splitlines(), start=1):
            if line.startswith(("<<<<<<<", "=======", ">>>>>>>")):
                errors.append(f"{rel}:{line_no}: merge conflict marker")
                break

        if rel not in SECRET_SCAN_SKIP:
            for pattern in SECRET_PATTERNS:
                if pattern.search(text):
                    errors.append(f"{rel}: potential secret pattern matched")
                    break

    if errors:
        print("Hygiene check failed:")
        for err in errors:
            print(f"- {err}")
        print(f"Checked {checked} text file(s).")
        return 1

    print(f"Hygiene check passed ({checked} text file(s) checked).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
