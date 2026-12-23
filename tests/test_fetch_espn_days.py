import json
from datetime import date

from pipeline import fetch_espn


def test_season_days_fills_gaps_in_the_saved_calendar(tmp_path, monkeypatch):
    """Dec 6 and Dec 10, 2026 had games but weren't on ESPN's calendar when it was saved."""
    monkeypatch.setattr(fetch_espn, "RAW", tmp_path)
    (tmp_path / "calendar").mkdir()
    (tmp_path / "calendar" / "2027.json").write_text(json.dumps(["2026-12-05", "2026-12-08", "2026-12-11"]))
    days = fetch_espn.season_days(2027)
    assert date(2026, 12, 6) in days and date(2026, 12, 10) in days
    assert days[0] == date(2026, 12, 5) and days[-1] == date(2026, 12, 11) and len(days) == 7
