"""Import DraftKings salary CSVs that Chris uploads by hand.

Since Dec 16, 2026 DraftKings refuses the automated lobby request that the
dk_salary repo used, so Chris downloads the salary CSV from DraftKings himself
(a contest's lineup page -> "Export to CSV") and uploads it to
data/salary_upload/ on the GitHub website.

For each uploaded .csv this module:
  - checks it is a DraftKings NBA Classic salary file (same checks the pipeline
    applies to dk_salary files),
  - copies it into data/raw/salaries/ as DKSalaries_NBA_<game date>_<id>.csv,
    the name the rest of the pipeline expects, and removes the upload,
  - or, if it can't be used, moves it to data/salary_upload/rejected/ with a
    .txt note saying why. A bad upload never stops the pipeline.

The DK export has no draft group id, so <id> is the smallest player ID in the
file: it's the same every time the same slate is exported, and differs between
slates. Player IDs are in the tens of millions while draft group ids are in the
hundreds of thousands, which is how a hand-uploaded file is recognized.

The game date is the Eastern-time date of the slate's first game. A new upload
for a date replaces earlier hand uploads for that date (e.g. re-exporting later
in the day to pick up injury news, or fixing a wrong slate).
"""
from __future__ import annotations

import shutil
from datetime import datetime
from pathlib import Path

from pipeline import fetch_salaries
from pipeline.config import REPO_ROOT

UPLOAD_DIR = REPO_ROOT / "data" / "salary_upload"
# Smallest id that marks a hand-uploaded file (a player ID, not a DK draft group id).
UPLOADED_ID_MIN = 1_000_000


def is_hand_upload(path: Path) -> bool:
    """True if a salary file in data/raw/salaries/ came from a hand upload."""
    m = fetch_salaries.FILE_RE.search(path.name)
    return bool(m) and int(m.group(2)) >= UPLOADED_ID_MIN


def _reject(src: Path, reject_dir: Path, reason: str) -> str:
    reject_dir.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
    dest = reject_dir / f"{stamp}_{src.name}"
    shutil.move(str(src), dest)
    dest.with_suffix(".txt").write_text(
        f"{src.name} couldn't be used as a salary file: {reason}\n\n"
        "Download the salary CSV again from DraftKings (a Classic contest's lineup page -> Export to CSV) "
        "and upload that file to data/salary_upload/.\n", encoding="utf-8")
    shown = dest.relative_to(REPO_ROOT) if dest.is_relative_to(REPO_ROOT) else dest
    return f"{src.name}: {reason} (moved to {shown})"


def import_uploads(min_salary: int, upload_dir: Path = UPLOAD_DIR,
                   raw_dir: Path = fetch_salaries.RAW_DIR) -> tuple[list[str], list[str]]:
    """Move every uploaded salary CSV into raw_dir. Returns (imported messages, rejected messages)."""
    from pipeline.run import salary_file_problem  # run.py imports this module

    if not upload_dir.exists():
        return [], []
    reject_dir = upload_dir / "rejected"
    imported, rejected = [], []
    for src in sorted(p for p in upload_dir.iterdir() if p.is_file() and p.suffix.lower() == ".csv"):
        try:
            data = src.read_bytes()
            players = fetch_salaries.parse_salary_csv(data.decode("utf-8-sig"))
            problem = salary_file_problem(players, min_salary)
        except KeyError as e:
            problem = f"it's missing the {e} column, so it isn't a DraftKings salary file"
        except (UnicodeDecodeError, ValueError) as e:
            problem = f"couldn't read it ({e})"
        if problem is None:
            ids = [int(p["dk_id"]) for p in players if p["dk_id"].isdigit()]
            if not ids or min(ids) < UPLOADED_ID_MIN:
                problem = "its player IDs don't look like DraftKings IDs"
        if problem:
            rejected.append(_reject(src, reject_dir, problem))
            continue

        day = min(p["lock_time"] for p in players)[:10]  # lock times are Eastern
        name = f"DKSalaries_NBA_{day}_{min(ids)}.csv"
        raw_dir.mkdir(parents=True, exist_ok=True)
        replaced = [old for old in raw_dir.glob(f"DKSalaries_NBA_{day}_*.csv")
                    if is_hand_upload(old) and old.name != name]
        for old in replaced:
            old.unlink()
        (raw_dir / name).write_bytes(data)
        src.unlink()
        games = len({p["game"] for p in players})
        note = f" (replaced {', '.join(o.name for o in replaced)})" if replaced else ""
        imported.append(f"{src.name} -> {name}: {len(players)} players, {games} games{note}")
    return imported, rejected
