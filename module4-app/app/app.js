/* Artistic Intelligence web app.
   Plain JavaScript, no build step. Everything is saved in this browser's localStorage. */
(function () {
  "use strict";

  const KEY = "artistic-intelligence-v1";
  const LEVELS = ["sketch", "study", "masterpiece"];
  const LEVEL_NAME = { sketch: "Sketch", study: "Study", masterpiece: "Masterpiece" };
  const LEVEL_TIME = { sketch: "about 5 minutes", study: "about 30 minutes", masterpiece: "a weekend or longer" };
  const STREAK_FOR_LEVELUP = 30;
  const MAX_TIER = 2;
  const HOURS_PER_DAY = 2; // how much making time the deadline check assumes per day

  /* ---------- helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const uid = () => Math.random().toString(36).slice(2, 10);
  const pad = (n) => String(n).padStart(2, "0");
  const dateStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => dateStr(new Date());
  const parseDate = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parseDate(s); d.setDate(d.getDate() + n); return dateStr(d); };
  const daysBetween = (a, b) => Math.round((parseDate(b) - parseDate(a)) / 86400000);
  const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  const money = (n) => "$" + (Math.round(n * 100) / 100).toFixed(2);
  const hrs = (h) => (h < 1 ? Math.round(h * 60) + " min" : (Math.round(h * 10) / 10) + " hr");
  const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
  const isEdu = (s) => /@[^\s@]+\.edu$/i.test(s.trim());
  const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const fmtDate = (s) => parseDate(s).toLocaleDateString(undefined, { month: "short", day: "numeric" });

  /* ---------- state ---------- */
  const blank = () => ({
    account: null, signedIn: false,
    shelf: [], projects: [], myTasks: [], log: [],
    tier: 1, levelAskAfter: null, shuffle: {}, reported: [],
  });
  let state = load();
  let ui = { tab: "spark", libFilter: "all", openProject: null, importDraft: null };

  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) return Object.assign(blank(), JSON.parse(raw)); } catch (e) { /* storage blocked */ }
    return blank();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (e) { toast("Couldn't save. Your browser storage may be full or blocked."); return false; }
  }

  /* ---------- derived data ---------- */
  function allTasks() {
    const lib = window.AI_LIBRARY.map((t) => ({ ...t, source: t.source || "starter" }));
    const mine = state.myTasks.map((t) => ({ ...t, source: "mine", tier: 1 }));
    return lib.concat(mine);
  }
  function sparkPool(level) {
    return allTasks().filter((t) => t.level === level && t.tier <= state.tier && !state.reported.includes(t.id));
  }
  function todaysPick(level) {
    const pool = sparkPool(level);
    if (!pool.length) return null;
    const n = state.shuffle[today() + level] || 0;
    return pool[hash(today() + level + n) % pool.length];
  }
  function doneDates() { return new Set(state.log.map((e) => e.date)); }
  function streak() {
    const days = doneDates();
    let d = days.has(today()) ? today() : addDays(today(), -1);
    let n = 0;
    while (days.has(d)) { n++; d = addDays(d, -1); }
    return n;
  }
  function shouldAskLevelUp() {
    if (state.tier >= MAX_TIER) return false;
    if (streak() < STREAK_FOR_LEVELUP) return false;
    return !state.levelAskAfter || today() >= state.levelAskAfter;
  }
  function onShelf(name) {
    const n = norm(name);
    if (!n) return false;
    return state.shelf.some((s) => {
      const m = norm(s.name);
      return m.length >= 3 && (n === m || n.includes(m) || m.includes(n));
    });
  }
  function projectStats(p) {
    const open = p.steps.filter((s) => !s.done);
    const lo = open.reduce((a, s) => a + (+s.lo || 0), 0);
    const hi = open.reduce((a, s) => a + (+s.hi || 0), 0);
    const wait = open.reduce((a, s) => a + (+s.wait || 0), 0);
    const need = p.supplies.filter((s) => !onShelf(s.name));
    const cost = need.reduce((a, s) => a + (+s.cost || 0), 0);
    let deadline = null;
    if (p.deadline) {
      const left = daysBetween(today(), p.deadline);
      const perDay = left > 0 ? hi / left : Infinity;
      const status = !open.length ? "done" : left < 0 ? "late" : perDay > HOURS_PER_DAY ? "tight" : "ok";
      deadline = { left, perDay, status };
    }
    return { open, lo, hi, wait, need, cost, deadline, pct: p.steps.length ? Math.round(((p.steps.length - open.length) / p.steps.length) * 100) : 0 };
  }

  /* Reads hours out of a step like "Let it dry 4 hours" or "cure overnight". */
  function parseHours(text) {
    const t = text.toLowerCase();
    if (/overnight/.test(t)) return 12;
    const m = t.match(/(\d+(?:\.\d+)?)\s*(hours?|hrs?|h\b|minutes?|mins?|m\b)/);
    if (!m) return 0;
    const n = parseFloat(m[1]);
    return /^h/.test(m[2]) ? n : n / 60;
  }
  const isWaitStep = (text) => /\b(dry|dries|drying|cure|curing|set|soak|waiting time|wait)\b/i.test(text);

  /* ---------- import: turn a pasted post into a task ---------- */
  function parsePost(text) {
    const lines = text.split(/\r?\n/).map((l) => l.trim());
    const tags = (text.match(/#[a-z0-9_]+/gi) || []).map((t) => t.slice(1).toLowerCase());
    let title = "", mode = null;
    const supplies = [], steps = [];
    const bullet = /^([-*•–·▪︎✔✓]|\d+[.)]|step\s*\d+[:.)]?)\s*/i;
    for (const raw of lines) {
      if (!raw) continue;
      const line = raw.replace(/#[a-z0-9_]+/gi, "").trim();
      if (!line) continue;
      if (/^(what you('ll)? need|you('ll)? need|supplies|materials|ingredients)\b.*:?$/i.test(line)) { mode = "supplies"; continue; }
      if (/^(steps|how to( make)?|instructions|directions|method|tutorial)\b.*:?$/i.test(line)) { mode = "steps"; continue; }
      const isBullet = bullet.test(line);
      const clean = line.replace(bullet, "").trim();
      if (!title && !isBullet && !mode) {
        // Captions run on ("Jar lanterns ✨ easiest glow-up!!"), so keep the part before the first emoji, "!", or "|".
        title = clean.split(/[!|]|\p{Extended_Pictographic}/u)[0].replace(/[^\w\s'&,-]/g, "").replace(/\s+/g, " ").trim();
        continue;
      }
      if (mode === "supplies" && (isBullet || clean.length < 40)) supplies.push(clean);
      else if (mode === "steps") steps.push(clean);
      else if (/^\d+[.)]/.test(line)) steps.push(clean);
      else if (isBullet) supplies.push(clean);
    }
    const timed = steps.reduce((a, s) => a + parseHours(s), 0);
    const waitHrs = steps.filter(isWaitStep).reduce((a, s) => a + parseHours(s), 0);
    const workHrs = Math.max(timed - waitHrs, 0);
    let level, why;
    if (steps.length <= 2 && timed <= 0.2) { level = "sketch"; why = `${steps.length || "no"} step${steps.length === 1 ? "" : "s"}, quick`; }
    else if (timed > 0 ? timed <= 1.5 && steps.length <= 6 : steps.length <= 6) { level = "study"; why = `${steps.length} steps${timed ? ", about " + hrs(timed) + " total" : ""}`; }
    else { level = "masterpiece"; why = `${steps.length} steps${timed ? ", about " + hrs(timed) + " including " + hrs(waitHrs) + " of drying or waiting" : ""}`; }
    const craftGuess = window.AI_CRAFTS.find((c) => tags.some((t) => t.includes(c.toLowerCase().slice(0, 5)))) ||
      window.AI_CRAFTS.find((c) => text.toLowerCase().includes(c.toLowerCase())) || "Upcycling";
    return { title: title || "Imported task", craft: craftGuess, level, why, supplies, steps, mins: Math.round((workHrs + waitHrs) * 60) || (level === "sketch" ? 5 : level === "study" ? 30 : 480) };
  }

  /* ---------- turning a task into a project ---------- */
  function projectFromTask(t) {
    return {
      id: uid(), name: t.title, deadline: "", created: today(),
      supplies: t.supplies.map((name) => ({ id: uid(), name, cost: 0 })),
      steps: t.steps.map((name) => {
        const wait = isWaitStep(name) ? parseHours(name) : 0;
        return { id: uid(), name, lo: wait ? 0.1 : 0.25, hi: wait ? 0.25 : 1, wait, done: false };
      }),
    };
  }

  /* ---------- rendering ---------- */
  const view = $("#view");
  function render() {
    const inApp = state.account && state.signedIn;
    $("#appbar").hidden = !inApp;
    $("#tabbar").hidden = !inApp;
    if (!inApp) { view.innerHTML = state.account ? signInView() : signUpView(); return; }
    document.querySelectorAll(".tabbar button").forEach((b) => { if (b.dataset.tab === ui.tab) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
    const views = { spark: sparkView, projects: projectsView, library: libraryView, shelf: shelfView, notebook: notebookView, import: importView };
    view.innerHTML = views[ui.tab]();
  }
  function go(tab) { ui.tab = tab; render(); window.scrollTo(0, 0); view.focus({ preventScroll: true }); }

  function levelBadge(l) { return `<span class="lvl lvl-${l}">${LEVEL_NAME[l]}</span>`; }
  function sourceLabel(t) {
    if (t.source === "starter") return "Starter library";
    if (t.source === "shared") return "Shared by a user";
    return t.visibility === "shared" ? "Yours · shared" : "Yours · private";
  }
  function taskDetails(t) {
    return `<details><summary>Supplies and steps</summary>
      ${t.supplies.length ? `<p class="small" style="margin-top:8px"><b>Supplies:</b> ${t.supplies.map((s) => `<span class="chip ${onShelf(s) ? "have" : ""}">${onShelf(s) ? "✓ " : ""}${esc(s)}</span>`).join(" ")}</p>` : ""}
      ${t.steps.length ? `<ol class="steps small">${t.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>` : ""}
    </details>`;
  }

  /* Sign up / sign in */
  function signUpView() {
    return `<section class="welcome stack-lg">
      <div class="stack">
        <p class="eyebrow">Crafts · DIY · Making things every day</p>
        <h1>Artistic <i>Intelligence</i></h1>
        <p class="hand">Not that kind of AI.</p>
        <p>A planner for your craft and DIY projects, plus a small creative task every day.</p>
      </div>
      <form class="card" data-form="signup" novalidate>
        <h2 style="margin-bottom:14px">Make your notebook</h2>
        <div class="field">
          <label for="main">Main email</label>
          <input id="main" name="main" type="email" autocomplete="email" required placeholder="you@school.edu">
        </div>
        <div class="field">
          <label for="backup">Backup email</label>
          <input id="backup" name="backup" type="email" required placeholder="a personal email">
          <p class="hint">If your school email stops working after you graduate, sign in with this one. You keep your notebook and your free access.</p>
        </div>
        <div class="field"><p class="price-note" id="priceNote">$4.99 once, keep it. Free with a valid .edu email.</p></div>
        <div class="field">
          <label>What do you like to make?</label>
          <div class="checks">${window.AI_CRAFTS.map((c) => `<label><input type="checkbox" name="crafts" value="${c}"> ${c}</label>`).join("")}</div>
        </div>
        <div class="field">
          <label for="bin">What's in your supply bin? <span class="muted">(optional, one per line)</span></label>
          <textarea id="bin" name="bin" placeholder="acrylic paint&#10;brushes&#10;thread&#10;scissors"></textarea>
        </div>
        <p class="error" id="formError" role="alert"></p>
        <button class="btn btn-ink btn-block" type="submit" style="margin-top:12px">Start making</button>
        <p class="hint" style="text-align:center;margin-top:10px">Prototype: your notebook is saved only in this browser. No emails are sent.</p>
      </form>
    </section>`;
  }
  function signInView() {
    return `<section class="welcome stack-lg">
      <div class="stack"><h1>Artistic <i>Intelligence</i></h1><p class="hand">Welcome back.</p></div>
      <form class="card" data-form="signin" novalidate>
        <div class="field"><label for="email">Main or backup email</label><input id="email" name="email" type="email" required autocomplete="email"></div>
        <p class="hint">School email stopped working? Use your backup email.</p>
        <p class="error" id="formError" role="alert"></p>
        <button class="btn btn-ink btn-block" type="submit" style="margin-top:12px">Sign in</button>
      </form>
    </section>`;
  }

  /* Daily Spark */
  function sparkView() {
    const s = streak();
    const doneToday = state.log.filter((e) => e.date === today());
    const top = state.projects.find((p) => p.steps.some((st) => !st.done));
    const nextStep = top && top.steps.find((st) => !st.done);
    const cards = LEVELS.map((l) => {
      const t = todaysPick(l);
      if (!t) return "";
      const done = doneToday.some((e) => e.taskId === t.id);
      return `<article class="card spark-card ${l} ${done ? "done" : ""}">
        <div class="row between">${levelBadge(l)}<span class="small muted">${LEVEL_TIME[l]}</span></div>
        <h3>${esc(t.title)}</h3>
        <p class="source">${esc(t.craft)} · ${sourceLabel(t)}</p>
        ${taskDetails(t)}
        <div class="row" style="margin-top:12px">
          ${done ? `<span class="chip have">✓ Done today</span>` : `<button class="btn btn-ink btn-sm" data-action="done" data-task="${t.id}">I made it</button>`}
          <button class="btn btn-sm btn-ghost" data-action="shuffle" data-level="${l}">Something else</button>
        </div>
      </article>`;
    }).join("");
    return `<div class="stack-lg">
      <div class="stack">
        <p class="eyebrow">${new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</p>
        <h1>Daily Spark</h1>
        <p class="muted">Pick the one that fits your day.</p>
      </div>
      <div class="streak-bar"><span class="streak-num">${s}</span><span>${s === 1 ? "day" : "days"} in a row you made something${doneToday.length ? "" : `<br><span class="small">Make something today to keep it going.</span>`}</span></div>
      ${shouldAskLevelUp() ? `<div class="card levelup stack">
        <p class="eyebrow">Level-up check-in</p>
        <h3>${s} days in a row. Ready for harder tasks?</h3>
        <p class="small">Nothing changes unless you say so. If you're not ready, we'll ask again in 30 days.</p>
        <div class="row"><button class="btn btn-ink btn-sm" data-action="levelup-yes">Yes, level up</button><button class="btn btn-sm" data-action="levelup-no">Not yet</button></div>
      </div>` : ""}
      <div>${cards}</div>
      ${nextStep ? `<article class="card stack">
        <p class="eyebrow">Or work on a project</p>
        <h3>${esc(nextStep.name)}</h3>
        <p class="small muted">Next step in <b>${esc(top.name)}</b> · ${hrs(+nextStep.lo)}–${hrs(+nextStep.hi)}${+nextStep.wait ? ` · then ${hrs(+nextStep.wait)} waiting` : ""}</p>
        <div class="row"><button class="btn btn-mat btn-sm" data-action="done-step" data-project="${top.id}" data-step="${nextStep.id}">Done</button></div>
      </article>` : ""}
    </div>`;
  }

  /* My Projects */
  function projectsView() {
    const list = state.projects.map((p, i) => projectCard(p, i)).join("");
    return `<div class="stack-lg">
      <div class="stack"><h1>My Projects</h1><p class="muted">Ranked by priority. The top one feeds your Daily Spark.</p></div>
      <div>${list || `<div class="empty">No projects yet. Add one below, or save a task from the Library.</div>`}</div>
      <form class="card stack" data-form="new-project">
        <h3>Add a project</h3>
        <div class="field"><label for="pname">What are you making?</label><input id="pname" name="name" type="text" required placeholder="Painted dresser, Halloween costume…"></div>
        <div class="field"><label for="pdead">Deadline <span class="muted">(optional)</span></label><input id="pdead" name="deadline" type="date"></div>
        <button class="btn btn-ink" type="submit">Add project</button>
      </form>
    </div>`;
  }
  function projectCard(p, i) {
    const st = projectStats(p);
    const open = ui.openProject === p.id;
    const dl = st.deadline;
    const dlChip = !dl ? "" : dl.status === "done" ? `<span class="chip have">Finished</span>`
      : dl.status === "late" ? `<span class="chip need">${-dl.left} days past deadline</span>`
      : dl.status === "tight" ? `<span class="chip warn">Tight: ${dl.left} days left</span>`
      : `<span class="chip have">On track: ${dl.left} days left</span>`;
    return `<article class="card">
      <div class="proj-head">
        <span class="rank">${i + 1}</span>
        <div class="grow">
          <h3>${esc(p.name)}</h3>
          <div class="row small" style="margin-top:4px">${dlChip}<span class="muted">${st.pct}% done</span></div>
        </div>
        <div class="row" style="gap:0">
          <button class="x" data-action="move" data-id="${p.id}" data-dir="-1" aria-label="Move up" ${i === 0 ? "disabled" : ""}>↑</button>
          <button class="x" data-action="move" data-id="${p.id}" data-dir="1" aria-label="Move down" ${i === state.projects.length - 1 ? "disabled" : ""}>↓</button>
        </div>
      </div>
      <div class="stats">
        <div class="stat"><b>${money(st.cost)}</b><span>to buy (${st.need.length})</span></div>
        <div class="stat"><b>${st.open.length ? `${hrs(st.lo)}–${hrs(st.hi)}` : "0"}</b><span>work left</span></div>
        <div class="stat"><b>${hrs(st.wait)}</b><span>drying / waiting</span></div>
      </div>
      ${dl && dl.status !== "done" && dl.left > 0 ? `<p class="small muted" style="margin-top:8px">About ${hrs(dl.perDay)} of work a day to finish on time, plus waiting time.</p>` : ""}
      <button class="btn btn-sm btn-block" style="margin-top:12px" data-action="toggle-project" data-id="${p.id}" aria-expanded="${open}">${open ? "Close" : "Open plan"}</button>
      ${open ? projectDetail(p, st) : ""}
    </article>`;
  }
  function projectDetail(p, st) {
    const supplies = p.supplies.map((s) => {
      const have = onShelf(s.name);
      return `<li class="row between"><span class="grow"><span class="chip ${have ? "have" : "need"}">${have ? "Have ✓" : "Need to buy"}</span> ${esc(s.name)}</span>
        <span class="small">${have ? "" : money(+s.cost || 0)}</span>
        <button class="x" data-action="del-supply" data-project="${p.id}" data-id="${s.id}" aria-label="Remove ${esc(s.name)}">×</button></li>`;
    }).join("");
    const steps = p.steps.map((s) => `<div class="step-row ${s.done ? "done" : ""}">
      <input type="checkbox" data-action="toggle-step" data-project="${p.id}" data-step="${s.id}" ${s.done ? "checked" : ""} aria-label="Done: ${esc(s.name)}">
      <div class="grow"><div class="step-name">${esc(s.name)}</div>
        <div class="small muted">${hrs(+s.lo)}–${hrs(+s.hi)}${+s.wait ? ` · <span class="wait">then ${hrs(+s.wait)} waiting</span>` : ""}</div></div>
      <button class="x" data-action="del-step" data-project="${p.id}" data-id="${s.id}" aria-label="Remove step">×</button>
    </div>`).join("");
    return `<div class="stack-lg" style="margin-top:16px">
      <section>
        <div class="section-head"><h3>Supplies</h3><span class="small muted">checked against your shelf</span></div>
        <ul class="plain">${supplies || `<li class="small muted">No supplies yet.</li>`}</ul>
        <form class="inline-form" data-form="add-supply" data-project="${p.id}">
          <input class="full" name="name" type="text" required placeholder="Supply" aria-label="Supply name">
          <input name="cost" type="number" min="0" step="0.01" placeholder="Cost $" aria-label="Cost in dollars">
          <button class="btn btn-sm" type="submit">Add supply</button>
        </form>
        <p class="hint">Tip: check thrift stores and your scrap bin before buying new.</p>
      </section>
      <section>
        <div class="section-head"><h3>Steps</h3><span class="small muted">time ranges, in hours</span></div>
        ${steps || `<p class="small muted">No steps yet.</p>`}
        <form class="inline-form" data-form="add-step" data-project="${p.id}">
          <input class="full" name="name" type="text" required placeholder="Step, e.g. Prime the dresser" aria-label="Step">
          <input name="lo" type="number" min="0" step="0.25" placeholder="Min hrs" aria-label="Minimum hours">
          <input name="hi" type="number" min="0" step="0.25" placeholder="Max hrs" aria-label="Maximum hours">
          <input name="wait" type="number" min="0" step="0.5" placeholder="Drying hrs" aria-label="Drying or waiting hours">
          <button class="btn btn-sm" type="submit">Add step</button>
        </form>
      </section>
      <section class="row">
        <label class="grow" style="margin:0">Deadline <input type="date" value="${esc(p.deadline)}" data-action="set-deadline" data-project="${p.id}"></label>
      </section>
      <button class="btn btn-sm btn-ghost" style="color:var(--splat)" data-action="del-project" data-id="${p.id}">Delete project</button>
    </div>`;
  }

  /* Library */
  function libraryView() {
    const f = ui.libFilter;
    const tasks = allTasks().filter((t) => !state.reported.includes(t.id) && (f === "all" || (f === "mine" ? t.source === "mine" : t.level === f)));
    const filters = [["all", "All"], ["sketch", "Sketch"], ["study", "Study"], ["masterpiece", "Masterpiece"], ["mine", "My tasks"]]
      .map(([k, n]) => `<button data-action="filter" data-f="${k}" aria-pressed="${f === k}">${n}</button>`).join("");
    const cards = tasks.map((t) => `<article class="card stack">
      <div class="row between">${levelBadge(t.level)}<span class="source">${sourceLabel(t)}</span></div>
      <h3>${esc(t.title)}</h3>
      <p class="small muted">${esc(t.craft)}${t.tier > 1 ? " · unlocked by leveling up" : ""}${t.tier > state.tier ? " (locked)" : ""}</p>
      ${taskDetails(t)}
      <div class="row">
        <button class="btn btn-sm btn-ink" data-action="done" data-task="${t.id}">I made it</button>
        <button class="btn btn-sm" data-action="to-project" data-task="${t.id}">Save to My Projects</button>
        ${t.source === "mine" ? `<button class="btn btn-sm btn-ghost" data-action="toggle-vis" data-task="${t.id}">Make ${t.visibility === "shared" ? "private" : "shared"}</button>
          <button class="x" data-action="del-task" data-task="${t.id}" aria-label="Delete task">×</button>` : ""}
        ${t.source === "shared" ? `<button class="btn btn-sm btn-ghost" data-action="report" data-task="${t.id}">Report</button>` : ""}
      </div>
    </article>`).join("");
    return `<div class="stack-lg">
      <div class="stack"><h1>Library</h1><p class="muted">Starter tasks, tasks other people shared, and the ones you saved. No feed, no likes, no ads.</p></div>
      <button class="btn btn-mat btn-block" data-action="go" data-tab="import">+ Import a post from social media</button>
      <div><div class="filters" role="group" aria-label="Filter tasks">${filters}</div>
      ${cards || `<div class="empty">Nothing here yet. Import a post to make your first task.</div>`}</div>
    </div>`;
  }

  /* Import */
  function importView() {
    const d = ui.importDraft;
    return `<div class="stack-lg">
      <div class="stack">
        <button class="btn btn-sm btn-ghost" data-action="go" data-tab="library" style="padding-left:0">← Library</button>
        <h1>Import a post</h1>
        <p class="muted">Paste a craft post's caption. Artistic Intelligence pulls out the supplies and steps and turns it into a task.</p>
        <p class="demo-flag">Prototype: paste the text. The real app would read the post from your phone's share button.</p>
      </div>
      <form class="card stack" data-form="read-post">
        <label for="post">Post text</label>
        <textarea id="post" name="post" rows="9" placeholder="Paste a TikTok, Instagram, or Pinterest caption…">${esc(d ? d.raw : "")}</textarea>
        <div class="row"><button class="btn btn-ink" type="submit">Read the post</button><button class="btn btn-sm btn-ghost" type="button" data-action="sample-post">Try a sample post</button></div>
      </form>
      ${d ? importReview(d) : ""}
    </div>`;
  }
  function importReview(d) {
    const seg = (name, opts, cur) => `<div class="seg ${opts.length === 2 ? "two" : ""}">${opts.map(([v, n]) => `<input type="radio" id="${name}-${v}" name="${name}" value="${v}" ${v === cur ? "checked" : ""}><label for="${name}-${v}">${n}</label>`).join("")}</div>`;
    return `<form class="card stack" data-form="save-import">
      <p class="eyebrow">Here's what it found. Fix anything that's off.</p>
      <div class="field"><label for="ititle">Title</label><input id="ititle" name="title" type="text" required value="${esc(d.title)}"></div>
      <div class="field"><label for="icraft">Craft</label><select id="icraft" name="craft">${window.AI_CRAFTS.map((c) => `<option ${c === d.craft ? "selected" : ""}>${c}</option>`).join("")}</select></div>
      <div class="field"><label>Level</label>${seg("level", LEVELS.map((l) => [l, LEVEL_NAME[l]]), d.level)}
        <p class="hint">Suggested: <b>${LEVEL_NAME[d.level]}</b> (${esc(d.why)}). You can change it.</p></div>
      <div class="field"><label for="isup">Supplies <span class="muted">(${d.supplies.length} found, one per line)</span></label><textarea id="isup" name="supplies">${esc(d.supplies.join("\n"))}</textarea></div>
      <div class="field"><label for="istep">Steps <span class="muted">(${d.steps.length} found, one per line)</span></label><textarea id="istep" name="steps" rows="7">${esc(d.steps.join("\n"))}</textarea></div>
      <div class="field"><label>Who can see it?</label>${seg("visibility", [["private", "Private (just me)"], ["shared", "Shared library"]], "private")}
        <p class="hint">Shared tasks go in the library. Your photos and progress stay private either way.</p></div>
      <button class="btn btn-ink" type="submit">Save task</button>
    </form>`;
  }

  /* Supply shelf */
  function shelfView() {
    const items = state.shelf.map((s) => `<span class="shelf-item">${esc(s.name)}<button class="x" data-action="del-shelf" data-id="${s.id}" aria-label="Remove ${esc(s.name)}">×</button></span>`).join("");
    const needs = [];
    state.projects.forEach((p) => p.supplies.forEach((s) => { if (!onShelf(s.name)) needs.push({ p: p.name, s }); }));
    return `<div class="stack-lg">
      <div class="stack"><h1>Supply shelf</h1><p class="muted">Log what you own once. Projects check this list so you don't buy something twice.</p></div>
      <form class="card stack" data-form="add-shelf">
        <label for="sname">Add supplies <span class="muted">(separate with commas)</span></label>
        <input id="sname" name="name" type="text" required placeholder="mod podge, foam brush, twine">
        <button class="btn btn-ink" type="submit">Add to shelf</button>
      </form>
      <section><div class="section-head"><h3>On your shelf</h3><span class="small muted">${state.shelf.length} items</span></div>
        <div class="shelf-list">${items || `<p class="small muted">Empty for now.</p>`}</div></section>
      <section><div class="section-head"><h3>Shopping list</h3><span class="small muted">${money(needs.reduce((a, n) => a + (+n.s.cost || 0), 0))}</span></div>
        ${needs.length ? `<ul class="plain">${needs.map((n) => `<li class="row between"><span class="grow">${esc(n.s.name)} <span class="small muted">· ${esc(n.p)}</span></span><span class="small">${money(+n.s.cost || 0)}</span><button class="btn btn-sm btn-ghost" data-action="bought" data-name="${esc(n.s.name)}">Got it</button></li>`).join("")}</ul>`
        : `<p class="small muted">Nothing to buy. Everything your projects need is on the shelf.</p>`}</section>
    </div>`;
  }

  /* Notebook: streak calendar, gallery, account */
  function notebookView() {
    const days = doneDates();
    // 5 full weeks (Sunday to Saturday), ending with this week
    const first = addDays(today(), -(28 + parseDate(today()).getDay()));
    let cal = ["S", "M", "T", "W", "T", "F", "S"].map((d) => `<span class="dow">${d}</span>`).join("");
    for (let i = 0; i < 35; i++) {
      const d = addDays(first, i);
      const future = d > today();
      cal += `<span class="d ${days.has(d) ? "on" : ""} ${d === today() ? "today" : ""}" ${future ? 'style="opacity:.35"' : ""} title="${d}">${parseDate(d).getDate()}</span>`;
    }
    const entries = state.log.slice().reverse();
    const gallery = entries.slice(0, 30).map((e) => `<figure>${e.photo ? `<img src="${e.photo}" alt="${esc(e.title)}">` : `<div class="noimg">${esc(e.title)}</div>`}<figcaption>${fmtDate(e.date)} · ${LEVEL_NAME[e.level] || "Project"}</figcaption></figure>`).join("");
    const a = state.account;
    return `<div class="stack-lg">
      <div class="stack"><h1>Notebook</h1><p class="muted">Private. Nobody else sees this page.</p></div>
      <section class="card stack">
        <div class="row between"><h3>Streak</h3><span class="chip">${streak()} days · ${state.log.length} things made</span></div>
        <div class="cal" aria-label="Days you made something in the last five weeks">${cal}</div>
        <p class="small muted">Current difficulty: ${state.tier === 1 ? "Standard" : "Leveled up"}. ${state.tier < MAX_TIER ? `After ${STREAK_FOR_LEVELUP} days in a row, Spark will ask if you want harder tasks.` : ""}</p>
      </section>
      <section><div class="section-head"><h3>Gallery</h3><span class="small muted">${entries.filter((e) => e.photo).length} photos</span></div>
        ${gallery ? `<div class="gallery">${gallery}</div>` : `<div class="empty">Mark something done and add a photo. It shows up here.</div>`}</section>
      <section class="card stack">
        <h3>Account</h3>
        <p class="small"><b>Main:</b> ${esc(a.main)}<br><b>Backup:</b> ${esc(a.backup)}</p>
        <p class="price-note">${a.edu ? "Free with your .edu email. This account stays free, even after you graduate." : "One-time purchase of $4.99. No subscription. (Prototype: unlocked.)"}</p>
        <div class="row"><button class="btn btn-sm" data-action="signout">Sign out</button></div>
      </section>
      <section class="card stack">
        <p class="demo-flag">Demo tools for testing</p>
        <p class="small muted">Fill in a 30-day streak to see the level-up check-in, or start over.</p>
        <div class="row">
          <button class="btn btn-sm" data-action="demo-streak">Fill a 30-day streak</button>
          <button class="btn btn-sm" data-action="demo-fill">Load sample data</button>
          <button class="btn btn-sm btn-ghost" style="color:var(--splat)" data-action="reset">Erase everything</button>
        </div>
      </section>
    </div>`;
  }

  /* ---------- dialog + toast ---------- */
  const dlg = $("#dialog");
  function openDialog(html) { $("#dialogBody").innerHTML = html; if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); }
  function closeDialog() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
  let toastTimer;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600); }

  function doneDialog(task) {
    openDialog(`<form class="stack" data-form="log-done" data-task="${esc(task.id)}">
      ${levelBadge(task.level)}
      <h2>${esc(task.title)}</h2>
      <p class="hand">Nice. Want a picture of it?</p>
      <div class="field"><label for="photo">Photo <span class="muted">(optional)</span></label><input id="photo" name="photo" type="file" accept="image/*" capture="environment"></div>
      <div class="field"><label for="note">Note <span class="muted">(optional)</span></label><input id="note" name="note" type="text" placeholder="What you'd do differently next time"></div>
      <div class="row"><button class="btn btn-ink" type="submit">Save to notebook</button><button class="btn btn-ghost" type="button" data-action="close-dialog">Cancel</button></div>
    </form>`);
  }

  function resizePhoto(file) {
    return new Promise((resolve) => {
      if (!file) return resolve(null);
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const max = 480, scale = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement("canvas");
          c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL("image/jpeg", 0.72));
        };
        img.onerror = () => resolve(null);
        img.src = reader.result;
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });
  }

  /* ---------- actions ---------- */
  const findTask = (id) => allTasks().find((t) => t.id === id);
  const findProject = (id) => state.projects.find((p) => p.id === id);

  document.addEventListener("click", (ev) => {
    const tabBtn = ev.target.closest(".tabbar button");
    if (tabBtn) { go(tabBtn.dataset.tab); return; }
    if (ev.target.closest("#importBtn")) { go("import"); return; }
    const el = ev.target.closest("[data-action]");
    if (!el || el.matches("input[type=date]")) return;
    const a = el.dataset.action;
    const p = el.dataset.project && findProject(el.dataset.project);
    switch (a) {
      case "go": go(el.dataset.tab); break;
      case "close-dialog": closeDialog(); break;
      case "done": { const t = findTask(el.dataset.task); if (t) doneDialog(t); break; }
      case "shuffle": {
        const k = today() + el.dataset.level;
        const kept = Object.fromEntries(Object.entries(state.shuffle).filter(([key]) => key.startsWith(today()))); // drop old days
        kept[k] = (kept[k] || 0) + 1;
        state.shuffle = kept; save(); render(); break;
      }
      case "levelup-yes": state.tier = Math.min(MAX_TIER, state.tier + 1); state.levelAskAfter = addDays(today(), STREAK_FOR_LEVELUP); save(); toast("Leveled up. Harder tasks are in the mix now."); render(); break;
      case "levelup-no": state.levelAskAfter = addDays(today(), STREAK_FOR_LEVELUP); save(); toast(`No problem. We'll ask again on ${fmtDate(state.levelAskAfter)}.`); render(); break;
      case "done-step": {
        const st = p && p.steps.find((s) => s.id === el.dataset.step);
        if (st) { st.done = true; state.log.push({ id: uid(), date: today(), title: st.name, level: "project", taskId: "step:" + st.id }); save(); toast("Step done. It counts toward your streak."); render(); }
        break;
      }
      case "toggle-project": ui.openProject = ui.openProject === el.dataset.id ? null : el.dataset.id; render(); break;
      case "move": {
        const i = state.projects.findIndex((x) => x.id === el.dataset.id), j = i + Number(el.dataset.dir);
        if (j >= 0 && j < state.projects.length) { [state.projects[i], state.projects[j]] = [state.projects[j], state.projects[i]]; save(); render(); }
        break;
      }
      case "toggle-step": {
        const st = p && p.steps.find((s) => s.id === el.dataset.step);
        if (st) {
          st.done = el.checked;
          if (st.done && !state.log.some((e) => e.taskId === "step:" + st.id)) state.log.push({ id: uid(), date: today(), title: st.name, level: "project", taskId: "step:" + st.id });
          save(); render();
        }
        break;
      }
      case "del-supply": if (p) { p.supplies = p.supplies.filter((s) => s.id !== el.dataset.id); save(); render(); } break;
      case "del-step": if (p) { p.steps = p.steps.filter((s) => s.id !== el.dataset.id); save(); render(); } break;
      case "del-project": if (confirm("Delete this project?")) { state.projects = state.projects.filter((x) => x.id !== el.dataset.id); save(); render(); } break;
      case "filter": ui.libFilter = el.dataset.f; render(); break;
      case "to-project": {
        const t = findTask(el.dataset.task);
        if (t) { const np = projectFromTask(t); state.projects.push(np); ui.openProject = np.id; save(); toast("Saved to My Projects. Add costs and a deadline."); go("projects"); }
        break;
      }
      case "toggle-vis": { const t = state.myTasks.find((x) => x.id === el.dataset.task); if (t) { t.visibility = t.visibility === "shared" ? "private" : "shared"; save(); render(); } break; }
      case "del-task": state.myTasks = state.myTasks.filter((x) => x.id !== el.dataset.task); save(); render(); break;
      case "report": state.reported.push(el.dataset.task); save(); toast("Reported. It's hidden for you and will be reviewed."); render(); break;
      case "sample-post": ui.importDraft = null; render(); $("#post").value = window.AI_SAMPLE_POST; $("#post").focus(); break;
      case "del-shelf": state.shelf = state.shelf.filter((s) => s.id !== el.dataset.id); save(); render(); break;
      case "bought": state.shelf.push({ id: uid(), name: el.dataset.name }); save(); toast("Added to your shelf."); render(); break;
      case "signout": state.signedIn = false; save(); render(); break;
      case "demo-streak": {
        for (let i = 1; i <= STREAK_FOR_LEVELUP; i++) {
          const d = addDays(today(), -i);
          if (!state.log.some((e) => e.date === d)) state.log.push({ id: uid(), date: d, title: "Demo day", level: "sketch", taskId: "demo" });
        }
        state.log.sort((x, y) => x.date.localeCompare(y.date));
        state.levelAskAfter = null; save(); toast("Filled 30 days. Check Daily Spark."); go("spark");
        break;
      }
      case "demo-fill": loadSample(); save(); toast("Sample projects and supplies loaded."); go("projects"); break;
      case "reset": if (confirm("Erase your whole notebook in this browser?")) { state = blank(); ui = { tab: "spark", libFilter: "all", openProject: null, importDraft: null }; save(); render(); } break;
    }
  });

  document.addEventListener("change", (ev) => {
    const el = ev.target;
    if (el.dataset.action === "set-deadline") { const p = findProject(el.dataset.project); if (p) { p.deadline = el.value; save(); render(); } }
  });

  document.addEventListener("input", (ev) => {
    if (ev.target.id === "main") {
      const note = $("#priceNote");
      if (note) note.textContent = isEdu(ev.target.value) ? "Free with your .edu email, and it stays free after you graduate." : "$4.99 once, keep it. Free with a valid .edu email.";
    }
  });

  document.addEventListener("submit", async (ev) => {
    const form = ev.target.closest("form[data-form]");
    if (!form) return;
    ev.preventDefault();
    const fd = new FormData(form);
    const val = (k) => String(fd.get(k) || "").trim();
    const err = (m) => { const e = $("#formError", form) || $("#formError"); if (e) e.textContent = m; };
    switch (form.dataset.form) {
      case "signup": {
        const main = val("main"), backup = val("backup");
        if (!isEmail(main)) return err("Enter a main email.");
        if (!isEmail(backup)) return err("Add a backup email so you never get locked out.");
        if (main.toLowerCase() === backup.toLowerCase()) return err("Your backup email needs to be different from your main one.");
        state.account = { main, backup, edu: isEdu(main) || isEdu(backup), crafts: fd.getAll("crafts"), created: today() };
        state.signedIn = true;
        val("bin").split(/\n|,/).map((s) => s.trim()).filter(Boolean).forEach((name) => state.shelf.push({ id: uid(), name }));
        save(); ui.tab = "spark"; render();
        toast(state.account.edu ? "You're in. Free with your .edu email." : "You're in.");
        break;
      }
      case "signin": {
        const e = val("email").toLowerCase(), a = state.account;
        if (e === a.main.toLowerCase() || e === a.backup.toLowerCase()) { state.signedIn = true; ui.tab = "spark"; save(); render(); toast("Welcome back."); }
        else err("That email doesn't match this notebook's main or backup email.");
        break;
      }
      case "new-project": {
        const np = { id: uid(), name: val("name"), deadline: val("deadline"), created: today(), supplies: [], steps: [] };
        if (!np.name) return;
        state.projects.push(np); ui.openProject = np.id; save(); render();
        break;
      }
      case "add-supply": {
        const p = findProject(form.dataset.project); if (!p || !val("name")) return;
        p.supplies.push({ id: uid(), name: val("name"), cost: parseFloat(val("cost")) || 0 }); save(); render();
        break;
      }
      case "add-step": {
        const p = findProject(form.dataset.project); if (!p || !val("name")) return;
        let lo = parseFloat(val("lo")) || 0, hi = parseFloat(val("hi")) || 0;
        if (!lo && !hi) { lo = 0.5; hi = 1; } else if (!hi) hi = lo; else if (!lo) lo = hi;
        if (lo > hi) [lo, hi] = [hi, lo];
        p.steps.push({ id: uid(), name: val("name"), lo, hi, wait: parseFloat(val("wait")) || 0, done: false }); save(); render();
        break;
      }
      case "add-shelf": {
        val("name").split(",").map((s) => s.trim()).filter(Boolean).forEach((name) => { if (!state.shelf.some((s) => norm(s.name) === norm(name))) state.shelf.push({ id: uid(), name }); });
        save(); render();
        break;
      }
      case "read-post": {
        const raw = val("post");
        if (!raw) { toast("Paste a post first."); return; }
        ui.importDraft = { raw, ...parsePost(raw) };
        render();
        if (!ui.importDraft.steps.length && !ui.importDraft.supplies.length) toast("Couldn't find a list in that post. Fill it in by hand below.");
        const r = $("[data-form=save-import]"); if (r) r.scrollIntoView({ behavior: "smooth", block: "start" });
        break;
      }
      case "save-import": {
        const lines = (k) => val(k).split(/\n/).map((s) => s.trim()).filter(Boolean);
        const t = { id: "my-" + uid(), title: val("title") || "Imported task", craft: val("craft"), level: val("level") || "study",
          supplies: lines("supplies"), steps: lines("steps"), visibility: val("visibility") || "private", mins: ui.importDraft ? ui.importDraft.mins : 30, created: today() };
        state.myTasks.push(t); ui.importDraft = null; ui.libFilter = "mine"; save();
        toast(t.visibility === "shared" ? "Saved and shared to the library." : "Saved to your private tasks.");
        go("library");
        break;
      }
      case "log-done": {
        const t = findTask(form.dataset.task);
        const photo = await resizePhoto(fd.get("photo") && fd.get("photo").size ? fd.get("photo") : null);
        state.log.push({ id: uid(), date: today(), title: t ? t.title : "Something", level: t ? t.level : "sketch", taskId: form.dataset.task, photo, note: val("note") });
        if (!save()) { state.log[state.log.length - 1].photo = null; save(); }
        closeDialog(); render();
        toast(`Logged. ${streak()} ${streak() === 1 ? "day" : "days"} in a row.`);
        break;
      }
    }
  });

  /* Sample data for demos and grading */
  function loadSample() {
    const add = (name) => { if (!state.shelf.some((s) => norm(s.name) === norm(name))) state.shelf.push({ id: uid(), name }); };
    ["sandpaper", "primer", "brushes", "painter's tape", "thread", "scissors", "hot glue gun"].forEach(add);
    // Marley's thrift-store chair: a steal, half stripped of paint, waiting since March (the same chair as in the ad).
    state.projects.push({
      id: uid(), name: "Refinish the thrift-store chair", deadline: addDays(today(), 10), created: today(),
      supplies: [
        { id: uid(), name: "sandpaper", cost: 6 }, { id: uid(), name: "primer", cost: 14 },
        { id: uid(), name: "paint stripper", cost: 14 }, { id: uid(), name: "paint scraper", cost: 8 },
        { id: uid(), name: "chalk paint (deep teal)", cost: 22 }, { id: uid(), name: "painter's tape", cost: 5 },
        { id: uid(), name: "clear coat", cost: 8 },
      ],
      steps: [
        { id: uid(), name: "Strip the old paint off the back and seat", lo: 1, hi: 2, wait: 0, done: true },
        { id: uid(), name: "Strip the legs and rungs", lo: 1, hi: 2, wait: 0, done: false },
        { id: uid(), name: "Sand everything smooth", lo: 1, hi: 1.5, wait: 0, done: false },
        { id: uid(), name: "Prime", lo: 0.5, hi: 1, wait: 4, done: false },
        { id: uid(), name: "Two coats of paint", lo: 1.5, hi: 2.5, wait: 4, done: false },
        { id: uid(), name: "Clear coat", lo: 0.5, hi: 1, wait: 24, done: false },
      ],
    });
    state.projects.push({
      id: uid(), name: "Halloween costume: moth wings", deadline: addDays(today(), 4), created: today(),
      supplies: [
        { id: uid(), name: "organza (2 yards)", cost: 16 }, { id: uid(), name: "wire", cost: 7 },
        { id: uid(), name: "fabric paint", cost: 9 }, { id: uid(), name: "thread", cost: 3 },
      ],
      steps: [
        { id: uid(), name: "Bend wire into wing frames", lo: 1, hi: 2, wait: 0, done: false },
        { id: uid(), name: "Cut and stretch organza over the frames", lo: 2, hi: 3, wait: 0, done: false },
        { id: uid(), name: "Paint the wing pattern", lo: 2, hi: 4, wait: 6, done: false },
        { id: uid(), name: "Sew on elastic straps", lo: 0.5, hi: 1, wait: 0, done: false },
      ],
    });
  }

  render();
})();
