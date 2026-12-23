// Phone app: Slate, Players, Build, Results, Review, Settings.
import {
  SETTING_FIELDS, loadSettings, saveSettings, resetSettings, loadEdits, saveEdits, emptyEdits,
  loadResults, saveResults, toggleLock, toggleExclude, setOverride, effectivePlayers,
} from "./state.js";
import { SLOTS } from "./optimizer/rules.js";
import { toDkUploadCsv, lineupIdsText } from "./optimizer/csv.js";
import { reviewHtml, loadReviewIndex, loadReview, loadLessons } from "./review.js";

const $ = (sel, root = document) => root.querySelector(sel);
const view = $("#view");
const sheet = $("#sheet");

const S = {
  slate: null,
  settings: null,
  edits: emptyEdits(),
  results: null,
  filters: { q: "", pos: "ALL", sort: "proj", showOut: false, game: null, flag: null },
  build: { running: false, done: 0, total: 0, error: null },
  loadError: null,
  review: { index: null, doc: null, lessons: null, error: null, loading: false },
};

// ---------------------------------------------------------------- helpers

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const money = (n) => "$" + Number(n).toLocaleString("en-US");
const pctText = (n) => (n === null || n === undefined ? "–" : n < 1 && n > 0 ? "<1%" : `${Math.round(n)}%`);
const pts = (n) => (n === null || n === undefined ? "–" : Number(n).toFixed(1));
const time = (iso) => new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const dayLabel = (ymd) =>
  new Date(ymd + "T12:00:00").toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
const todayYmd = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
function ago(iso) {
  const mins = Math.round((Date.now() - new Date(iso)) / 60000);
  if (mins < 60) return `${Math.max(mins, 0)} min ago`;
  if (mins < 48 * 60) return `${Math.round(mins / 60)} h ago`;
  return `${Math.round(mins / 1440)} days ago`;
}
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (t.hidden = true), 2600);
}
const started = (iso) => Date.now() >= Date.parse(iso);
const players = () => effectivePlayers(S.slate?.players ?? [], S.edits).map((p) => ({ ...p, started: started(p.lock) }));
const playerMap = () => new Map(players().map((p) => [p.id, p]));
function spreadText(g) {
  if (g.homeSpread === null || g.homeSpread === undefined) return "";
  if (g.homeSpread === 0) return "Pick'em";
  return g.homeSpread < 0 ? `${g.home} −${Math.abs(g.homeSpread)}` : `${g.away} −${Math.abs(g.homeSpread)}`;
}
function setEdits(next) {
  S.edits = next;
  saveEdits(S.slate.slateDate, next);
}

function offlineNotice() {
  if (navigator.onLine) return "";
  return `<div class="card notice">You're offline. Showing the last slate saved on this phone (updated ${esc(ago(S.slate.generatedAt))}). Building lineups still works.</div>`;
}

// ---------------------------------------------------------------- loading

async function loadSlate() {
  try {
    const r = await fetch("data/slate_latest.json", { cache: "no-cache" });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    S.slate = await r.json();
  } catch (e) {
    S.loadError = String(e.message || e);
    return;
  }
  S.settings = loadSettings(S.slate.defaults);
  S.edits = loadEdits(S.slate.slateDate);
  S.results = loadResults(S.slate.slateDate);
}

// ---------------------------------------------------------------- screens

function renderSlate() {
  const sl = S.slate;
  const ps = sl.players;
  const out = ps.filter((p) => p.status === "OUT").length;
  const q = ps.filter((p) => p.status === "Q").length;
  const unmatched = ps.filter((p) => !p.matched).length;
  const noLine = sl.games.filter((g) => g.total === null).length;
  const stale = sl.slateDate < todayYmd();
  const nStarted = sl.games.filter((g) => started(g.lock)).length;
  const hoursOld = (Date.now() - Date.parse(sl.generatedAt)) / 3.6e6;
  // Within 2 hours of the next tip-off with an update more than 45 minutes old: suggest a fresh run.
  const nextLock = Math.min(...sl.games.filter((g) => !started(g.lock)).map((g) => Date.parse(g.lock)));
  const lateNews = !stale && nextLock - Date.now() < 2 * 3.6e6 && hoursOld > 0.75;
  return `
    ${offlineNotice()}
    ${stale ? `<div class="card notice">This is the ${esc(dayLabel(sl.slateDate))} slate. Today's hasn't been published yet; it usually appears after about 9:15 AM Central. If it's late, run the Pipeline on GitHub (Actions → Pipeline → Run workflow).</div>` : ""}
    ${!stale && nStarted === sl.games.length ? `<div class="card notice">All games on this slate have started. The next slate appears tomorrow morning.</div>` : ""}
    ${!stale && nStarted > 0 && nStarted < sl.games.length ? `<div class="card notice">${nStarted} of ${sl.games.length} games have started. Their players are left out of new builds automatically.</div>` : ""}
    ${!stale && !lateNews && hoursOld > 10 ? `<div class="card notice">Projections are ${Math.round(hoursOld)} hours old, so late injury news and line moves may be missing.</div>` : ""}
    ${lateNews ? `<div class="card notice">Games start soon and the last update was ${esc(ago(sl.generatedAt))}. For the latest injury news, <a href="https://github.com/csorcic/nba_dfs_optimizer/actions/workflows/pipeline.yml" target="_blank" rel="noopener">open Pipeline on GitHub</a> and tap Run workflow. It takes about 3 minutes.</div>` : ""}
    ${noLine ? `<div class="card notice">${noLine} game${noLine > 1 ? "s have" : " has"} no betting line yet, so those players aren't adjusted for Vegas. Sportsbooks usually post them by the afternoon update.</div>` : ""}
    <h2>${esc(dayLabel(sl.slateDate))} · ${sl.games.length} games</h2>
    <p class="muted small">Projections updated ${esc(time(sl.generatedAt))} (${esc(ago(sl.generatedAt))}) · DK contest group ${esc(sl.draftGroupId)}</p>
    <p class="muted small">${sl.injuriesAt ? `Injury news checked ${esc(time(sl.injuriesAt))} (${esc(ago(sl.injuriesAt))})` : "Injury news not checked: OUT and Q come from your DraftKings file only"}</p>
    <div class="stats">
      <div class="stat"><b>${ps.length}</b><span>players</span></div>
      <div class="stat" data-flag="OUT" role="button"><b>${out}</b><span>OUT ›</span></div>
      <div class="stat" data-flag="Q" role="button"><b>${q}</b><span>questionable ›</span></div>
      <div class="stat" data-flag="nodata" role="button"><b>${unmatched}</b><span>no stats match ›</span></div>
    </div>
    <h2>Games</h2>
    ${sl.games.map((g) => `
      <div class="card game" data-game="${esc(g.game)}" role="button" tabindex="0">
        <span class="teams">${esc(g.away)} @ ${esc(g.home)}</span>
        <span class="lock">${started(g.lock) ? "Started" : esc(time(g.lock))}</span>
        <span class="line">${g.total === null ? "No line yet" : `Total ${g.total} · ${esc(spreadText(g))}`}</span>
        <span class="line" style="text-align:right">${g.total === null ? "" : `${esc(g.away)} ${g.awayTotal} · ${esc(g.home)} ${g.homeTotal}`}</span>
      </div>`).join("")}
    <p class="muted small">Tap a game, or a number above, to see those players.</p>`;
}

const SORTS = {
  proj: { label: "Projection", fn: (a, b) => b.proj - a.proj },
  value: { label: "Value", fn: (a, b) => b.value - a.value },
  salary: { label: "Salary", fn: (a, b) => b.salary - a.salary },
  ceiling: { label: "Ceiling", fn: (a, b) => (b.ceiling ?? 0) - (a.ceiling ?? 0) },
  own: { label: "Ownership", fn: (a, b) => (b.own ?? 0) - (a.own ?? 0) },
  name: { label: "Name", fn: (a, b) => a.name.localeCompare(b.name) },
};

function badges(p) {
  let b = "";
  if (p.status === "OUT") b += `<span class="badge out">OUT</span>`;
  if (p.status === "Q") b += `<span class="badge q">Q</span>`;
  if (p.locked) b += `<span class="badge lock">LOCK</span>`;
  if (p.excluded) b += `<span class="badge">EXCL</span>`;
  if (p.edited) b += `<span class="badge edit">EDIT</span>`;
  if (!p.matched) b += `<span class="badge nodata" title="No ESPN stats; using DK average">NO DATA</span>`;
  if (p.started) b += `<span class="badge">STARTED</span>`;
  return b;
}

function filteredPlayers() {
  const f = S.filters;
  const q = f.q.trim().toLowerCase();
  return players()
    .filter((p) => f.showOut || f.flag === "OUT" || p.status !== "OUT" || p.locked)
    .filter((p) => !f.flag || (f.flag === "nodata" ? !p.matched : p.status === f.flag))
    .filter((p) => f.pos === "ALL" || p.slots.includes(f.pos))
    .filter((p) => !f.game || p.game === f.game)
    .filter((p) => !q || p.name.toLowerCase().includes(q) || p.team.toLowerCase() === q)
    .sort(SORTS[f.sort].fn);
}

function renderPlayers() {
  const f = S.filters;
  const list = filteredPlayers();
  return `
    <div class="controls">
      <input class="search" id="q" type="search" placeholder="Search name or team" value="${esc(f.q)}" autocomplete="off">
      <div class="chips">
        ${["ALL", "PG", "SG", "SF", "PF", "C"].map((pos) =>
          `<button class="chip" data-pos="${pos}" aria-pressed="${f.pos === pos}">${pos === "ALL" ? "All" : pos}</button>`).join("")}
        <select class="chip" id="sort" aria-label="Sort by">
          ${Object.entries(SORTS).map(([k, s]) => `<option value="${k}" ${f.sort === k ? "selected" : ""}>${s.label}</option>`).join("")}
        </select>
        <button class="chip" id="showOut" aria-pressed="${f.showOut}">Show OUT</button>
        ${f.game ? `<button class="chip" id="clearGame" aria-pressed="true">${esc(f.game)} ✕</button>` : ""}
        ${f.flag ? `<button class="chip" id="clearFlag" aria-pressed="true">${f.flag === "nodata" ? "No stats match" : f.flag} ✕</button>` : ""}
      </div>
    </div>
    <div id="plistWrap">${playerListHtml(list)}</div>`;
}

function playerListHtml(list) {
  return `
    <p class="muted small">${list.length} player${list.length === 1 ? "" : "s"} · tap one to lock, exclude or edit</p>
    <ul class="plist">
      ${list.map((p) => `
        <li class="prow ${p.status === "OUT" || p.started ? "out" : ""} ${p.excluded ? "excluded" : ""}" data-id="${esc(p.id)}">
          <span><span class="pname">${esc(p.name)}</span>${badges(p)}</span>
          <span class="pproj num">${pts(p.proj)}</span>
          <span class="pmeta">${esc(p.team)} vs ${esc(p.opp)} · ${esc(p.pos)} · ${p.minutesShown ?? "–"} min${p.bump >= 1 ? ` <span class="badge bump">+${p.bump} min</span>` : ""}</span>
          <span class="psal num">${money(p.salary)} · ${p.value.toFixed(1)}x · ${pctText(p.own)}</span>
        </li>`).join("")}
    </ul>
    ${list.length ? "" : `<p class="empty">No players match.</p>`}`;
}

function openPlayer(id) {
  const p = playerMap().get(id);
  if (!p) return;
  const projOv = S.edits.proj[id];
  const minOv = S.edits.minutes[id];
  sheet.innerHTML = `
    <button class="close" aria-label="Close" data-close>✕</button>
    <h3>${esc(p.name)}${badges(p)}</h3>
    <p class="muted">${esc(p.team)} vs ${esc(p.opp)} · ${esc(p.slots.filter((s) => s !== "UTIL").join("/"))} · ${money(p.salary)} · locks ${esc(time(p.lock))}</p>
    ${!p.matched ? `<div class="card notice small">No ESPN stats found for this player, so the projection is DraftKings' season average.</div>` : ""}
    ${p.injury ? `<div class="card notice small">ESPN injury list: ${esc(p.injury)}${p.injuryAt ? `, updated ${esc(ago(p.injuryAt))}` : ""}.</div>` : ""}
    ${p.started ? `<div class="card notice small">This game has started, so DraftKings won't accept him in new lineups.</div>` : ""}
    <p class="muted small">${p.teamTotal ? `Vegas: ${esc(p.team)} expected to score ${p.teamTotal}.` : "No Vegas line yet for this game."}${p.games ? ` ${p.games} games played this season.` : ""}</p>
    <div class="stats">
      <div class="stat"><b>${pts(p.proj)}</b><span>projection</span></div>
      <div class="stat"><b>${pts(p.floor)}</b><span>floor</span></div>
      <div class="stat"><b>${pts(p.ceiling)}</b><span>ceiling</span></div>
      <div class="stat"><b>${p.minutesShown ?? "–"}</b><span>minutes${p.bump >= 1 ? ` (+${p.bump})` : ""}</span></div>
      <div class="stat"><b>${p.value.toFixed(2)}</b><span>pts per $1K</span></div>
      <div class="stat"><b>${pts(p.dkAvg)}</b><span>DK avg</span></div>
      <div class="stat"><b>${pctText(p.own)}</b><span>est. owned</span></div>
    </div>
    <div class="btns" style="margin-top:12px">
      <button class="btn" data-act="lock" aria-pressed="${p.locked}">${p.locked ? "Locked" : "Lock"}</button>
      <button class="btn danger" data-act="exclude" aria-pressed="${p.excluded}">${p.excluded ? "Excluded" : "Exclude"}</button>
    </div>
    <div class="field">
      <label for="ovProj">My projection</label>
      <input id="ovProj" type="number" inputmode="decimal" step="0.5" min="0" placeholder="${pts(p.baseProj)}" value="${projOv ?? ""}">
      <span class="help">Replaces our projection. Leave blank to use ours (${pts(p.baseProj)}).</span>
    </div>
    <div class="field">
      <label for="ovMin">My minutes</label>
      <input id="ovMin" type="number" inputmode="decimal" step="1" min="0" max="48" placeholder="${p.minutes ?? ""}" value="${minOv ?? ""}">
      <span class="help">Scales the projection by your minutes ÷ ours (${p.minutes ?? "–"}). A projection above overrides this.</span>
    </div>
    <div class="field">
      <label>Tournament exposure %</label>
      <span class="row" style="gap:6px">
        <input id="expMin" type="number" inputmode="numeric" min="0" max="100" step="5" placeholder="min" value="${p.expMin ?? ""}" aria-label="Minimum exposure percent" style="width:72px">
        <input id="expMax" type="number" inputmode="numeric" min="0" max="100" step="5" placeholder="max" value="${p.expMax ?? ""}" aria-label="Maximum exposure percent" style="width:72px">
      </span>
      <span class="help">Tournament mode only: at least / at most this percent of lineups. Blank = the global max (${S.settings.gpp_max_exposure_pct}%).</span>
    </div>
    <div class="btns" style="margin-top:12px">
      <button class="btn" data-act="reset" ${p.edited || p.locked || p.excluded || p.expMin !== undefined || p.expMax !== undefined ? "" : "disabled"}>Reset this player</button>
      <button class="btn primary" data-close>Done</button>
    </div>`;
  sheet.dataset.id = id;
  if (!sheet.open) sheet.showModal();
}

function fieldHtml(f, value, idPrefix = "opt_") {
  return `
    <div class="field">
      <label for="${idPrefix}${f.key}">${esc(f.label)}</label>
      <input id="${idPrefix}${f.key}" data-key="${f.key}" type="number" inputmode="decimal" min="${f.min}" max="${f.max}" step="${f.step}" value="${value}">
      <span class="help">${esc(f.help)}</span>
    </div>`;
}

function stackGames() {
  // The highest-total games (all games if no totals yet).
  const gs = [...S.slate.games].filter((g) => g.total !== null).sort((a, b) => b.total - a.total);
  return (gs.length ? gs : S.slate.games).slice(0, S.settings.stack_top_games).map((g) => g.game);
}

function renderBuild() {
  const st = S.settings;
  const b = S.build;
  const mode = st.build_mode === "gpp" ? "gpp" : "cash";
  const n = mode === "gpp" ? st.gpp_lineups : st.cash_lineups;
  const ps = players();
  const locked = ps.filter((p) => p.locked).length;
  const excluded = ps.filter((p) => p.excluded).length;
  const edited = ps.filter((p) => p.edited).length;
  const exp = ps.filter((p) => p.expMin !== undefined || p.expMax !== undefined).length;
  const fields = SETTING_FIELDS.filter((f) => f.mode === mode)
    .filter((f) => !(f.key.endsWith("min_unique") && n === 1))
    .filter((f) => f.key !== "stack_top_games" || st.stack_min_players >= 2);
  return `
    <h2>Mode</h2>
    <div class="seg">
      <button data-mode="cash" aria-pressed="${mode === "cash"}">Cash</button>
      <button data-mode="gpp" aria-pressed="${mode === "gpp"}">Tournament</button>
    </div>
    <p class="muted small">${mode === "cash"
      ? "Cash: the highest-projected lineups. Best for 50/50s and double-ups."
      : "Tournament: varied lineups with upside, fading popular players. Best for GPPs."}</p>
    <h2>Options</h2>
    ${fields.map((f) => fieldHtml(f, st[f.key])).join("")}
    ${mode === "gpp" && st.stack_min_players >= 2 ? `
      <div class="field">
        <label for="bringBack">Bring-back</label>
        <input id="bringBack" type="checkbox" ${st.stack_bring_back ? "checked" : ""} style="width:24px;height:24px">
        <span class="help">Also require a player from the other team in the stacked game. Stack games now: ${esc(stackGames().join(", "))}.</span>
      </div>` : ""}
    <div class="field">
      <label for="excludeQ">Avoid questionable (Q) players</label>
      <input id="excludeQ" type="checkbox" ${st.exclude_q ? "checked" : ""} style="width:24px;height:24px">
      <span class="help">Leaves out players listed Q (${ps.filter((p) => p.status === "Q").length} today) unless you lock them.</span>
    </div>
    ${ps.some((p) => p.started) ? `<div class="card notice small">${new Set(ps.filter((p) => p.started).map((p) => p.game)).size} game(s) have started; their players are left out because DraftKings won't accept them.</div>` : ""}
    <p class="muted small">Your edits: ${locked} locked · ${excluded} excluded · ${edited} edited${mode === "gpp" ? ` · ${exp} with exposure limits` : ""}. <a href="#players">Change</a></p>
    <button class="btn primary big" id="buildBtn" ${b.running ? "disabled" : ""}>${b.running ? `Building… ${b.done}/${b.total}` : `Build ${n} lineup${n > 1 ? "s" : ""}`}</button>
    <div class="progress" ${b.running ? "" : "hidden"}><div style="width:${b.total ? (100 * b.done) / b.total : 5}%"></div></div>
    ${b.running ? `<button class="btn" id="stopBtn" style="width:100%;margin-top:8px">Stop and keep lineups built so far</button>` : ""}
    ${b.error ? `<div class="card notice bad" style="margin-top:12px">${esc(b.error)}</div>` : ""}`;
}

function renderResults() {
  const r = S.results;
  if (!r) return `<p class="empty">No lineups yet. Go to <a href="#build">Build</a>.</p>`;
  const map = new Map((S.slate.players ?? []).map((p) => [p.id, p]));
  const n = r.lineups.length;
  return `
    ${r.stopReason ? `<div class="card notice">${esc(r.stopReason)}</div>` : ""}
    ${(r.warnings || []).map((w) => `<div class="card notice">${esc(w)}</div>`).join("")}
    <p class="muted small">${n} lineup${n === 1 ? "" : "s"} · built ${esc(time(r.builtAt))} in ${r.seconds}s${r.editsChanged ? " · <b>edits changed since this build</b>" : ""}</p>
    ${n ? `<div class="btns" style="margin-bottom:12px">
      <button class="btn primary" id="dlCsv">Download CSV</button>
      ${navigator.canShare ? `<button class="btn" id="shareCsv">Share</button>` : ""}
      <button class="btn" id="copyIds">Copy IDs</button>
    </div>` : ""}
    ${r.lineups.map((lu, i) => `
      <div class="card lineup">
        <div class="head"><span>#${i + 1}</span><span class="num">${pts(lu.proj)} pts · ${money(lu.salary)}</span></div>
        ${r.mode === "gpp" ? `<div class="muted small num" style="margin-bottom:4px">Ceiling ${pts(lu.ceiling)} · total ownership ${Math.round(lu.own)}%</div>` : ""}
        <table>${lu.ids.map((id, k) => {
          const p = map.get(id) || { name: id, team: "", salary: 0 };
          const lock = S.edits.locks.includes(id) ? ` <span class="badge lock">LOCK</span>` : "";
          return `<tr><td class="slot">${SLOTS[k]}</td><td>${esc(p.name)} <span class="muted small">${esc(p.team)}</span>${lock}</td>
            <td class="r num muted">${money(p.salary)}</td><td class="r num" style="width:52px">${pts(lu.projs?.[k])}</td></tr>`;
        }).join("")}</table>
      </div>`).join("")}
    ${n > 1 ? `<h2>Exposure</h2><div class="card"><table style="width:100%">${r.exposure.map((e) =>
      `<tr><td>${esc(e.name)}</td><td class="r num muted">${e.count}/${n}</td><td class="r num" style="width:52px">${Math.round(e.pct)}%</td>${r.mode === "gpp" ? `<td class="r num muted" style="width:64px">${pctText(e.own)} est</td>` : ""}</tr>`).join("")}</table>
      ${r.mode === "gpp" ? `<p class="muted small">Left: share of your lineups. Right: estimated share of the field.</p>` : ""}</div>` : ""}`;
}

function renderSettings() {
  const st = S.settings;
  const d = { ...S.slate.defaults };
  const group = (mode) => SETTING_FIELDS.filter((f) => f.mode === mode)
    .map((f) => fieldHtml({ ...f, help: `${f.help} Default ${d[f.key] ?? "–"}.` }, st[f.key], "set_")).join("");
  return `
    <h2>Cash</h2>
    ${group("cash")}
    <h2>Tournament</h2>
    ${group("gpp")}
    <div class="btns" style="margin-top:12px">
      <button class="btn" id="resetSettings">Reset to defaults</button>
      <button class="btn" id="clearEdits">Clear today's edits</button>
    </div>
    <h2>Help</h2>
    <div class="card small">
      <p><b>Projection</b>: expected DraftKings points = projected minutes × fantasy points per minute × a Vegas adjustment.</p>
      <p><b>Floor / Ceiling</b>: a bad night and a great night (about 1 game in 10 lands below the floor, 1 in 10 above the ceiling).</p>
      <p><b>Value (x)</b>: projected points per $1,000 of salary. 5x and up is strong.</p>
      <p><b>+min</b> (green): extra minutes because a teammate is OUT.</p>
      <p><b>Est. owned %</b>: our guess at how many DraftKings entries will use him. It's a formula, not real contest data.</p>
      <p><b>Badges</b>: OUT and Q come from DraftKings. NO DATA = no ESPN stats (rookie or name mismatch), so DK's average is used. STARTED = game already underway. LOCK / EXCL / EDIT are your changes.</p>
      <p><b>Uploading</b>: Results → Download CSV (or Share). On DraftKings: Lineups → Upload Lineups → choose the file. The file holds player IDs, which is what DraftKings requires.</p>
      <p style="margin-bottom:0"><b>Updates</b>: projections refresh around 9:15 AM and 4 PM Central (GitHub sometimes runs late). Your edits stay on this phone until the next slate.</p>
    </div>
    <h2>About</h2>
    <p class="muted small">Salary file ${esc(S.slate.salaryFile)}. Projections, ownership estimates, lines and settings defaults come from the daily pipeline;
      your edits stay on this phone and reset each slate. Ownership is an estimate from a simple formula, not real contest data. Version __VERSION__.</p>`;
}

// ---------------------------------------------------------------- build

let worker = null;
function getWorker() {
  if (!worker) {
    worker = new Worker(new URL("./worker.js?v=__VERSION__", import.meta.url), { type: "module" });
    worker.onmessage = onWorkerMessage;
    worker.onerror = (e) => {
      S.build = { running: false, done: 0, total: 0, error: `The lineup builder crashed: ${e.message || "unknown error"}` };
      worker = null;
      render();
    };
  }
  return worker;
}

let buildSnapshot = null;
function startBuild() {
  const st = S.settings;
  const gpp = st.build_mode === "gpp";
  const pct = (v) => (v === undefined ? undefined : v / 100);
  const playerExposure = {};
  for (const id of new Set([...Object.keys(S.edits.expMin || {}), ...Object.keys(S.edits.expMax || {})])) {
    playerExposure[id] = { min: pct(S.edits.expMin?.[id]), max: pct(S.edits.expMax?.[id]) };
  }
  const options = gpp
    ? {
        mode: "gpp",
        count: st.gpp_lineups,
        minUnique: st.gpp_min_unique,
        maxExposure: st.gpp_max_exposure_pct / 100,
        playerExposure,
        randomness: st.gpp_randomness,
        ceilingWeight: st.gpp_ceiling_weight,
        ownershipPenalty: st.gpp_ownership_penalty,
        stack: st.stack_min_players >= 2 ? { minPlayers: st.stack_min_players, bringBack: st.stack_bring_back, games: stackGames() } : null,
      }
    : { mode: "cash", count: st.cash_lineups, minUnique: st.cash_min_unique, floorWeight: st.cash_floor_weight };
  const all = players();
  // Games that have started can't be entered; Q players are optional to avoid.
  const startedIds = all.filter((p) => p.started).map((p) => p.id);
  const qIds = st.exclude_q ? all.filter((p) => p.status === "Q" && !p.locked).map((p) => p.id) : [];
  const lockedStarted = all.filter((p) => p.started && p.locked).map((p) => p.name);
  options.locks = S.edits.locks.filter((id) => !startedIds.includes(id));
  options.excludes = [...new Set([...S.edits.excludes, ...startedIds, ...qIds])];
  // Overrides are already folded into the players' projections.
  const ps = all.map(({ id, name, team, opp, game, salary, slots, proj, floor, ceiling, sd, own, status }) =>
    ({ id, name, team, opp, game, salary, slots, proj, floor, ceiling, sd, own, status }));
  buildSnapshot = {
    edits: JSON.stringify(S.edits), projs: new Map(ps.map((p) => [p.id, p.proj])), byId: new Map(ps.map((p) => [p.id, p])),
    mode: options.mode, count: options.count, lineups: [], t0: performance.now(),
    notes: lockedStarted.length ? [`Unlocked ${lockedStarted.join(", ")}: their game has started.`] : [],
  };
  S.build = { running: true, done: 0, total: options.count, error: null };
  render();
  getWorker().postMessage({ type: "build", players: ps, options });
}

function onWorkerMessage(e) {
  const m = e.data;
  if (m.type === "progress") {
    S.build.done = m.done;
    if (m.lineup) buildSnapshot.lineups.push(m.lineup);
    const bar = $(".progress > div");
    if (bar) bar.style.width = `${(100 * m.done) / m.total}%`;
    const btn = $("#buildBtn");
    if (btn) btn.textContent = `Building… ${m.done}/${m.total}`;
    return;
  }
  if (m.type === "error") {
    S.build = { running: false, done: 0, total: 0, error: m.message };
    render();
    return;
  }
  if (m.type === "done") {
    const r = m.result;
    S.build = { running: false, done: 0, total: 0, error: r.lineups.length ? null : r.stopReason };
    if (!r.lineups.length) return render();
    finishBuild({ ...r, warnings: [...buildSnapshot.notes, ...(r.warnings || [])] });
  }
}

function finishBuild(r) {
  S.results = {
    ...r,
    builtAt: new Date().toISOString(),
    edits: buildSnapshot.edits,
    lineups: r.lineups.map((l) => ({ ...l, projs: l.ids.map((id) => buildSnapshot.projs.get(id)) })),
  };
  saveResults(S.slate.slateDate, S.results);
  if (location.hash === "#results") render();
  else location.hash = "#results";
}

/** Stop a long build: end the worker and keep the lineups finished so far. */
function stopBuild() {
  if (!S.build.running) return;
  worker?.terminate();
  worker = null;
  const lineups = buildSnapshot.lineups;
  S.build = { running: false, done: 0, total: 0, error: lineups.length ? null : "Stopped before any lineup was finished." };
  if (!lineups.length) return render();
  const counts = new Map();
  lineups.forEach((l) => l.ids.forEach((id) => counts.set(id, (counts.get(id) ?? 0) + 1)));
  const exposure = [...counts].map(([id, count]) => {
    const p = buildSnapshot.byId.get(id);
    return { id, name: p?.name ?? id, count, pct: (100 * count) / lineups.length, own: p?.own ?? null };
  }).sort((a, b) => b.count - a.count);
  finishBuild({
    lineups, exposure, mode: buildSnapshot.mode, warnings: buildSnapshot.notes,
    stopReason: `Stopped after ${lineups.length} of ${buildSnapshot.count} lineups.`,
    seconds: Math.round((performance.now() - buildSnapshot.t0) / 100) / 10,
  });
}

// ---------------------------------------------------------------- export

function csvFile() {
  const csv = toDkUploadCsv(S.results.lineups.map((l) => l.ids));
  const name = `DK_NBA_${S.slate.slateDate}_${S.results.lineups.length}lineups.csv`;
  return { csv, name };
}
function downloadCsv() {
  const { csv, name } = csvFile();
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  toast("CSV downloaded. Upload it on DraftKings: Lineups → Upload Lineups.");
}
async function shareCsv() {
  const { csv, name } = csvFile();
  const file = new File([csv], name, { type: "text/csv" });
  try {
    if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: name });
    else downloadCsv();
  } catch (e) {
    if (e.name !== "AbortError") toast("Couldn't share; try Download instead.");
  }
}
async function copyIds() {
  try {
    await navigator.clipboard.writeText(lineupIdsText(S.results.lineups.map((l) => l.ids)));
    toast("Player IDs copied.");
  } catch {
    toast("Couldn't copy on this browser.");
  }
}

// ---------------------------------------------------------------- render + events

// ---------------------------------------------------------------- review

function renderReview() {
  if (!S.review.index && !S.review.loading && !S.review.error) openReview();
  return reviewHtml(S.review, { esc, money, pts, dayLabel });
}

async function openReview(date) {
  const R = S.review;
  R.loading = true;
  try {
    if (!R.index) {
      R.index = await loadReviewIndex();
      if (R.index.lessons) loadLessons().then((l) => { R.lessons = l; if (currentView() === "review") render(); });
    }
    const pick = date || R.index.dates[0]?.date;
    R.doc = pick ? await loadReview(pick) : null;
    R.error = null;
  } catch (e) {
    R.error = String(e.message || e);
  }
  R.loading = false;
  if (currentView() === "review") render();
}

const SCREENS = { slate: renderSlate, players: renderPlayers, build: renderBuild, results: renderResults, review: renderReview, settings: renderSettings };

function currentView() {
  const v = location.hash.slice(1);
  return SCREENS[v] ? v : "slate";
}

function render() {
  const v = currentView();
  document.querySelectorAll(".tabs a").forEach((a) => a.classList.toggle("active", a.dataset.view === v));
  if (v === "review") {
    // The review doesn't need today's slate, so it works even when the slate didn't load.
    view.innerHTML = renderReview();
    return;
  }
  if (S.loadError) {
    view.innerHTML = `<div class="card notice bad">Couldn't load the slate (${esc(S.loadError)}). Check your connection and pull down to refresh.</div>`;
    return;
  }
  if (!S.slate) return;
  $("#subtitle").textContent = `${dayLabel(S.slate.slateDate)} · ${S.slate.games.length} games`;
  if (S.results) S.results.editsChanged = S.results.edits !== JSON.stringify(S.edits);
  const keepScroll = v === "players" ? window.scrollY : 0;
  view.innerHTML = SCREENS[v]();
  if (v === "players") window.scrollTo(0, keepScroll);
}

view.addEventListener("click", (e) => {
  const t = e.target.closest("[data-game],[data-id],[data-pos],[data-mode],[data-flag],#showOut,#clearGame,#clearFlag,#stopBtn,#buildBtn,#dlCsv,#shareCsv,#copyIds,#resetSettings,#clearEdits");
  if (!t) return;
  if (t.dataset.mode) {
    S.settings.build_mode = t.dataset.mode;
    saveSettings(S.settings, S.slate.defaults);
    render();
  } else if (t.dataset.flag) {
    S.filters.flag = t.dataset.flag;
    location.hash = "#players";
  } else if (t.dataset.game) {
    S.filters.game = t.dataset.game;
    location.hash = "#players";
  } else if (t.dataset.id) openPlayer(t.dataset.id);
  else if (t.dataset.pos) { S.filters.pos = t.dataset.pos; render(); }
  else if (t.id === "showOut") { S.filters.showOut = !S.filters.showOut; render(); }
  else if (t.id === "clearGame") { S.filters.game = null; render(); }
  else if (t.id === "clearFlag") { S.filters.flag = null; render(); }
  else if (t.id === "stopBtn") stopBuild();
  else if (t.id === "buildBtn") startBuild();
  else if (t.id === "dlCsv") downloadCsv();
  else if (t.id === "shareCsv") shareCsv();
  else if (t.id === "copyIds") copyIds();
  else if (t.id === "resetSettings") {
    resetSettings();
    S.settings = loadSettings(S.slate.defaults);
    render();
    toast("Settings reset to defaults.");
  } else if (t.id === "clearEdits") {
    if (confirm("Clear all locks, excludes and edits for this slate?")) {
      setEdits(emptyEdits());
      render();
      toast("Edits cleared.");
    }
  }
});

view.addEventListener("input", (e) => {
  const t = e.target;
  if (t.id === "q") {
    // Only redraw the list so the search box (and the phone keyboard) stay put.
    S.filters.q = t.value;
    $("#plistWrap").innerHTML = playerListHtml(filteredPlayers());
  }
});

view.addEventListener("change", (e) => {
  const t = e.target;
  if (t.id === "sort") { S.filters.sort = t.value; render(); }
  else if (t.id === "reviewDate") { S.review.doc = null; render(); openReview(t.value); }
  else if (t.id === "excludeQ") {
    S.settings.exclude_q = t.checked;
    saveSettings(S.settings, S.slate.defaults);
    render();
  } else if (t.id === "bringBack") {
    S.settings.stack_bring_back = t.checked;
    saveSettings(S.settings, S.slate.defaults);
  } else if (t.dataset.key) {
    const f = SETTING_FIELDS.find((x) => x.key === t.dataset.key);
    let v = Number(t.value);
    if (f.step >= 1) v = Math.round(v);
    v = Math.min(f.max, Math.max(f.min, v));
    if (Number.isFinite(v)) S.settings[f.key] = v;
    t.value = S.settings[f.key];
    saveSettings(S.settings, S.slate.defaults);
    // Lineup count and stack size change which options are shown.
    if (/lineups|stack_min/.test(f.key) && currentView() === "build") render();
  }
});

sheet.addEventListener("click", (e) => {
  const id = sheet.dataset.id;
  if (e.target === sheet || e.target.closest("[data-close]")) { sheet.close(); return; }
  const act = e.target.closest("[data-act]")?.dataset.act;
  if (!act) return;
  if (act === "lock") setEdits(toggleLock(S.edits, id));
  if (act === "exclude") setEdits(toggleExclude(S.edits, id));
  if (act === "reset") {
    let ed = { ...S.edits, locks: S.edits.locks.filter((x) => x !== id), excludes: S.edits.excludes.filter((x) => x !== id) };
    ed = setOverride(setOverride(ed, "proj", id, ""), "minutes", id, "");
    ed = setOverride(setOverride(ed, "expMin", id, ""), "expMax", id, "");
    setEdits(ed);
  }
  openPlayer(id);
  refreshBehindSheet();
});
sheet.addEventListener("change", (e) => {
  const id = sheet.dataset.id;
  if (e.target.id === "ovProj") setEdits(setOverride(S.edits, "proj", id, e.target.value));
  if (e.target.id === "ovMin") setEdits(setOverride(S.edits, "minutes", id, e.target.value));
  if (e.target.id === "expMin" || e.target.id === "expMax") {
    const v = e.target.value === "" ? "" : Math.min(100, Math.max(0, Math.round(Number(e.target.value))));
    setEdits(setOverride(S.edits, e.target.id, id, v));
  }
  openPlayer(id);
  refreshBehindSheet();
});
// On Players, refresh only the list so the search box isn't replaced while you type.
function refreshBehindSheet() {
  if (currentView() === "players" && $("#plistWrap")) $("#plistWrap").innerHTML = playerListHtml(filteredPlayers());
  else render();
}
sheet.addEventListener("close", refreshBehindSheet);

window.addEventListener("hashchange", () => {
  window.scrollTo(0, 0);
  render();
});

// ---------------------------------------------------------------- start

const hadController = !!navigator.serviceWorker?.controller;
if ("serviceWorker" in navigator && window.isSecureContext) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
  // A new version was deployed and has taken over: reload once to use it (not mid-build).
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloaded || S.build.running || !hadController) return;
    reloaded = true;
    location.reload();
  });
}
window.addEventListener("online", () => render());
window.addEventListener("offline", () => render());
await loadSlate();
render();
if (S.slate) getWorker().postMessage({ type: "warmup" }); // load the solver early
