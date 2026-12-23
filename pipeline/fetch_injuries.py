"""Injury news from ESPN's free public feed (same site as the box scores, no key).

ESPN lists each hurt player as "Out" or "Day-To-Day" with the time of the update.
DraftKings' own Status only says what was known when the salary file was downloaded,
so the two are combined and the more cautious one wins:

  ESPN Out        -> OUT  (Q if ESPN's return date has arrived and nothing was said today)
  ESPN Day-To-Day -> Q
  DK OUT or Q     -> never cleared by ESPN; only a new salary file does that

An update older than the player's last game is ignored: he has played since.
Each run saves a small snapshot in data/raw/injuries/.
"""
from __future__ import annotations

import json
import re
from datetime import date, datetime, timezone

from pipeline import http
from pipeline.config import REPO_ROOT
from pipeline.fetch_espn import BASE, ET
from pipeline.names import Matcher
from pipeline.teams import canon

RAW = REPO_ROOT / "data" / "raw" / "injuries"
SEVERITY = {"": 0, "Q": 1, "OUT": 2}
_ID = re.compile(r"/id/(\d+)|/full/(\d+)\.png|/athletes/(\d+)")


def _athlete_id(a: dict) -> str:
    """The feed has no plain ID field; it's inside the player's links and photo address."""
    if a.get("id"):
        return str(a["id"])
    urls = [x.get("href") or "" for x in a.get("links") or []] + [(a.get("headshot") or {}).get("href") or ""]
    for u in urls:
        m = _ID.search(u)
        if m:
            return next(g for g in m.groups() if g)
    return ""


def parse_injuries(feed: dict) -> list[dict]:
    out = []
    for team in feed["injuries"]:
        for i in team.get("injuries") or []:
            a = i.get("athlete") or {}
            try:
                abbr = canon((a.get("team") or {}).get("abbreviation") or team.get("displayName") or "")
            except KeyError:
                continue
            d = i.get("details") or {}
            out.append({"espn_id": _athlete_id(a), "name": a.get("displayName") or "", "team": abbr,
                        "status": i.get("status") or "", "updated": i.get("date") or "",
                        "injury": d.get("type") or "", "return_date": (d.get("returnDate") or "")[:10]})
    return out


def fetch_injuries() -> tuple[list[dict] | None, str]:
    """(injuries, note). None when ESPN can't be read; the run then uses DK's statuses alone."""
    try:
        r = http.get(f"{BASE}/injuries")
        r.raise_for_status()
        rows = parse_injuries(r.json())
    except Exception as e:  # news must never stop the run
        return None, f"ESPN injury feed failed: {e}"
    if not rows:  # some NBA player is always hurt, so an empty list means the feed changed or broke
        return None, "ESPN injury feed came back empty"
    RAW.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%d_%H%MZ")
    (RAW / f"{stamp}.json").write_text(json.dumps(rows, indent=0, ensure_ascii=False), encoding="utf-8")
    return rows, f"{len(rows)} players listed"


def status_from_injury(inj: dict, game_day: date, last_played: str) -> str:
    """'OUT', 'Q' or '' for a game on `game_day`. last_played: 'YYYY-MM-DD' or ''."""
    try:
        updated = datetime.fromisoformat(inj["updated"].replace("Z", "+00:00")).astimezone(ET).date()
    except ValueError:
        updated = None
    if updated and last_played and last_played > updated.isoformat():
        return ""
    s = inj["status"].strip().lower()
    if s in ("day-to-day", "questionable"):
        return "Q"
    if s == "probable" or s == "active":
        return ""
    back = inj["return_date"]
    if s == "out" and back and back <= game_day.isoformat() and (updated is None or updated < game_day):
        return "Q"
    return "OUT" if s in ("out", "doubtful", "suspension", "suspended", "injured reserve") else "Q"


def apply_injuries(table: list[dict], injuries: list[dict], last_played: dict[str, str], today: date) -> list[dict]:
    """Update each row's `status` in place (adds dk_status and injury_note). Returns the changed rows.

    Only games today or later: today's news says nothing about an older slate.
    """
    by_id = {i["espn_id"]: i for i in injuries if i["espn_id"]}
    names = Matcher(injuries)
    changed = []
    for row in table:
        dk = row["dk_status"] = row.get("status") or ""
        row["injury_note"] = ""
        game_day = date.fromisoformat(row["lock_time"][:10])
        if game_day < today:
            continue
        eid = row.get("espn_id") or ""
        inj = by_id.get(eid) if eid else None
        if inj is None:
            hit, how = names.match(row["name"], row["team"])
            # By name only for the same team, and never against a different known ESPN ID.
            if hit and hit["team"] == row["team"] and how == "team+name" and not (eid and hit["espn_id"]):
                inj = hit
        if inj is None:
            continue
        new = status_from_injury(inj, game_day, last_played.get(eid, ""))
        if not new:
            continue
        row["injury_note"] = inj["status"] + (f" ({inj['injury']})" if inj["injury"] else "")
        row["injury_updated"] = inj["updated"]
        if SEVERITY[new] > SEVERITY.get(dk, 0):
            row["status"] = new
            changed.append(row)
    return changed


def last_played_dates(logs: list[dict]) -> dict[str, str]:
    """espn_id -> date of the last game he actually got into (rows are date-sorted)."""
    return {r["espn_id"]: r["date"] for r in logs if r["dnp"] == "0" and int(r["min"] or 0) > 0}
