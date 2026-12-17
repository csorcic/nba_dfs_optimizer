# Salary upload

Upload the DraftKings NBA salary CSV here (the `DKSalaries.csv` file DraftKings gives you).
Steps are in [docs/SETUP.md](../../docs/SETUP.md#8-upload-todays-dk-salaries).

Right after you upload, the **Pipeline** action runs on its own. It checks the file, saves it as
`data/raw/salaries/DKSalaries_NBA_<game date>_<id>.csv`, builds projections and updates the app.

- Uploading again for the same day replaces that day's earlier upload (handy after injury news).
- `rejected/`: files that couldn't be used, each with a `.txt` note saying why.
