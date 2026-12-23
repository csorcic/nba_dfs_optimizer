from datetime import date

import pytest

from pipeline import fetch_injuries as fi

DAY = date(2026, 12, 23)


def entry(name, pid, team, status, when="2026-12-22T23:08Z", back=None, by="links"):
    a = {"displayName": name, "team": {"abbreviation": team}}
    if by == "links":
        a["links"] = [{"href": f"https://www.espn.com/nba/player/_/id/{pid}/x"}]
    elif by == "photo":
        a["headshot"] = {"href": f"https://a.espncdn.com/i/headshots/nba/players/full/{pid}.png"}
    return {"status": status, "date": when, "athlete": a, "details": {"type": "Ankle", "returnDate": back}}


def row(name, eid, team, status="", lock="2026-12-23T19:00:00-05:00"):
    return {"name": name, "espn_id": eid, "team": team, "status": status, "lock_time": lock, "salary": 5000}


def parse(*entries):
    return fi.parse_injuries({"injuries": [{"displayName": "Memphis Grizzlies", "injuries": list(entries)}]})


def test_parse_reads_id_from_links_or_photo_and_canonical_team():
    got = parse(entry("A", 11, "GS", "Out"), entry("B", 22, "NY", "Day-To-Day", by="photo"), entry("C", 0, "MEM", "Out", by=""))
    assert [(g["espn_id"], g["team"]) for g in got] == [("11", "GSW"), ("22", "NYK"), ("", "MEM")]


@pytest.mark.parametrize("status,when,back,last,want", [
    ("Out", "2026-12-22T23:08Z", "2026-12-26", "", "OUT"),
    ("Out", "2026-12-22T23:08Z", None, "", "OUT"),
    ("Out", "2026-12-20T20:00Z", "2026-12-23", "", "Q"),    # due back tonight, nothing said today
    ("Out", "2026-12-23T20:00Z", "2026-12-23", "", "OUT"),  # ruled out today
    ("Day-To-Day", "2026-12-22T23:08Z", None, "", "Q"),
    ("Day-To-Day", "2026-12-19T20:00Z", None, "2026-12-21", ""),  # has played since the update
    ("Out", "2026-12-22T01:00Z", None, "2026-12-21", "OUT"),      # hurt in his last game (Dec 21 Eastern)
    ("Something new", "2026-12-22T23:08Z", None, "", "Q"),
])
def test_status_rules(status, when, back, last, want):
    inj = parse(entry("A", 11, "MEM", status, when, back))[0]
    assert fi.status_from_injury(inj, DAY, last) == want


def test_more_cautious_status_wins_and_dk_value_is_kept():
    inj = parse(entry("Out Guy", 1, "MEM", "Out"), entry("Q Guy", 2, "MEM", "Day-To-Day"),
                entry("DK Out", 3, "MEM", "Day-To-Day"), entry("Rookie", 4, "MEM", "Out"))
    t = [row("Out Guy", "1", "MEM", "Q"), row("Q Guy", "2", "MEM"), row("DK Out", "3", "MEM", "OUT"),
         row("Rookie", "", "MEM"), row("Healthy", "9", "MEM"), row("Not Listed", "8", "MEM", "Q")]
    changed = fi.apply_injuries(t, inj, {}, DAY)
    assert [r["status"] for r in t] == ["OUT", "Q", "OUT", "OUT", "", "Q"]
    assert [r["dk_status"] for r in t] == ["Q", "", "OUT", "", "", "Q"]
    assert [r["name"] for r in changed] == ["Out Guy", "Q Guy", "Rookie"]
    assert t[0]["injury_note"] == "Out (Ankle)"


def test_older_slates_and_namesakes_are_left_alone():
    inj = parse(entry("Same Name", 1, "MEM", "Out"))
    old = row("Same Name", "1", "MEM", lock="2026-12-15T20:00:00-05:00")
    namesake = row("Same Name", "77", "BOS")
    assert fi.apply_injuries([old, namesake], inj, {}, DAY) == []


@pytest.mark.parametrize("feed", [{"injuries": []}, {"error": "x"}])
def test_broken_feed_never_stops_the_run(monkeypatch, tmp_path, feed):
    class R:
        def raise_for_status(self): pass
        def json(self): return feed
    monkeypatch.setattr(fi, "RAW", tmp_path)
    monkeypatch.setattr(fi.http, "get", lambda url: R())
    rows, note = fi.fetch_injuries()
    assert rows is None and "injury feed" in note
