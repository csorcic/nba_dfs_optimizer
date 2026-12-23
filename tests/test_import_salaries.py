"""Hand-uploaded DK salary CSVs (DraftKings blocks the automatic download since Dec 16, 2026)."""
from pipeline import fetch_salaries
from pipeline.import_salaries import import_uploads, is_hand_upload
from pipeline.run import pick_salary_file

HEADER = "\ufeffPosition,Name + ID,Name,ID,Roster Position,Salary,Game Info,TeamAbbrev,AvgPointsPerGame,Status,Starting\n"
ROWS = (
    "C,Victor Wembanyama (45336686),Victor Wembanyama,45336686,C/UTIL,11700,SAS@CLE 12/17/2026 07:00PM ET,SAS,63.5,,\n"
    "PG,A B (45336700),A B,45336700,PG/G/UTIL,3000,DEN@POR 12/17/2026 10:00PM ET,DEN,20,OUT,\n"
)


def _dirs(tmp_path):
    up, raw = tmp_path / "upload", tmp_path / "raw"
    up.mkdir()
    return up, raw


def test_good_upload_is_renamed_into_raw_and_removed(tmp_path):
    up, raw = _dirs(tmp_path)
    (up / "DKSalaries.csv").write_text(HEADER + ROWS, encoding="utf-8")
    (up / "README.md").write_text("not a csv")
    imported, rejected = import_uploads(3000, up, raw)
    assert rejected == [] and len(imported) == 1
    out = raw / "DKSalaries_NBA_2026-12-17_45336686.csv"
    assert out.exists() and not (up / "DKSalaries.csv").exists() and (up / "README.md").exists()
    assert out.read_text(encoding="utf-8") == HEADER + ROWS  # saved byte for byte
    assert fetch_salaries.slate_info(out) == ("2026-12-17", "45336686")
    assert is_hand_upload(out) and not is_hand_upload(raw / "DKSalaries_NBA_2026-12-15_158260.csv")
    path, players, _ = pick_salary_file([out])
    assert path == out and {p["status"] for p in players} == {"", "OUT"}


def test_game_date_is_first_game_in_eastern_time(tmp_path):
    """A late west-coast game after midnight UTC still counts as the Eastern date."""
    up, raw = _dirs(tmp_path)
    late = ROWS.replace("SAS@CLE 12/17/2026 07:00PM ET", "SAS@CLE 12/17/2026 11:30PM ET")
    (up / "x.CSV").write_text(HEADER + late, encoding="utf-8")
    import_uploads(3000, up, raw)
    assert [p.name for p in raw.iterdir()] == ["DKSalaries_NBA_2026-12-17_45336686.csv"]


def test_new_upload_replaces_earlier_hand_upload_same_day_but_not_dk_files(tmp_path):
    up, raw = _dirs(tmp_path)
    raw.mkdir()
    old_upload = raw / "DKSalaries_NBA_2026-12-17_45000000.csv"
    old_upload.write_text(HEADER + ROWS, encoding="utf-8")
    dk_file = raw / "DKSalaries_NBA_2026-12-17_158300.csv"
    dk_file.write_text(HEADER + ROWS, encoding="utf-8")
    other_day = raw / "DKSalaries_NBA_2026-12-16_45000000.csv"
    other_day.write_text(HEADER + ROWS, encoding="utf-8")
    (up / "DKSalaries.csv").write_text(HEADER + ROWS, encoding="utf-8")
    imported, _ = import_uploads(3000, up, raw)
    assert "replaced DKSalaries_NBA_2026-12-17_45000000.csv" in imported[0]
    assert not old_upload.exists() and dk_file.exists() and other_day.exists()


def test_reupload_of_same_slate_overwrites_it(tmp_path):
    up, raw = _dirs(tmp_path)
    (up / "a.csv").write_text(HEADER + ROWS, encoding="utf-8")
    import_uploads(3000, up, raw)
    (up / "a.csv").write_text(HEADER + ROWS.replace(",63.5,,", ",63.5,Q,"), encoding="utf-8")
    import_uploads(3000, up, raw)
    files = list(raw.iterdir())
    assert len(files) == 1 and ",Q," in files[0].read_text(encoding="utf-8")


def test_bad_uploads_are_rejected_with_a_note_and_never_raise(tmp_path):
    up, raw = _dirs(tmp_path)
    (up / "showdown.csv").write_text(HEADER + ROWS.replace("C/UTIL", "CPT").replace("PG/G/UTIL", "CPT"),
                                     encoding="utf-8")
    (up / "standings.csv").write_text("Rank,ID,EntryName\n1,2,me\n", encoding="utf-8")
    (up / "empty.csv").write_text(HEADER, encoding="utf-8")
    (up / "garbage.csv").write_bytes(b"\xff\xfe\x00junk")
    imported, rejected = import_uploads(3000, up, raw)
    assert imported == [] and len(rejected) == 4
    assert not raw.exists() or not list(raw.iterdir())
    notes = sorted((up / "rejected").glob("*.txt"))
    assert len(notes) == 4 and len(list((up / "rejected").glob("*.csv"))) == 4
    text = " ".join(n.read_text() for n in notes)
    assert "CPT" in text and "missing" in text and "no players" in text
    assert not list(up.glob("*.csv"))


def test_no_upload_folder_is_fine(tmp_path):
    assert import_uploads(3000, tmp_path / "nope", tmp_path / "raw") == ([], [])


def test_hand_upload_beats_dk_salary_file_for_the_same_day(tmp_path, monkeypatch):
    from pipeline import fetch_salaries

    monkeypatch.setenv("DK_SALARY_DIR", str(tmp_path / "none"))
    raw = tmp_path / "raw"
    raw.mkdir()
    names = ["DKSalaries_NBA_2026-12-23_45464141.csv", "DKSalaries_NBA_2026-12-23_158664.csv",
             "DKSalaries_NBA_2026-12-24_158700.csv", "DKSalaries_NBA_2026-12-22_99999999.csv"]
    for order in (names, names[::-1]):  # whatever order the files were saved in
        for f in raw.iterdir():
            f.unlink()
        for n in order:
            (raw / n).write_text("x")
        got = [p.name for p in fetch_salaries.sync_salary_files("r", "f", raw_dir=raw)]
        assert got == [names[3], names[1], names[0], names[2]]  # a newer day still beats an older upload
