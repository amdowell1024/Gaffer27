/* Gaffer 27 - phone interface */
"use strict";
{
const KEY = "gaffer27_save_v1";
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const colOf = k => { const l = clubLook(k); return l ? l.col : ["#5b6470", "#d8dde2", "#5b6470"]; };
function crest(k, size) {
  size = size || 36; const [a, b] = colOf(k), pat = (clubLook(k) || { pat: "plain" }).pat, t = clubCode(k), ink = inkOn(a);
  const deco = pat === "stripes" ? `<path d="M11 0h6v44h-6zM27 0h6v44h-6z" fill="${b}" opacity=".9"/>` : pat === "halves" ? `<path d="M0 0h22v44H0z" fill="${b}"/>` : pat === "hoop" ? `<path d="M0 16h44v11H0z" fill="${b}"/>` : pat === "sash" ? `<path d="M0 6 44 38v9L0 15z" fill="${b}"/>` : pat === "sleeves" ? `<path d="M0 0h44v11H0z" fill="${b}"/>` : pat === "band" ? `<path d="M16 0h12v44H16z" fill="${b}"/>` : "";
  return `<svg class="crest" width="${size}" height="${Math.round(size * 1.12)}" viewBox="0 0 44 49" aria-hidden="true"><defs><clipPath id="cr"><path d="M3 3h38v24c0 10-9 16-19 20C12 43 3 37 3 27z"/></clipPath></defs><g clip-path="url(#cr)"><path d="M0 0h44v49H0z" fill="${a}"/>${deco}<path d="M0 14h44v17H0z" fill="${a}"/></g><path d="M3 3h38v24c0 10-9 16-19 20C12 43 3 37 3 27z" fill="none" stroke="${hexDist(a, b) < 40 ? ink : b}" stroke-width="3"/><text x="22" y="28" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="16" fill="${ink}">${esc(t)}</text></svg>`;
}
const ovrCls = o => o >= 85 ? "o5" : o >= 80 ? "o4" : o >= 74 ? "o3" : o >= 68 ? "o2" : "o1";
const ovrB = o => `<span class="ovr ${ovrCls(o)}">${o}</span>`;
const moraleTxt = m => m < 25 ? ["Very low", "bad"] : m < 45 ? ["Low", "bad"] : m < 60 ? ["Okay", "warn"] : m < 78 ? ["Good", "good"] : ["Superb", "good"];
const fitCls = f => f >= 90 ? "good" : f >= 75 ? "warn" : "bad";
const pct = x => Math.round(x * 100) + "%";

let view = "home", tab = {}, live = null, saveTimer = null, sortBy = "pos";

// ---------------------------------------------------------------- persistence
let cloud = null, cloudT = 0, cloudBusy = false;
function save(now) {
  clearTimeout(saveTimer); if (S && (S.phase === "season" && S.md > 3 || S.phase === "ended") && undoCode()) dropUndo();
  const go = () => { try { if (S) localStorage.setItem(KEY, packState(S)); } catch (e) { if (!save.warned) { save.warned = true; toast("Your phone could not save. Copy a backup code: More, Save & backup."); } } cloudSave(); };
  if (now) go(); else saveTimer = setTimeout(go, 900);
}
const UNDO = KEY + "-undo"; let undoMem = null; // the season as it was before a restart
const undoCode = () => { if (undoMem) return undoMem; try { return localStorage.getItem(UNDO); } catch (e) { return null; } };
const dropUndo = () => { undoMem = null; try { localStorage.removeItem(UNDO); } catch (e) { } };
const keepUndo = t => { undoMem = t; try { localStorage.setItem(UNDO, t); localStorage.setItem(UNDO + "t", "x".repeat(5e5)); } catch (e) { try { localStorage.removeItem(UNDO); } catch (e2) { } } try { localStorage.removeItem(UNDO + "t"); } catch (e) { } }; // only if the career itself still has room to grow
function loadSaved() { try { const t = localStorage.getItem(KEY); return t ? unpackState(t) : null; } catch (e) { return null; } }
/* Second copy in the artifact's own private storage, so a cleared browser does not lose the career. */
async function cloudInit() {
  try {
    if (!window.claude || !claude.use) return;
    const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]); if (!db || !user) return;
    const id = await user.id(); if (!id) return; cloud = db.collection("data/users/" + id);
    const s = await cloud.doc("meta").get(); if (s.exists) { cloud.meta0 = s.data(); if (!S) render(); }
  } catch (e) { cloud = null; }
}
let cloudMeta = null;
async function cloudSave(force) {
  if (!cloud || cloudBusy || !S || !S.mgr.managed.length || (!force && Date.now() - cloudT < 45000)) return false;
  cloudBusy = true; cloudT = Date.now();
  try {
    const code = await exportCode(), n = Math.ceil(code.length / 150000), slot = cloudMeta && cloudMeta.slot === "a" ? "b" : "a";
    for (let i = 0; i < n; i++) await cloud.doc(slot + i).set({ t: code.slice(i * 150000, (i + 1) * 150000) });
    cloudMeta = { slot, n, len: code.length, at: Date.now(), who: S.mgr.name, club: S.mgr.club ? C(S.mgr.club).name : "Unemployed", when: when() };
    await cloud.doc("meta").set(cloudMeta); cloudBusy = false; return true;
  } catch (e) { cloudBusy = false; return false; }
}
async function cloudLoad() {
  const m = (await cloud.doc("meta").get()).data(); let t = ""; for (let i = 0; i < m.n; i++) t += (await cloud.doc(m.slot + i).get()).data().t;
  if (t.length !== m.len) throw new Error("incomplete"); cloudMeta = Object.assign({}, m); return importCode(t);
}
async function exportCode() {
  const json = packState(S);
  try {
    if (window.CompressionStream) {
      const st = new Blob([json]).stream().pipeThrough(new CompressionStream("gzip"));
      const buf = new Uint8Array(await new Response(st).arrayBuffer());
      let bin = ""; for (let i = 0; i < buf.length; i += 8192) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 8192));
      return "GFZ1:" + btoa(bin);
    }
  } catch (e) { }
  return "GFJ1:" + btoa(unescape(encodeURIComponent(json)));
}
async function importCode(code) {
  code = code.trim();
  if (code.startsWith("GFZ1:")) {
    const bin = atob(code.slice(5)); const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    const st = new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"));
    return unpackState(await new Response(st).text());
  }
  if (code.startsWith("GFJ1:")) return unpackState(decodeURIComponent(escape(atob(code.slice(5)))));
  return unpackState(code);
}

// ---------------------------------------------------------------- modal helpers
let sheetResolve = null;
function closeSheet(val) {
  const bg = $(".sheet-bg"); if (bg) bg.remove();
  const r = sheetResolve; sheetResolve = null; if (r) r(val);
}
function sheet(title, html, opts) {
  opts = opts || {};
  closeSheet(null);
  return new Promise(res => {
    sheetResolve = res;
    const bg = document.createElement("div"); bg.className = "sheet-bg";
    bg.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}">${opts.noClose ? "" : `<button class="x" aria-label="Close" data-close>×</button>`}<h2>${esc(title)}</h2><div class="sb">${html}</div></div>`;
    bg.addEventListener("click", e => {
      if (e.target === bg && !opts.noClose) closeSheet(null);
      const c = e.target.closest("[data-close]"); if (c) closeSheet(null);
      const r = e.target.closest("[data-r]"); if (r) closeSheet(r.dataset.r);
    });
    document.body.appendChild(bg);
    if (opts.mount) opts.mount(bg.querySelector(".sb"));
  });
}
function choose(title, options, intro, noClose) {
  const html = (intro ? `<p class="muted">${intro}</p>` : "") + `<div class="list">` +
    options.map((o, i) => `<button class="li" data-r="${i}"><span class="main"><span class="nm">${o.label}</span>${o.sub ? `<span class="sub">${o.sub}</span>` : ""}</span>${o.right || ""}</button>`).join("") + `</div>`;
  return sheet(title, html, { noClose }).then(v => v == null ? null : +v);
}
function info(title, html, btn) { return sheet(title, html + `<p><button class="btn pri block" data-r="ok">${esc(btn || "OK")}</button></p>`); }
function confirmBox(title, html, yes, no) {
  return sheet(title, html + `<div class="row2" style="margin-top:14px"><button class="btn" data-r="no">${esc(no || "Cancel")}</button><button class="btn pri" data-r="yes">${esc(yes || "Yes")}</button></div>`).then(v => v === "yes");
}
function askNum(title, label, def, min, max, step, intro) {
  return new Promise(res => {
    sheet(title, (intro ? `<p class="muted">${intro}</p>` : "") + `<label class="f" for="nq">${esc(label)}</label><input id="nq" type="number" inputmode="decimal" step="${step || 1}" min="${min}" max="${max}" value="${def}"><p class="small bad" id="nqe"></p><button class="btn pri block" id="nqok">Confirm</button>`, {
      mount(el) {
        const inp = el.querySelector("#nq");
        el.querySelector("#nqok").onclick = () => {
          const v = parseFloat(inp.value);
          if (isNaN(v) || v < min || v > max) { el.querySelector("#nqe").textContent = `Enter a number from ${min} to ${max}.`; return; }
          sheetResolve = null; $(".sheet-bg").remove(); res(v);
        };
      }
    }).then(v => { if (v === null) res(null); });
  });
}
function toast(t) {
  const d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d);
  document.querySelectorAll('.toast').forEach(x => x !== d && x.remove());
  setTimeout(() => d.remove(), 2000);
}

// ---------------------------------------------------------------- shell
const ICONS = {
  home: '<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z" fill="currentColor"/>',
  squad: '<circle cx="9" cy="8" r="3.5" fill="currentColor"/><circle cx="17" cy="9" r="2.6" fill="currentColor"/><path d="M2 20c0-4 3-6.5 7-6.5s7 2.5 7 6.5zM15 20c0-2-.6-3.8-1.8-5 3.6-.8 8.8.4 8.8 5z" fill="currentColor"/>',
  tactics: '<rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="9" r="1.8" fill="currentColor"/><circle cx="16" cy="9" r="1.8" fill="currentColor"/><circle cx="12" cy="15" r="1.8" fill="currentColor"/><path d="M8 9l4 6 4-6" stroke="currentColor" stroke-width="1.4" fill="none"/>',
  transfers: '<path d="M4 8h13l-3-3m6 11H7l3 3" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  more: '<circle cx="5" cy="12" r="2.2" fill="currentColor"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><circle cx="19" cy="12" r="2.2" fill="currentColor"/>',
};
function header() {
  const m = S.mgr, c = myClub();
  const ur = unread();
  let left;
  if (c) {
    const pos = S.phase === "preseason" ? null : positionOf(c.key);
    left = `${crest(c.key, 38)}<div class="grow"><div class="t1">${esc(c.name)}</div><div class="t2">${esc(when())}${pos ? ` · ${pos}${ordinal(pos)}` : ""} · ${money(c.balance)} · Board ${Math.round(m.conf)}%</div></div>`;
  } else left = `<div class="grow"><div class="t1">${esc(m.name)}</div><div class="t2">Unemployed · ${esc(when())} · Rep ${Math.round(m.rep)}</div></div>`;
  return `<div class="top">${left}<button class="pill" data-a="go" data-v="inbox" aria-label="Inbox">✉ ${ur}</button></div>`;
}
function nav() {
  const items = S.mgr.club ? [["home", "Home"], ["squad", "Squad"], ["tactics", "Tactics"], ["transfers", "Transfers"], ["more", "More"]]
    : [["home", "Home"], ["jobs", "Jobs"], ["table", "Table"], ["manager", "Profile"], ["more", "More"]];
  return `<nav class="nav">${items.map(([k, l]) => `<button class="${view === k ? "on" : ""}" data-a="go" data-v="${k}"><svg viewBox="0 0 24 24">${ICONS[k] || ICONS.more}</svg>${l}</button>`).join("")}</nav>`;
}
function render() {
  if (!S) { startScreen(); return; }
  if (!S.v3 || !S.v4) migrate();
  if (live) { renderLive(); return; }
  theme();
  const clubOnly = ["squad", "tactics", "transfers", "contracts", "club", "staff", "academy", "creator"];
  if (!S.mgr.club && clubOnly.includes(view)) view = "home";
  const V = VIEWS[view] || VIEWS.home;
  app.innerHTML = header() + `<div class="wrap">${V()}</div>` + nav();
  app.querySelectorAll(".seg:not(.wrapseg) .on").forEach(b => { b.parentElement.scrollLeft = b.offsetLeft - b.parentElement.offsetLeft - 60; });
  if (view === "tactics") { dragSetup(); app.querySelectorAll("[data-tk]").forEach(x => x.onchange = () => { myClub().tk[x.dataset.tk] = +x.value || null; save(); }); }
  app.querySelectorAll("[data-lm]").forEach(x => x.onchange = () => { tab[x.dataset.lm] = x.dataset.lm === "la" ? +x.value : x.value; keepY(); });
  if (view === "creator") mountPreview(); else if (prev) { prev.dispose(); prev = null; pvCanvas = null; ed = null; }
  save();
}
/* The managed club's colours carry the header and highlights. */
function theme() {
  const [a, b] = S && S.mgr.club ? colOf(S.mgr.club) : ["#0b6b45", "#ffffff"], r = document.documentElement.style;
  r.setProperty("--club", a); r.setProperty("--clubink", inkOn(a)); r.setProperty("--club2", hexDist(a, b) < 60 ? inkOn(a) : b); r.setProperty("--edge", lum(a) > .8 ? b : a);
}
function go(v) { view = v; window.scrollTo(0, 0); render(); }

// ---------------------------------------------------------------- start / new career
let hero = null;
async function heroArt() {
  try {
    await loadThree(); try { await Promise.race([document.fonts.load('700 40px "Barlow Condensed"'), new Promise(r => setTimeout(r, 1500))]); } catch (e) { }
    const cv = $("#hero3"); if (!cv || hero && hero.alive) return;
    hero = new Preview(cv, 3); hero.cam.position.set(0, 1.2, 5.0); hero.cam.lookAt(0, .93, 0);
    const ks = [["BAR", 10], ["ARS", 7], ["FCB", 9]], lk = [{ skin: 4, hair: 3, hc: 0, beard: 1, boots: 3, sl: 0 }, { skin: 1, hair: 10, hc: 4, beard: 0, boots: 2, sl: 1 }, { skin: 6, hair: 9, hc: 0, beard: 3, boots: 8, sl: 0 }];
    ks.forEach(([k, n], i) => hero.rig.dress(i, { look: Object.assign({ so: 0, band: 0, glove: 0, build: 0, cele: 0 }, lk[i]), kit: kitOf(k), num: n, name: "", ht: 182 }));
    hero.auto = false; hero.pos = [{ x: -.92, z: -.25, f: .45, state: "run", ph: 0 }, { x: 0, z: .3, f: 0, state: "run" }, { x: .92, z: -.25, f: -.45, state: "run" }];
  } catch (e) { }
}
function startScreen() {
  const saved = loadSaved(), cm = cloud && cloud.meta0; theme();
  app.innerHTML = `<div class="hero"><canvas id="hero3" aria-hidden="true"></canvas><h1>Gaffer 27</h1><p>Manage any club in Europe's five big leagues. Then get your boots on and play the matches yourself.</p></div>
  <div class="wrap">
    ${saved ? `<div class="card hot"><h3>Continue your career</h3><p class="muted">${esc(saved.mgr.name)} · ${saved.mgr.club ? esc(saved.clubs[saved.mgr.club].name) : "Between jobs"} · ${esc(seasonLabel(saved.year))}</p><button class="btn pri block" data-a="continueSave">Continue</button></div>` : cm ? `<div class="card hot"><h3>Career found in your backup</h3><p class="muted">${esc(cm.who)} · ${esc(cm.club)} · ${esc(cm.when)}</p><button class="btn pri block" data-a="cloudRestore">Restore it</button></div>` : ""}
    <div class="card"><h3>New career</h3>
      <label class="f" for="mn">Manager name</label><input id="mn" type="text" autocomplete="off" value="">
      <label class="f" for="ma">Age</label><input id="ma" type="number" inputmode="numeric" value="42" min="28" max="70">
      <label class="f">Background</label>
      <div class="chips" id="bgc">
        <button class="chip" data-bg="Sunday League"><b>Sunday League</b><br><span class="small muted">No badge, small clubs only, sharp tactics</span></button>
        <button class="chip on" data-bg="Former Pro"><b>Former Pro</b><br><span class="small muted">Some reputation, good man-manager</span></button>
        <button class="chip" data-bg="International Legend"><b>International Legend</b><br><span class="small muted">Big name, biggest clubs listen</span></button>
      </div>
      <label class="f">Mode</label>
      <div class="chips" id="mdc">
        <button class="chip on" data-md="career"><b>Career</b><br><span class="small muted">Clubs must want you, and can sack you</span></button>
        <button class="chip" data-md="sandbox"><b>Sandbox</b><br><span class="small muted">Any club, no sackings</span></button>
      </div>
      <p><button class="btn pri block" id="startbtn">Start career</button></p>
      ${saved ? `<p class="small warn">A new career replaces the one saved on this device.</p>` : ""}
    </div>
    <details class="card"><summary><b>Restore from a backup code</b></summary>
      <textarea id="imp" aria-label="Backup code"></textarea><p><button class="btn block" data-a="importStart">Restore career</button></p></details>
    <p class="small muted">Squads follow the summer 2026 transfer window. Player ratings are based on public FC 27 ratings and you can edit any of them. Wages, budgets and values are game estimates. Not affiliated with any league, club or player.</p>
  </div>`;
  heroArt();
  app.querySelectorAll("#bgc .chip,#mdc .chip").forEach(b => b.onclick = () => { b.parentElement.querySelectorAll(".chip").forEach(x => x.classList.remove("on")); b.classList.add("on"); });
  $("#startbtn").onclick = async () => {
    if (saved && !(await confirmBox("Replace saved career?", "<p>Your current saved career on this device will be overwritten.</p>", "Replace"))) return;
    const name = $("#mn").value.trim() || "The Gaffer";
    const age = clamp(parseInt($("#ma").value) || 42, 28, 70);
    const bg = $("#bgc .on").dataset.bg, sb = $("#mdc .on").dataset.md === "sandbox";
    app.innerHTML = `<div class="loadmsg">Building five leagues…</div>`;
    setTimeout(() => { newGame(name, age, bg, sb); pickClub(); }, 30);
  };
}
const lgSeg = (on, act) => `<div class="seg">${Object.entries(LEAGUES).map(([l, x]) => `<button class="${on === l ? "on" : ""}" data-a="${act}" data-v="${l}">${x.name}</button>`).join("")}</div>`;
async function pickClub(l) {
  l = l || tab.pick || "ENG"; tab.pick = l;
  const ok = k => S.sandbox || C(k).rep <= S.mgr.rep + 30, all = lgClubs(l).sort((a, b) => ok(b) - ok(a) || C(b).rep - C(a).rep), offers = all;
  app.innerHTML = `<div class="hero"><h1 style="font-size:40px">Choose your club</h1><p>${S.sandbox ? "Sandbox: every club is open to you." : `Your reputation is ${S.mgr.rep} (${repLabel(S.mgr.rep).toLowerCase()}). Greyed-out clubs won\u2019t interview you yet.`}</p></div>
  <div class="wrap">${lgSeg(l, "pickLg")}<div class="card"><div class="list">${offers.map(k => {
    const c = C(k);
    return `<button class="li" data-k="${k}" ${ok(k) ? "" : "disabled"}>${crest(k)}<span class="main"><span class="nm">${esc(c.name)}</span><span class="sub">Squad ${strength(k).toFixed(1)} · Budget ${money(c.balance)} · ${esc(targetText(c.target, c.lg))}</span></span><span class="pill">Rep ${c.rep}</span></button>`;
  }).join("")}</div></div></div>`;
  app.querySelectorAll("[data-k]").forEach(b => b.onclick = async () => {
    const k = b.dataset.k;
    if (await clubPreview(k) && await contractTalks(k)) { view = "home"; save(true); render(); }
  });
}
function clubPreview(k) {
  const c = C(k), sq = squad(k).sort((a, b) => b.ovr - a.ovr);
  const young = sq.filter(p => p.age <= 21 && p.pot >= 80).slice(0, 4);
  return confirmBox(c.name, `<p class="muted">${esc(c.stadium)} (${c.cap.toLocaleString()}) · Reputation ${c.rep} · Manager now: ${esc(c.mgr || "vacant")}</p>
    <p><b>Key players:</b> ${sq.slice(0, 6).map(p => `${esc(p.name)} (${pos0(p)} ${p.ovr})`).join(", ")}</p>
    ${young.length ? `<p><b>Prospects:</b> ${young.map(p => `${esc(p.name)} (${p.age})`).join(", ")}</p>` : ""}
    <div class="kv"><div>Transfer budget</div><div>${money(c.balance)}</div><div>Wage budget</div><div>£${c.wb}k/wk</div><div>Board expects</div><div>${esc(targetText(c.target, c.lg))}</div></div>`, "Interview", "Back");
}
async function contractTalks(k) {
  const c = C(k); let [wage, years] = boardOffer(k); let asked = false;
  for (; ;) {
    const opts = [{ label: `Sign: ${years} years at £${wage}k/wk` }];
    if (!asked) opts.push({ label: "Ask for a longer contract" }, { label: "Ask for a higher salary" });
    const i = await choose(`Contract offer: ${c.name}`, opts, `The board offers you the job.`);
    if (i === null) return false;
    if (i === 0) { takeJob(k, wage, years); cloudSave(true); toast(`You are the new manager of ${c.name}!`); return true; }
    asked = true;
    const ch = clamp(.35 + (S.mgr.rep - c.rep + 30) / 100 + (S.mgr.skills.Negotiation - 10) * .03, .1, .9);
    if (rnd() < ch) { if (i === 1) years++; else wage = Math.round(wage * 1.2); toast("The board agrees."); }
    else toast("The board won't move. Take it or leave it.");
  }
}

// ---------------------------------------------------------------- home
function assistantTips(h, a) {
  const mine = S.mgr.club, opp = h === mine ? a : h;
  const ot = aiTactic(opp, mine), mt = myClub().tactic, tips = [];
  const ds = strength(mine) - strength(opp);
  tips.push(ds > 4 ? "We're clear favourites on paper. Take the game to them." : ds < -4 ? "They're stronger than us. Staying compact could frustrate them." : "This looks an even contest.");
  tips.push(`Expect ${short(C(opp))} in a ${ot.f}: ${MENT[ot.m].toLowerCase()}, ${PRESS[ot.p].toLowerCase()}, ${TEMPO[ot.t].toLowerCase()} tempo.`);
  if (ot.m >= 1 && !(mt.m <= -1 && mt.t === 1)) tips.push("They'll commit bodies forward: Defensive mentality with Direct tempo would hit them on the counter.");
  if (ot.t === -1 && mt.p !== 1) tips.push("They build patiently. A High press could force mistakes.");
  if (ot.t === 1 && mt.p === 1) tips.push("Careful: their direct balls can bypass our high press.");
  if (ot.w === -1 && mt.w !== 1) tips.push("They play narrow, so going Wide could stretch them.");
  const fam = myClub().fam[mt.f]; if (fam < .7) tips.push(`The squad is still learning the ${mt.f} (familiarity ${pct(fam)}).`);
  const [lu] = userLineup(); const tired = lu.filter(id => id && P(id).fitness < 75).map(id => P(id).name);
  if (tired.length) tips.push(`Tired starters: ${tired.join(", ")}. Consider rotating.`);
  return staffR("Assistant Manager") < 9 ? tips.slice(0, 3) : tips;
}
function miniTable() {
  const rows = sortedTable(), mine = S.mgr.club, n = rows.length, dn = LEAGUES[myLg()].down;
  let show = new Set([0, 1, 2, n - 2, n - 1]);
  if (mine && rowOf(mine)) { const p = positionOf(mine) - 1; [p - 1, p, p + 1].forEach(x => show.add(x)); }
  return `<table class="t"><tr><th class="l">#</th><th class="l">Club</th><th>P</th><th>GD</th><th>Pts</th></tr>${rows.map(([k, r], i) => show.has(i) ? `<tr class="${k === mine ? "me" : ""}"><td class="l">${i + 1}</td><td class="l ${i >= n - dn ? "bad" : ""}">${esc(short(C(k)))}</td><td>${r.p}</td><td>${r.gf - r.ga > 0 ? "+" : ""}${r.gf - r.ga}</td><td><b>${r.pts}</b></td></tr>` : "").join("")}</table>`;
}
const VIEWS = {};
const versus = (h, a) => { const f = k => { const r = rowOf(k); return r && C(k).tier === 1 ? `${positionOf(k)}${ordinal(positionOf(k))} · ${esc(r.form.join("") || "-")}` : ""; }; return `<div class="score"><div class="tm">${crest(h, 62)}${esc(short(C(h)))}<span class="small muted">${C(h).lg === myLg() ? f(h) : esc(LEAGUES[C(h).lg] ? LEAGUES[C(h).lg].country : "")}</span></div><div class="big">v</div><div class="tm">${crest(a, 62)}${esc(short(C(a)))}<span class="small muted">${C(a).lg === myLg() ? f(a) : esc(LEAGUES[C(a).lg] ? LEAGUES[C(a).lg].country : "")}</span></div></div>`; };
VIEWS.home = () => {
  const m = S.mgr, c = myClub();
  let top = "";
  if (S.phase === "ended") {
    top = `<div class="card"><h3>The season is over</h3><p class="muted">See the final table, awards and your review.</p><button class="btn pri block" data-a="seasonEnd">Season review</button></div>`;
  } else if (!c) {
    top = `<div class="card"><h3>Out of work</h3><p class="muted">Matchday ${S.md} of ${MDS}. Vacancies: ${vacancies().length}. Offers: ${S.jobOffers.length}.</p>
      <div class="row2"><button class="btn pri" data-a="advance">Advance a matchday</button><button class="btn" data-a="go" data-v="jobs">Job centre</button></div></div>`;
  } else if (S.phase === "preseason") {
    const probs = [];
    if (squad(c.key).filter(p => pos0(p) === "GK" && avail(p)).length < 2) probs.push("fewer than 2 fit goalkeepers");
    if (c.players.length < 18) probs.push(`thin squad (${c.players.length})`);
    if (wageBill(c.key) > c.wb) probs.push("over the wage budget");
    top = `<div class="card"><h3>Pre-season ${esc(seasonLabel(S.year))}</h3><p>Board objective: <b>${esc(targetText(c.target))}</b>.</p>
      <p class="muted small">The summer window is open. Strengthen the squad and set your tactics, then kick off.</p>
      ${probs.length ? `<p class="small warn">Check: ${probs.join(", ")}.</p>` : ""}
      <button class="btn pri block" data-a="kickoff">Kick off the season</button></div>`;
  } else if (S.cupDue && myTie()) {
    const t = myTie(), c0 = tieComp(), sp = stepOf(c0), mt = tieMatch(t), [w, d, l] = winProbs(mt), si = t.h === c.key ? 0 : 1, pw = si ? l : w, pl = si ? w : l;
    const how = t.k === "lg" ? `You are ${cupPos(c0)}` : t.k === "l1" ? "First leg" : t.k === "l2" ? `Second leg · first leg ${t.f[1]}–${t.f[0]}${t.f[0] === t.f[1] ? "" : `, ${t.f[si] > t.f[1 - si] ? "you lead" : "you trail"}`}` : t.nt ? "Neutral ground" : "One match, penalties if level";
    top = `<div class="card hot"><div class="mtop"><b>${cupName(c0.id)}</b><br>${sp.n} · ${how}</div>${versus(t.h, t.a)}
      <div class="odds" aria-label="Chances"><span style="flex:${pw};background:var(--good);color:#fff">Win ${pct(pw)}</span><span style="flex:${d};background:var(--line)">Draw</span><span style="flex:${pl};background:var(--bad);color:#fff">${pct(pl)}</span></div>
      <button class="btn pri block play" data-a="playLive">Play match</button><button class="btn block" data-a="quickSim">Quick result</button></div>`;
  } else if (!fixtureFor(c.key)) {
    top = `<div class="card hot"><h3>Winter break</h3><p class="muted">Matchday ${S.md}: the ${LEAGUES[c.lg].name} is resting while other leagues play. Your squad recovers.</p><button class="btn pri block" data-a="advance">Continue</button></div>`;
  } else {
    const [h, a] = fixtureFor(c.key);
    const mt = newMatch(h, a); const [w, d, l] = winProbs(mt);
    const si = h === c.key ? 0 : 1; const pw = si ? l : w, pl = si ? w : l;
    const opp = si ? h : a;
    top = `<div class="card hot"><div class="mtop">${LEAGUES[c.lg].name} · Matchday ${S.md} · ${esc(C(h).stadium)}</div>${versus(h, a)}
      <div class="odds" aria-label="Bookmaker odds"><span style="flex:${pw};background:var(--good);color:#fff">Win ${pct(pw)}</span><span style="flex:${d};background:var(--line)">Draw</span><span style="flex:${pl};background:var(--bad);color:#fff">${pct(pl)}</span></div>
      <details style="margin-top:10px"><summary class="small" style="min-height:32px">Assistant's report on ${esc(short(C(opp)))}</summary><ul class="small" style="padding-left:18px;margin:6px 0">${assistantTips(h, a).map(t => `<li>${esc(t)}</li>`).join("")}</ul></details>
      <button class="btn pri block play" data-a="playLive">Play match</button><button class="btn block" data-a="quickSim">Quick result</button>
    </div>`;
  }
  const ur = S.inbox.filter(x => !x.read).slice(0, 3);
  return top +
    (S.jobOffers.length ? `<div class="card" style="border-color:var(--acc)"><b>★ ${S.jobOffers.length} job offer${S.jobOffers.length > 1 ? "s" : ""} waiting</b> <button class="btn" style="float:right;min-height:36px" data-a="go" data-v="jobs">View</button></div>` : "") +
    (ur.length ? `<div class="card"><h3>New messages</h3><div class="list">${ur.map(x => `<button class="li" data-a="openMsg" data-v="${S.inbox.indexOf(x)}"><span class="main"><span class="nm">${esc(x.title)}</span><span class="sub">${esc(x.when)}</span></span></button>`).join("")}</div></div>` : "") +
    (S.phase !== "preseason" ? `<div class="card"><h3>Table</h3>${miniTable()}<p><button class="btn block" data-a="go" data-v="table">Full table</button></p></div>` : "") +
    `<div class="card"><h3>News</h3>${S.news.filter(n => !n.l || n.l === myLg() || n.t.startsWith("TRANSFER")).slice(0, 6).map(n => `<p class="small" style="margin:6px 0"><span class="muted">${esc(n.w.split(" ")[0])}</span> ${esc(n.t.replace("TRANSFER: ", ""))}</p>`).join("") || `<p class="muted small">Nothing yet.</p>`}</div>`;
};

// ---------------------------------------------------------------- matches
const SPEEDS = { slow: 220, normal: 110, fast: 40, instant: 0 };
const tieMatch = t => { const m = newMatch(t.h, t.a); if (t.nt) m.neutral = 1; return m; };
const cupPos = c => { const i = euroTable(c).findIndex(x => x[0] === S.mgr.club) + 1; return c.r ? `${i}${ordinal(i)} of 36` : "one of 36 clubs"; };
const nextTie = () => { const c = myClub(); if (S.cupDue && myTie()) { const t = myTie(); return [t.h, t.a, t]; } const f = fixtureFor(c.key); return [f[0], f[1], false]; };
const MODES = [["team", "Whole team", "You control whoever is nearest the ball"], ["one", "One player", "Lock to one man for the whole match"], ["watch", "Watch in 3D", "Coach from the touchline"], ["text", "Text commentary", "The classic live ticker"]];
async function startLive() {
  const c = myClub(), [h, a, cup] = nextTie(), si = h === c.key ? 0 : 1, st = S.settings, [lu] = userLineup(), slots = slotsOf(c.tactic.f);
  const men = lu.map((id, i) => [id, slots[i]]).filter(x => x[0] && x[1] !== "GK"); if (!men.some(x => x[0] === st.lock)) st.lock = (men.find(x => P(x[0]).cr) || men.find(x => x[1] === "ST") || men[0])[0];
  let boost = 0;
  const draw = el => {
    el.innerHTML = `<div class="modes">${MODES.map(([k, l, d]) => `<button class="mode ${st.mode === k ? "on" : ""}" data-m="${k}"><b>${l}</b><span>${d}</span></button>`).join("")}</div>
      ${st.mode === "one" ? `<label class="f" for="lk">Play as</label><select id="lk">${men.map(([id, s]) => `<option value="${id}" ${id === st.lock ? "selected" : ""}>${s} · ${esc(P(id).name)} (${P(id).ovr})${P(id).cr ? " ★" : ""}</option>`).join("")}</select>` : ""}
      ${st.mode !== "text" ? `<label class="f">Difficulty</label><div class="seg wrapseg" id="df">${DIFFS.map((d, i) => `<button data-d="${i}" class="${st.diff === i ? "on" : ""}">${d[0]}</button>`).join("")}</div>
      <label class="f">Half length</label><div class="seg wrapseg" id="hl">${[1, 2, 3, 4, 6].map(n => `<button data-h="${n}" class="${st.half === n ? "on" : ""}">${n} min</button>`).join("")}</div>` : ""}
      <label class="f">Substitutes</label><button class="btn block" id="bn" style="display:block;font-weight:500;text-align:start;height:auto;padding:10px 12px;line-height:1.35"><span class="small">${userLineup()[1].map(id => esc(P(id).name.split(" ").slice(-1)[0])).join(", ")}</span> <b class="small">Change</b></button>
      <label class="f" for="tt">Team talk</label><select id="tt"><option value="-1">Say nothing</option>${TALKS.map((t, i) => `<option value="${i}" ${st.tt === i ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>
      <p><button class="btn pri block play" id="ko">Kick off</button></p>${st.mode !== "text" ? `<p class="small muted">Play sideways, top of the phone to the left. Turn on your iPhone's rotation lock first and the picture never flips.</p>` : ""}`;
    el.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { st.mode = b.dataset.m; draw(el); }); el.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { st.diff = +b.dataset.d; draw(el); }); el.querySelectorAll("[data-h]").forEach(b => b.onclick = () => { st.half = +b.dataset.h; draw(el); });
    const lk = el.querySelector("#lk"); if (lk) lk.onchange = () => { st.lock = +lk.value; }; el.querySelector("#tt").onchange = e => { st.tt = +e.target.value; }; el.querySelector("#bn").onclick = () => closeSheet("bench"); el.querySelector("#ko").onclick = () => { Sound.on = st.sound; if (st.mode !== "text") Sound.start(); closeSheet("go"); };
  };
  for (; ;) { const r = await sheet(`${short(C(h))} v ${short(C(a))}`, "", { mount: draw }); if (r === "go") break; if (r !== "bench") return; await benchMenu(); save(); }
  const m = cup ? tieMatch(cup) : newMatch(h, a); m.exp = [expPts(m, 0), expPts(m, 1)]; let react = "";
  if (st.tt >= 0) { const cx = talkContext(m, si), [v, re] = talkEffect(st.tt, cx); m.sides[si].talk = talkMult(v, S.mgr.skills.Motivation); boost = v * 1.2; react = re; m.dirty = true; }
  if (st.mode !== "text") {
    app.innerHTML = `<div class="loadmsg">Teams are in the tunnel…</div>`; if (hero) { hero.dispose(); hero = null; }
    try { await playMatch3D(m, { si, user: true, mode: st.mode, lock: st.lock, cup, boost }); await concludeMatch(m, si, cup); return; }
    catch (e) { console.error(e); toast("3D isn't available here, so this match uses text commentary."); if (m.done) return concludeMatch(m, si, cup); }
  }
  live = { m, si, cup, stage: "pre", feed: [], timer: null, extra1: ri(0, 2), extra2: ri(2, 6) }; if (react) live.feed.push([0, "talk", si, react]); renderLive(); runTo(45 + live.extra1, "ht");
}
const TALKS = ["Calm: \u201cNo pressure, go and enjoy it.\u201d", "Motivate: \u201cShow them what you can do.\u201d", "Demand: \u201cI expect nothing less than a win.\u201d", "Passionate: \u201cFight for the badge!\u201d"];
async function teamTalk(ctx, title) {
  const i = await choose(title, TALKS.map(t => ({ label: esc(t) })).concat([{ label: "Say nothing" }]), `Situation: <b>${ctx}</b>.`);
  if (i === null || i === 4) return;
  const [s, react] = talkEffect(i, ctx);
  live.m.sides[live.si].talk = talkMult(s, S.mgr.skills.Motivation); live.m.dirty = true;
  live.feed.unshift([live.m.minute, "talk", live.si, react]); renderLive();
}
function runTo(end, stage) {
  const sp = SPEEDS[S.settings.speed];
  live.stage = "running";
  const step = () => {
    if (!live) return;
    const evs = playUntil(live.m, live.m.minute + 1, live.si, S.settings.autoSubs);
    evs.forEach(e => live.feed.unshift(e));
    if (live.m.minute >= end) { live.stage = stage; renderLive(); if (stage === "ft") fullTime(); return; }
    if (sp) { renderLive(); live.timer = setTimeout(step, evs.some(e => e[1] === "goal") ? sp * 8 : sp); }
    else step();
  };
  step();
}
function renderLive() {
  const { m, si, stage } = live, [h, a] = m.sides;
  const min = m.minute;
  const pausedBtns = stage === "ht" || stage === "70" ? `<div class="row2" style="margin-top:12px">
      <button class="btn" data-a="liveSub">Substitution</button><button class="btn" data-a="liveTac">Tactics</button>
      <button class="btn" data-a="liveRatings">Ratings</button>${stage === "ht" ? `<button class="btn" data-a="liveTalk">Team talk</button>` : `<span></span>`}
    </div><p><button class="btn pri block" data-a="liveGo">${stage === "ht" ? "Start second half" : "Play on"}</button></p>` : "";
  const label = stage === "ht" ? "Half-time" : stage === "70" ? "70 minutes" : stage === "ft" ? "Full-time" : `${min}'`;
  app.innerHTML = `<div class="wrap">
    <div class="card">
      <div class="score">
        <div class="tm">${crest(h.key, 52)}${esc(short(C(h.key)))}</div>
        <div><div class="big">${h.goals}–${a.goals}</div><div class="cond" style="font-size:20px;font-weight:600">${label}</div></div>
        <div class="tm">${crest(a.key, 52)}${esc(short(C(a.key)))}</div>
      </div>
      <div class="bar" style="margin-top:12px"><i style="width:${Math.min(100, min / 0.9)}%;background:var(--acc)"></i></div>
      <div class="small muted" style="text-align:center;margin-top:6px">Possession ${Math.round(100 * m.pacc[0] / Math.max(1, m.pacc[0] + m.pacc[1]))}% · Shots ${h.shots}–${a.shots} · On target ${h.onT}–${a.onT}</div>
      ${pausedBtns}
      ${stage === "running" ? `<div class="row2" style="margin-top:10px"><button class="btn" data-a="liveSpeed">Speed: ${S.settings.speed}</button><button class="btn" data-a="liveSkip">Skip ahead</button></div>` : ""}
    </div>
    <div class="card"><div class="feed">${live.feed.map(e => {
      const [mn, kind, side, text] = e;
      const cls = kind === "goal" ? `goal ${side === si ? "me" : "them"}` : kind;
      const ic = { goal: "var(--acc)", yellow: "#f5c518", red: "#e5484d", injury: "#b07cff", sub: "#4aa3ff", talk: "var(--good)" }[kind];
      return `<div class="ev ${cls}"><span class="mn">${mn}'</span>${ic ? `<span class="ic" style="background:${ic}"></span>` : `<span class="ic"></span>`}<span>${esc(text)}</span></div>`;
    }).join("") || `<p class="muted small">Kick-off coming up…</p>`}</div></div></div>`;
}
async function liveSub() {
  const side = live.m.sides[live.si];
  if (side.subs >= 5) { toast("All 5 substitutions used."); return; }
  const on = side.on;
  const i = await choose(`Who comes off? (${side.subs}/5 used)`, on.map(([s, id]) => id ? { label: `${s} · ${esc(P(id).name)}`, sub: `Rating ${(side.ratings[id] || 6.5).toFixed(1)} · fitness ${Math.round(clamp(curFit(side, id, live.m.minute), 0, 100))}%` } : { label: `${s} · empty slot` }));
  if (i === null) return;
  const [slot, outId] = on[i];
  const bench = side.bench.filter(b => avail(P(b)));
  if (!bench.length) { toast("Nobody available on the bench."); return; }
  const j = await choose("Who goes on?", bench.map(b => ({ label: esc(P(b).name), sub: `${posStr(P(b))} · OVR ${P(b).ovr} · ${pct(posFit(P(b).positions, slot))} fit at ${slot}`, right: ovrB(P(b).ovr) })));
  if (j === null) return;
  substitute(live.m, live.si, outId, bench[j]);
  live.feed.unshift(live.m.events[live.m.events.length - 1]); renderLive();
}
async function liveTac() {
  const t = live.m.sides[live.si].tactic;
  const i = await choose("Touchline instructions", [
    { label: `Mentality: ${MENT[t.m]}`, sub: "Tap to change" }, { label: `Pressing: ${PRESS[t.p]}` }, { label: `Tempo: ${TEMPO[t.t]}` }]);
  if (i === null) return;
  const [dict, key, vals] = [[MENT, "m", [-2, -1, 0, 1, 2]], [PRESS, "p", [-1, 0, 1]], [TEMPO, "t", [-1, 0, 1]]][i];
  const j = await choose("Choose", vals.map(v => ({ label: dict[v] + (v === t[key] ? " (current)" : "") })));
  if (j === null) return;
  t[key] = vals[j]; live.m.dirty = true;
  live.feed.unshift([live.m.minute, "talk", live.si, `Instruction: ${dict[vals[j]]}.`]); renderLive();
}
function liveRatings() {
  const side = live.m.sides[live.si];
  info("On the pitch", `<table class="t"><tr><th class="l">Pos</th><th class="l">Player</th><th>Rating</th><th>Fitness</th></tr>${side.on.map(([s, id]) => id ? `<tr><td class="l">${s}</td><td class="l">${esc(P(id).name)}</td><td>${(side.ratings[id] || 6.5).toFixed(1)}</td><td class="${fitCls(curFit(side, id, live.m.minute))}">${Math.round(clamp(curFit(side, id, live.m.minute), 0, 100))}%</td></tr>` : `<tr><td class="l">${s}</td><td class="l muted">empty</td><td></td><td></td></tr>`).join("")}</table>`);
}
function liveGo() {
  if (live.stage === "ht") runTo(70, "70");
  else if (live.stage === "70") runTo(90 + live.extra2, "ft");
}
async function fullTime() {
  const m = live.m; finishMatch(m); if (needPens(live.cup, m.sides[0].goals, m.sides[1].goals)) m.pens = simPens();
  await resultSheet(m, live.si);
  const done = live; live = null; clearTimeout(done.timer);
  await concludeMatch(m, done.si, done.cup);
}
function resultSheet(m, si) {
  const [h, a] = m.sides, side = m.sides[si];
  const sc = s => s.scorers.map(([mn, id]) => `${esc(P(id).name.split(" ").slice(-1)[0])} ${mn}'`).join(", ") || "-";
  const rows = Object.entries(side.played).sort((x, y) => x[1] - y[1]).map(([id, st]) => {
    const r = side.ratings[id];
    return `<tr><td class="l">${esc(P(+id).name)}${side.starters.includes(+id) ? "" : ` <span class="muted small">(${st}')</span>`}</td><td>${pos0(P(+id))}</td><td class="${r >= 7.5 ? "good" : r < 6 ? "bad" : ""}"><b>${r.toFixed(1)}</b></td></tr>`;
  }).join("");
  const motm = m.motm || null;
  return info(`${short(C(h.key))} ${h.goals}–${a.goals} ${short(C(a.key))}`, `${m.pens ? `<p><b>${m.pens[0]}–${m.pens[1]} on penalties</b></p>` : ""}<p class="small"><b>${esc(short(C(h.key)))}:</b> ${sc(h)}<br><b>${esc(short(C(a.key)))}:</b> ${sc(a)}</p>
    <p class="small muted">Possession ${m.possFinal}% · Shots ${h.shots}–${a.shots} · On target ${h.onT}–${a.onT}</p>
    <table class="t"><tr><th class="l">Your players</th><th>Pos</th><th>Rating</th></tr>${rows}</table>`, "Continue");
}
async function concludeMatch(m, si, cup) {
  const comp = cup ? tieComp() : null; if (cup) playCupRound(m); else playMatchday(m);
  const side = m.sides[si], opp = m.sides[1 - si], my = side.goals, op = opp.goals;
  if (m.motm) toast(`Man of the Match: ${P(m.motm[0]).name} (${m.motm[1].toFixed(1)})`);
  if (S.mgr.club || S.sackedFlag) {
    const i = await choose("Post-match words", [{ label: "Praise the performance" }, { label: "Criticise the performance" }, { label: "Keep it neutral" }], null, true);
    let d = 0, t = "";
    if (i === 0) { d = my >= op ? 4 : -2; t = my >= op ? "The players appreciate it." : "Some players think the praise is undeserved."; }
    else if (i === 1) { d = my > op ? -4 : 2; t = my <= op ? "The players accept it and vow to respond." : "The players feel that's unfair after a win."; if (my <= op) addXp("Motivation", 1); }
    Object.keys(side.played).forEach(id => { const p = P(+id); p.morale = clamp(p.morale + d - (p.pers === "Temperamental" && i === 1 ? 3 : 0), 0, 100); });
    if (t) toast(t);
  }
  if (S.sackedFlag) { S.sackedFlag = false; await info("Sacked", `<p>${esc(S.inbox[0].body).replace(/\n/g, "<br>")}</p>`); S.inbox[0].read = true; }
  const cr = Object.keys(side.played).map(id => P(+id)).filter(p => p.cr && p.club === side.key); if (cr.length) await devReport(cr, side);
  save(true);
  if (cup) cupRoundUp(comp); else roundUp();
}
async function quickSim() {
  const c = myClub(); const [h, a, cup] = nextTie();
  const m = cup ? tieMatch(cup) : newMatch(h, a); m.exp = [expPts(m, 0), expPts(m, 1)];
  const si = h === c.key ? 0 : 1;
  playUntil(m, 90, si, true); playUntil(m, 90 + ri(1, 5), si, true); finishMatch(m); if (needPens(cup, m.sides[0].goals, m.sides[1].goals)) m.pens = simPens();
  await resultSheet(m, si);
  await concludeMatch(m, si, cup);
}
function roundUp() {
  const md = S.md - 1, L = S.lg[myLg()], res = L.results[md] || [];
  const nw = S.news.filter(n => n.w.startsWith(`MD${md} `) && (!n.l || n.l === myLg())).slice(0, 6);
  view = "home";
  sheet(`Matchday ${md} round-up`, `<table class="t">${res.map(r => `<tr class="${[r.h, r.a].includes(S.mgr.club) ? "me" : ""}"><td class="l" style="text-align:end;width:42%">${esc(short(C(r.h)))}</td><td style="text-align:center"><b>${r.hg}–${r.ag}</b></td><td class="l" style="width:42%">${esc(short(C(r.a)))}</td></tr>`).join("")}</table>
    ${nw.length ? `<h3 style="margin-top:14px">News</h3>${nw.map(n => `<p class="small" style="margin:4px 0">${esc(n.t)}</p>`).join("")}` : ""}
    ${S.jobOffers.length ? `<p class="warn"><b>★ You have job offers in the Job centre.</b></p>` : ""}
    <p><button class="btn pri block" data-r="ok">Continue</button></p>`).then(() => render());
  render();
}
function cupRoundUp(c) {
  const l = c.log[c.log.length - 1], me = S.mgr.club, mine = l.ties.find(t => t.h === me || t.a === me); view = "home"; let head = "";
  if (mine && l.k === "lg") head = `<p>You are now <b>${cupPos(c)}</b>. ${c.r < 8 ? "The top 8 go straight to the last 16, 9 to 24 play off." : ""}</p>`;
  else if (mine && l.k === "l1") head = `<p>The second leg is next week.</p>`;
  else if (mine) head = `<p class="${mine.w === me ? "good" : "bad"}"><b>${mine.w === me ? (c.champion === me ? `You win the ${cupName(c.id)}!` : "You go through!") : c.champion ? "So close. You lost the final." : "You are out."}</b></p>`;
  sheet(`${cupName(c.id)}: ${l.n}`, `${head}<table class="t">${l.ties.slice().sort((a, b) => (b === mine) - (a === mine)).map(tieRow).join("")}</table><p><button class="btn pri block" data-r="ok">Continue</button></p>`).then(() => render()); render();
}
const tieRow = t => `<tr class="${[t.h, t.a].includes(S.mgr.club) ? "me" : ""}"><td class="l" style="text-align:end;width:42%;white-space:normal">${t.w === t.h ? `<b>${esc(short(C(t.h)))}</b>` : esc(short(C(t.h)))}</td><td style="text-align:center"><b>${t.hg == null ? "v" : `${t.hg}–${t.ag}`}</b>${t.f ? `<br><span class="small muted">${t.hg == null ? `1st leg ${t.f[0]}–${t.f[1]}` : `agg ${t.hg + t.f[0]}–${t.ag + t.f[1]}`}</span>` : ""}${t.pen ? `<br><span class="small muted">${t.pen[0]}–${t.pen[1]} p</span>` : ""}</td><td class="l" style="width:42%;white-space:normal">${t.w === t.a ? `<b>${esc(short(C(t.a)))}</b>` : esc(short(C(t.a)))}</td></tr>`;
function devReport(ps, side) {
  return info("Your created players", ps.map(p => `<div class="devr"><b>${esc(p.name)}</b> · rating ${(side.ratings[p.id] || 6.5).toFixed(1)}<br><span class="small muted">+${p.cr.last} XP · ${p.cr.pts} skill point${p.cr.pts === 1 ? "" : "s"} ready${p.cr.auto ? " (spent automatically)" : ""} · OVR ${p.ovr}</span></div>`).join(""), "Continue");
}
function seasonEnd() {
  const yr = S.year, sm = endSeason();
  save(true);
  const u = sm.user;
  const L = sm.lgs[sm.mine], n = L.table.length, lg = LEAGUES[sm.mine];
  app.innerHTML = `<div class="hero"><p class="small">End of season ${esc(seasonLabel(yr))}</p><h1 style="font-size:40px">${esc(C(L.champion).name)} are champions</h1>
    ${u ? `<p>You finished <b>${u.pos}${ordinal(u.pos)}</b> with ${esc(u.club)} (target ${u.target}${ordinal(u.target)}). Reputation ${u.rep >= 0 ? "+" : ""}${u.rep}, now ${Math.round(S.mgr.rep)} (${repLabel(S.mgr.rep).toLowerCase()}). ${u.pts ? `You earned ${u.pts} skill point${u.pts > 1 ? "s" : ""}.` : "Every manager attribute is at its maximum, so there are no more points to earn."}${u.dismissed ? (S.sandbox ? " <b>Your club went down. Pick a new club in the Job centre.</b>" : " <b>The board has dismissed you.</b>") : ""}</p>` : ""}</div>
  <div class="wrap">
    <div class="card"><h3>Champions of Europe's leagues</h3>${Object.entries(sm.lgs).map(([l, x]) => `<div class="li">${crest(x.champion, 32)}<span class="main"><span class="nm">${esc(C(x.champion).name)}</span><span class="sub">${LEAGUES[l].name}</span></span></div>`).join("")}</div>
    <div class="card"><h3>Cup winners</h3>${sm.cups.map(([id, k, n]) => `<div class="li">${crest(k, 32)}<span class="main"><span class="nm">${esc(n)}</span><span class="sub">${cupName(id)}</span></span></div>`).join("")}</div>
    <div class="card"><h3>${lg.name} final table</h3><table class="t"><tr><th class="l">#</th><th class="l">Club</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th></tr>${L.table.map(([k, r], i) => `<tr class="${u && k === u.key ? "me" : ""}"><td class="l">${i + 1}</td><td class="l ${i >= n - lg.down ? "bad" : i < lg.euro ? "good" : ""}">${esc(short(C(k)))}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf - r.ga}</td><td><b>${r.pts}</b></td></tr>`).join("")}</table></div>
    <div class="card"><h3>Awards</h3><div class="kv">${Object.entries(L.awards).map(([k, [nm, c, note]]) => `<div>${esc(k)}</div><div><b>${esc(nm)}</b><br><span class="small muted">${esc(c)} · ${esc(note)}</span></div>`).join("")}</div></div>
    <div class="card"><p class="bad"><b>Relegated:</b> ${L.relegated.map(k => esc(C(k).name)).join(", ")}</p><p class="good"><b>Promoted:</b> ${L.promoted.map(k => esc(C(k).name)).join(", ")}</p>
      ${sm.leftFree && sm.leftFree.length ? `<p class="warn small"><b>Left on free transfers:</b> ${sm.leftFree.map(esc).join(", ")}</p>` : ""}
      ${sm.retiredFormer && sm.retiredFormer.length ? `<p class="small muted">Your former players who retired: ${sm.retiredFormer.map(esc).join(", ")}. Some may now be available as staff.</p>` : ""}</div>
    ${sm.youth ? `<div class="card"><h3>Youth intake</h3>${sm.youth.map(([nm, p, o, pt]) => `<p class="small" style="margin:4px 0">${esc(nm)} (${p}) · OVR ${o} · POT ${pt}</p>`).join("")}</div>` : ""}
    <button class="btn pri block" data-a="go" data-v="home">On to ${esc(seasonLabel(S.year))}</button></div>`;
  window.scrollTo(0, 0);
}
// ---------------------------------------------------------------- squad & players
const mineLoan = p => !!(p.loan && S.mgr.club && p.loan.from === S.mgr.club);
function playerRow(p, right) {
  const st = p.injury ? `<span class="bad small"> · INJ ${p.injury}w</span>` : p.susp ? `<span class="bad small"> · SUS</span>` : p.loan ? `<span class="warn small"> · on loan${mineLoan(p) ? ` at ${esc(short(C(p.club)))}` : ` from ${esc(short(C(p.loan.from)))}`}</span>` : p.listed ? `<span class="warn small"> · listed</span>` : p.ll ? `<span class="warn small"> · for loan</span>` : "";
  const mine = p.club === S.mgr.club;
  const sub = mine ? `${posStr(p)} · ${p.age} · <span class="${fitCls(p.fitness)}">${Math.round(p.fitness)}%</span> · <span class="${moraleTxt(p.morale)[1]}">${moraleTxt(p.morale)[0]}</span> · ${p.season.apps}/${p.season.goals}/${p.season.assists}`
    : `${posStr(p)} · ${p.age} · ${p.club ? esc(short(C(p.club))) : "Free agent"}${p.club ? ` · ${money(value(p))}` : ""} · POT ${knownPot(p)}`;
  return `<button class="li" data-a="player" data-v="${p.id}">${ovrB(p.ovr)}<span class="main"><span class="nm">${p.cr ? '<span class="star">★</span> ' : ""}${esc(p.name)}${isFormer(p.id) && !mine ? ' <span class="warn">former</span>' : ""}</span><span class="sub">${sub}${st}</span></span>${right || ""}</button>`;
}
VIEWS.squad = () => {
  const c = myClub(), t = tab.sq || "first", out = loansOut(), yo = u21s(), tr = trialists(), first = squad(c.key).filter(p => !p.u21);
  const ord = {}; POS.forEach((p, i) => ord[p] = i);
  const srt = a => sortBy === "pos" ? a.sort((x, y) => ord[pos0(x)] - ord[pos0(y)] || y.ovr - x.ovr) : a.sort((x, y) => y.ovr - x.ovr);
  const tabs = `<div class="seg wrapseg three">${[["first", `Seniors ${first.length}`], ["u21", `U21 ${yo.length}${tr.length ? " ●" : ""}`], ["loan", `Loans ${out.length + loansIn().length}`]].map(([k, l]) => `<button class="${t === k ? "on" : ""}" data-a="sqtab" data-v="${k}">${l}</button>`).join("")}</div>`;
  const sorts = `<div class="seg"><button class="${sortBy === "pos" ? "on" : ""}" data-a="sort" data-v="pos">By position</button><button class="${sortBy === "ovr" ? "on" : ""}" data-a="sort" data-v="ovr">By rating</button><button data-a="plan">Season plan</button></div>`;
  if (t === "u21") {
    const u = S.u21 || newU21(), n = u.w + u.d + u.l;
    return tabs + (tr.length ? `<div class="card hot"><h3>Youth intake</h3><p class="small muted">Sign the ones you want. Anyone unsigned leaves when the season ends.</p><div class="list">${tr.sort((a, b) => b.pot - a.pot).map(p => `<button class="li" data-a="trial" data-v="${p.id}">${ovrB(p.ovr)}<span class="main"><span class="nm">${esc(p.name)}</span><span class="sub">${posStr(p)} · ${p.age} · ${esc(p.nat)} · could reach ${potBand(p)}</span></span><span class="pill good">Sign</span></button>`).join("")}</div>${tr.length > 1 ? `<button class="btn block" data-a="trialAll">Sign all ${tr.length}</button>` : ""}</div>` : "") +
      `<div class="card"><h3>U21 season</h3>${n ? `<p>Won ${u.w}, drawn ${u.d}, lost ${u.l} · goals ${u.gf}–${u.ga}</p>${u.log.slice(0, 5).map(g => `<p class="small" style="margin:5px 0"><b class="${g[2] > g[3] ? "good" : g[2] < g[3] ? "bad" : ""}">${g[2]}–${g[3]}</b> v ${esc(g[1])}${g[4] ? ` · ${esc(g[4])}` : ""} <span class="muted">· best: ${esc(g[5])}</span></p>`).join("")}` : `<p class="small muted">The U21s play every matchday, and players improve by getting games. Results show up here.</p>`}</div>${sorts}
      <p class="small muted">${yo.length} players. Tap one to promote, loan out or sell him.${S.intake && S.intake.year === S.year ? "" : " The next youth intake arrives around Matchday 24."}</p>
      <div class="card"><div class="list">${srt(yo).map(p => { const y = p.yu || [0, 0, 0, 0]; return `<button class="li" data-a="player" data-v="${p.id}">${ovrB(p.ovr)}<span class="main"><span class="nm">${esc(p.name)}</span><span class="sub">${posStr(p)} · ${p.age} · POT ${p.pot} · ${y[0]} apps, ${y[1]} goals${y[0] ? `, avg ${(y[3] / y[0]).toFixed(1)}` : ""}${p.injury ? ` · <span class="bad">INJ ${p.injury}w</span>` : ""}${p.ll ? ' · <span class="warn">for loan</span>' : ""}</span></span></button>`; }).join("")}</div></div>`;
  }
  if (t === "loan") {
    const li = loansIn(), row = p => { const L = p.loan, n = p.season.apps - L.a0, o = mineLoan(p); return `<button class="li" data-a="player" data-v="${p.id}">${ovrB(p.ovr)}<span class="main"><span class="nm">${esc(p.name)}</span><span class="sub">${posStr(p)} · ${p.age} · ${o ? "at" : "from"} ${esc(short(C(o ? p.club : L.from)))} until ${L.md === 19 ? "January" : `June ${L.yr + 1}`}<br>${n} apps, ${p.season.goals} goals${n ? `, avg ${avgR(p).toFixed(1)}` : ""} · ${o ? "they" : "you"} pay ${Math.round(L.w * 100)}%${L.opt ? ` · option ${money(L.opt)}` : ""}</span></span></button>`; };
    return tabs + `<div class="card"><h3>Out on loan</h3><div class="list">${out.map(row).join("") || `<p class="small muted">Nobody. Open a player's profile and tap Loan out to find him a club.</p>`}</div></div><div class="card"><h3>Borrowed</h3><div class="list">${li.map(row).join("") || `<p class="small muted">Nobody. Look in Transfers > Loans for players you can borrow.</p>`}</div></div>`;
  }
  return tabs + `<button class="btn pri block" data-a="create" style="margin-bottom:12px">Create a player</button>${sorts}
  <p class="small muted">Strength ${strength(c.key).toFixed(1)} · Wages £${wageBill(c.key)}k of £${c.wb}k/wk · Apps/Goals/Assists shown</p>
  <div class="card"><div class="list">${srt(first).map(p => playerRow(p)).join("")}</div></div>`;
};
const attrBars = p => `<div class="ab">${ATTR.map((n, i) => (i === 8) !== (pos0(p) === "GK") && i === 8 ? "" : `<div><span>${n}</span><b class="${ovrCls(p.a[i]) === "o1" ? "" : ""}">${p.a[i]}</b><i><u style="width:${p.a[i]}%;background:${p.a[i] >= 85 ? "var(--good)" : p.a[i] >= 70 ? "var(--acc)" : p.a[i] >= 50 ? "var(--warn)" : "var(--mute)"}"></u></i></div>`).join("")}</div>`;
async function devSheet(p) {
  const c = p.cr;
  await sheet(`Develop ${p.name}`, "", { mount: function draw(el) {
    el.innerHTML = `<p>OVR <b>${p.ovr}</b> · <b>${c.pts}</b> skill points · ${c.xp}/60 XP to the next</p><div class="bar"><i style="width:${c.xp / .6}%"></i></div>
      <p class="small muted">He earns XP by playing, scoring and assisting, and 50% more when you control him. Raising a high attribute costs more points.</p>
      ${ATTR.map((n, i) => i === 8 && pos0(p) !== "GK" ? "" : `<div class="dv"><span>${n}</span><b>${p.a[i]}</b><button class="btn" data-u="${i}" ${c.pts < upCost(p.a[i]) || p.a[i] >= 99 ? "disabled" : ""}>+1 for ${upCost(p.a[i])}</button></div>`).join("")}
      <label class="f" for="gr">Growth speed</label><select id="gr">${Object.keys(GROWTH).map(g => `<option ${c.growth === g ? "selected" : ""} value="${g}">${g}${g === "Manual" ? " (no XP, no ageing, edit by hand)" : ` (${GROWTH[g]}x XP)`}</option>`).join("")}</select>
      <label class="f" for="fo">Training focus</label><select id="fo"><option value="-1">Balanced for his position</option>${ATTR.map((n, i) => i === 8 && pos0(p) !== "GK" ? "" : `<option value="${i}" ${c.focus === i ? "selected" : ""}>${n}</option>`).join("")}</select>
      <label class="ck"><input type="checkbox" id="au" ${c.auto ? "checked" : ""}> Spend points automatically</label><p><button class="btn pri block" data-r="ok">Done</button></p>`;
    el.querySelectorAll("[data-u]").forEach(b => b.onclick = e => { e.stopPropagation(); spendAttr(p, +b.dataset.u); draw(el); }); el.querySelector("#gr").onchange = e => { c.growth = e.target.value; draw(el); }; el.querySelector("#fo").onchange = e => { c.focus = +e.target.value; }; el.querySelector("#au").onchange = e => { c.auto = e.target.checked; if (c.auto) autoSpend(p); draw(el); };
  } });
}
async function playerSheet(id) {
  const p = P(id); const mine = S.mgr.club && p.club === S.mgr.club;
  const st = p.season, cr = p.career, mt = moraleTxt(p.morale);
  const ps = S.mgr.pstats[p.id];
  let acts = "";
  const L = p.loan, yu = p.yu;
  if (p.retired) acts = "";
  else if (mineLoan(p)) acts = `<div class="row2">${L.rec ? `<button class="btn pri" data-r="recall">Recall him</button>` : `<button class="btn" disabled>No recall clause</button>`}<button class="btn" data-r="renew0" disabled>Out on loan</button></div>`;
  else if (mine && L) acts = `<div class="row2">${L.opt ? `<button class="btn pri" data-r="option">Buy for ${money(L.opt)}</button>` : ""}<button class="btn" data-r="sendback">End the loan</button></div>`;
  else if (p.trial) acts = `<p><button class="btn pri block" data-r="signtrial">Sign to the U21s</button></p>`;
  else if (mine) acts = `<div class="row2"><button class="btn pri" data-r="loanout">Loan out</button>${p.u21 ? `<button class="btn pri" data-r="promote">Move to first team</button>` : canU21(p) ? `<button class="btn" data-r="demote">Send to U21s</button>` : ""}<button class="btn" data-r="ll">${p.ll ? "Remove from loan list" : "Loan list"}</button><button class="btn" data-r="renew">New contract</button><button class="btn" data-r="list">${p.listed ? "Unlist" : "Transfer list"}</button><button class="btn" data-r="offer">Offer to clubs</button><button class="btn dang" data-r="release">Release</button></div>${p.cr ? `<p><button class="btn pri block" data-r="dev">Develop (${p.cr.pts} skill points)</button></p>` : ""}`;
  else if (S.mgr.club) acts = `<div class="row2">${p.club ? `<button class="btn pri" data-r="bid">Make a bid</button><button class="btn" data-r="borrow">Ask to borrow</button>` : `<button class="btn pri" data-r="sign">Offer contract</button>`}<button class="btn" data-r="scout">Scout (${S.scout} left)</button><button class="btn" data-r="short">${S.shortlist.includes(p.id) ? "Remove from shortlist" : "Shortlist"}</button></div>`;
  const intr = !mine && S.mgr.club && !p.retired ? interest(p, S.mgr.club)[1] : null;
  const r = await sheet(p.name, `
    <div style="display:flex;gap:12px;align-items:center;margin-bottom:10px">${p.club ? crest(p.club, 44) : ""}<div style="flex:1"><b>${posStr(p)}</b> · Age ${p.age} · ${p.retired ? "Retired" : p.club ? esc(C(p.club).name) : "Free agent"}<br><span class="small muted">${esc(p.pers)}${p.promise && mine ? ` · Promised: ${esc(p.promise)}` : ""}</span></div><div style="text-align:center"><div class="stat">${p.ovr}</div><div class="small muted">POT ${mine || mineLoan(p) ? p.pot : p.trial ? potBand(p) : knownPot(p)}</div></div></div>
    ${L ? `<p class="warn small">On loan from ${esc(C(L.from).name)} to ${esc(C(p.club).name)} until ${L.md === 19 ? "January" : `June ${L.yr + 1}`}${L.opt ? `, option to buy ${money(L.opt)}` : ""}</p>` : ""}${p.u21 && mine ? `<p class="small">U21 squad${yu ? `: ${yu[0]} apps, ${yu[1]} goals, ${yu[2]} assists${yu[0] ? `, avg ${(yu[3] / yu[0]).toFixed(1)}` : ""}` : ""}</p>` : ""}${p.injury ? `<p class="bad small">Injured: ${esc(p.injName)}, out ${p.injury} more matchday(s)</p>` : ""}${p.susp ? `<p class="bad small">Suspended for ${p.susp} match(es)</p>` : ""}
    <div class="kv">
      ${p.club ? `<div>Value</div><div>${money(value(p))}${!mine ? ` (asking ~${money(askingPrice(p, S.mgr.club))})` : ""}</div><div>Wage</div><div>£${p.wage}k/wk</div><div>Contract</div><div>June ${p.ce}</div>` : p.retired ? "" : `<div>Wage expectation</div><div>~£${baseWage(p.ovr)}k/wk</div>`}
      <div>Fitness</div><div class="${fitCls(p.fitness)}">${Math.round(p.fitness)}%</div><div>Morale</div><div class="${mt[1]}">${mt[0]}</div>
      <div>Form</div><div>${p.form.map(x => x.toFixed(1)).join(" ") || "-"}</div>
      <div>This season</div><div>${st.apps} apps, ${st.goals} goals, ${st.assists} assists${st.apps ? `, avg ${avgR(p).toFixed(2)}` : ""}</div>
      <div>Career (in game)</div><div>${cr.apps + st.apps} apps, ${cr.goals + st.goals} goals</div>
      ${intr ? `<div>Interest in you</div><div>${esc(intr)}</div>` : ""}
    </div>
    ${ps ? `<p class="warn small">★ Played for you: ${ps[0]} apps, ${ps[1]} goals, ${ps[2]} assists (last at ${esc(ps[3])})</p>` : ""}
    ${p.log.length ? `<h3 style="margin-top:12px">History</h3><table class="t"><tr><th class="l">Season</th><th class="l">Club</th><th>Apps</th><th>Gls</th><th>OVR</th></tr>${p.log.slice(-6).reverse().map(l => `<tr><td class="l">${esc(l.year)}</td><td class="l">${esc(l.club)}</td><td>${l.apps}</td><td>${l.goals}</td><td>${l.ovr}</td></tr>`).join("")}</table>` : ""}
    <h3 style="margin-top:12px">Attributes</h3>${attrBars(p)}
    <p class="small muted">${p.ft === "L" ? "Left" : "Right"} foot · weak foot ${p.wf}/5 · skill ${p.sm}/5 · ${p.ht} cm${p.nat ? ` · ${esc(p.nat)}` : ""}${traitsOf(p).length ? `<br>Traits: ${traitsOf(p).map(esc).join(", ")}` : ""}</p>
    <div style="margin-top:14px">${acts}<p><button class="btn block" data-r="edit">Edit ratings and looks</button></p></div>`);
  if (!r) return;
  if (r === "edit") { openCreator(p); return; }
  if (r === "dev") { await devSheet(p); render(); return; }
  if (r === "loanout") await loanOutFlow(p);
  else if (r === "borrow") await borrowFlow(p);
  else if (r === "promote") { p.u21 = false; toast(`${p.name} joins the first team.`); }
  else if (r === "demote") { p.u21 = true; const c = myClub(); if (c.lineup && c.lineup.includes(p.id)) c.lineup = null; toast(`${p.name} will play for the U21s.`); }
  else if (r === "ll") { p.ll = !p.ll; toast(p.ll ? "On the loan list. Offers come in while the window is open." : "Off the loan list."); }
  else if (r === "signtrial") { signTrial(p); toast(`${p.name} signs.`); }
  else if (r === "recall") { if (await confirmBox(`Recall ${p.name}?`, `<p>He leaves ${esc(C(p.club).name)} straight away.</p>`, "Recall")) { returnLoan(p); toast(`${p.name} is back.`); } }
  else if (r === "sendback") { if (await confirmBox(`End the loan?`, `<p>${esc(p.name)} goes back to ${esc(C(p.loan.from).name)} now. The loan fee is not refunded.</p>`, "Send him back")) { returnLoan(p); toast("Loan ended."); } }
  else if (r === "option") { const fee = p.loan.opt; if (fee > myClub().balance) toast(`You need ${money(fee)}.`); else await negotiate(p, false, fee); }
  else if (r === "renew") await negotiate(p, true, 0);
  else if (r === "list") { p.listed = !p.listed; toast(p.listed ? "Transfer listed." : "Removed from the list."); }
  else if (r === "offer") {
    if (!windowOpen()) toast("The transfer window is closed.");
    else { const b = offerToClubs(p); await info("Offers", b.length ? b.map(x => `<p>${esc(C(x.club).name)}: <b>${money(x.fee)}</b></p>`).join("") + `<p class="small muted">Respond in Transfers → Offers.</p>` : "<p>No clubs are interested right now.</p>"); }
  } else if (r === "release") {
    if (await confirmBox(`Release ${p.name}?`, `<p>Paying off his contract costs ${money(releaseCost(p))}.</p>`, "Release")) { releasePlayer(p); toast(`${p.name} released.`); }
  } else if (r === "bid") await makeBid(p);
  else if (r === "sign") await negotiate(p, false, 0);
  else if (r === "scout") { if (S.scout <= 0) toast("No scouting reports left this matchday."); else { const e = scoutP(p); toast(`Scout report: potential around ${e}.`); } await playerSheet(id); }
  else if (r === "short") { if (S.shortlist.includes(p.id)) S.shortlist = S.shortlist.filter(x => x !== p.id); else S.shortlist.push(p.id); toast("Shortlist updated."); }
  render();
}
/* Lending a player: pick a club, then agree terms. */
async function loanOutFlow(p) {
  if (!windowOpen()) { await info("Window closed", `<p>Loans can be agreed while the transfer window is open. ${esc(windowName())}.</p>`); return; }
  if (firstTeam(S.mgr.club).length <= 16 && !p.u21) { await info("Squad too small", "<p>You need at least 16 first-team players.</p>"); return; }
  const key = `${S.year}-${S.md}`; if (!tab.su || tab.su.key !== key) tab.su = { key }; const l = tab.su[p.id] || (tab.su[p.id] = loanSuitors(p));
  if (!l.length) { await info("No takers", `<p>No club has a place for ${esc(p.name)} right now.${p.ovr < 60 ? " At his level he will learn more with the U21s first. Clubs start asking at around 60 overall." : " Try again next matchday, or put him on the loan list."}</p>`); return; }
  const i = await choose(`Loan out ${p.name}`, l.map(o => ({ label: esc(C(o.club).name), sub: `${LEAGUES[C(o.club).lg] ? esc(LEAGUES[C(o.club).lg].country) + (C(o.club).tier === 2 ? ", second tier" : "") : "Abroad"} · ${o.role} · pays ${Math.round(o.w * 100)}% of wages${o.fee ? ` · fee ${money(o.fee)}` : ""}`, right: `<span class="pill ${o.role === "Regular Starter" ? "good" : ""}">Rep ${C(o.club).rep}</span>` })), "Players up to 23 develop fastest where they start every week.");
  if (i !== null) await loanTerms(p, l[i]);
}
const sel = (id, l, o, v) => `<label class="f" for="${id}">${l}</label><select id="${id}">${o.map(([k, t]) => `<option value="${k}" ${k === v ? "selected" : ""}>${t}</option>`).join("")}</select>`;
const PCTS = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(n => [n, `${n}%`]);
const lens = p => LOANLEN.filter(([k]) => (k !== "jan" || S.phase === "preseason" || S.md < 15) && (k !== "two" || p.ce >= S.year + 2)).map(([k, l]) => [k, l]);
function loanTerms(p, o) {
  const c = C(o.club), opts = o.opt ? [[0, "No option"], [r1(o.opt), `${money(o.opt)} (what they want)`], [r1(o.opt * 1.25), money(o.opt * 1.25)], [r1(o.opt * 1.6), money(o.opt * 1.6)]] : [[0, "No option"]];
  return sheet(`${p.name} to ${c.name}`, `<p>They see him as a <b>${o.role.toLowerCase()}</b>.</p>${sel("ll", "Length", lens(p), "end")}<div class="row2"><div>${sel("lw", "Wages they pay", PCTS, Math.round(o.w * 10) * 10)}</div><div><label class="f" for="lf">Loan fee (£m)</label><input id="lf" type="number" inputmode="decimal" step=".1" min="0" value="${o.fee}"></div></div>${sel("lo", "Option to buy", opts, 0)}<label class="ck"><input type="checkbox" id="lr" checked> Recall clause, so you can bring him back early</label><p class="small" id="lx"></p><div class="row2"><button class="btn" data-close>Cancel</button><button class="btn pri" id="lgo">Offer these terms</button></div>`, { mount(el) {
    let n = 0; const g = x => el.querySelector(x); g("#lgo").onclick = () => {
      const t = { len: g("#ll").value, w: +g("#lw").value / 100, fee: Math.max(0, +g("#lf").value || 0), opt: +g("#lo").value, rec: g("#lr").checked, role: o.role }, [a, inf] = loanOutTerms(o, t); n++;
      if (a === "accept" && C(o.club).balance >= t.fee) { startLoan(p, o.club, t); if (tab.su) delete tab.su[p.id]; save(true); toast(`${p.name} joins ${c.name} on loan.`); closeSheet("ok"); return; }
      g("#lx").className = "small bad"; if (a === "reject" || n > 3) { g("#lx").textContent = a === "reject" ? inf : `${c.name} have had enough of the talks.`; g("#lgo").disabled = true; if (tab.su && tab.su[p.id]) tab.su[p.id] = tab.su[p.id].filter(x => x !== o); return; }
      g("#lx").textContent = `Not quite. They offered ${Math.round(o.w * 100)}% of his wages${o.fee ? ` and ${money(o.fee)}` : " and no fee"}${o.opt && !t.opt ? ", and they would like an option to buy" : ""}.`;
    };
  } });
}
async function borrowFlow(p) {
  const c = myClub(); if (!windowOpen()) { await info("Window closed", `<p>Loans can be agreed while the transfer window is open. ${esc(windowName())}.</p>`); return; }
  if (loansIn().length >= 6) { await info("Loan limit", "<p>You already have six borrowed players.</p>"); return; }
  const [ok, why] = canBorrow(p); if (!ok) { await info("No deal", `<p>${esc(why)}</p>`); return; }
  const n = borrowTerms(p), exp = loanRole(p, c.key), hi = p.pot >= 86 && p.age <= 21;
  await sheet(`Borrow ${p.name}`, `<p class="small muted">${esc(C(p.club).name)} · wage £${p.wage}k/wk · wage budget room £${c.wb - wageBill(c.key)}k/wk · budget ${money(c.balance)}</p>${sel("ll", "Length", lens(p), "end")}${sel("lq", "Playing time you promise", [["Regular Starter", "Regular starter"], ["Rotation", "Rotation"], ["Squad Player", "Squad player"]], exp)}<div class="row2"><div>${sel("lw", "Wages you pay", PCTS, Math.round(n.w * 10) * 10)}</div><div><label class="f" for="lf">Loan fee (£m)</label><input id="lf" type="number" inputmode="decimal" step=".1" min="0" value="${n.fee}"></div></div>${sel("lo", "Option to buy", [[0, "No option"], [n.opt, money(n.opt)], [r1(n.opt * 1.2), money(n.opt * 1.2)], [r1(n.opt * 1.5), money(n.opt * 1.5)]], 0)}${hi ? `<p class="small muted">They are unlikely to sell a talent like this.</p>` : ""}<p class="small" id="lx"></p><div class="row2"><button class="btn" data-close>Cancel</button><button class="btn pri" id="lgo">Make the offer</button></div>`, { mount(el) {
    let k = 0; const g = x => el.querySelector(x), say = (t, end) => { g("#lx").className = "small bad"; g("#lx").textContent = t; if (end) g("#lgo").disabled = true; };
    g("#lgo").onclick = () => {
      const t = { len: g("#ll").value, role: g("#lq").value, w: +g("#lw").value / 100, fee: Math.max(0, +g("#lf").value || 0), opt: +g("#lo").value };
      if (t.fee > c.balance) return say("You cannot afford that fee."); if (wageBill(c.key) + p.wage * t.w > c.wb) return say("The board blocks this: it would break the wage budget.");
      const [a, inf] = borrowAnswer(p, t); k++;
      if (a === "accept") { startLoan(p, c.key, t); save(true); toast(`${p.name} joins on loan.`); closeSheet("ok"); return; }
      say(k >= 3 && a !== "reject" ? "Talks have broken down." : inf, a === "reject" || k >= 3);
    };
  } });
}
async function makeBid(p) {
  const c = myClub();
  if (p.loan) { await info("On loan", `<p>${esc(p.name)} is on loan from ${esc(C(p.loan.from).name)}. Bid when he goes back.</p>`); return; }
  if (!windowOpen()) { await info("Window closed", "<p>The transfer window is closed. You can still sign free agents.</p>"); return; }
  const [sc, txt] = interest(p, c.key);
  if (sc < -12) { await info("Not interested", `<p>${esc(p.name)}: ${esc(txt)}. A bid would be pointless.</p>`); return; }
  let def = r1(askingPrice(p, c.key) * .9);
  for (; ;) {
    const fee = await askNum(`Bid for ${p.name}`, "Your bid (£m)", def, 0, Math.floor(c.balance * 10) / 10, .1, `Budget ${money(c.balance)}. ${esc(C(p.club).name)} value him at ${money(value(p))}.`);
    if (fee === null) return;
    const [res, inf] = submitBid(p.id, fee);
    if (res === "accept") { toast(`Bid accepted! Now agree personal terms.`); if (!(await negotiate(p, false, fee))) toast("The deal has collapsed."); return; }
    if (res === "counter") {
      if (inf <= c.balance && await confirmBox("Counter-offer", `<p>${esc(C(p.club).name)} want <b>${money(inf)}</b>.</p>`, `Pay ${money(inf)}`, "Walk away")) {
        if (!(await negotiate(p, false, inf))) toast("The deal has collapsed.");
      }
      return;
    }
    if (!(await confirmBox("Bid rejected", `<p>${esc(inf)}</p>`, "Bid again", "Give up"))) return;
    def = r1(fee * 1.15);
  }
}
function negotiate(p, renewal, fee) {
  const c = myClub(); const exp = expectedRole(p, c.key);
  let rounds = 0;
  return new Promise(resolve => {
    const intr = interest(p, c.key)[1];
    sheet(`Contract talks: ${p.name}`, `
      <p class="small muted">${renewal ? "Contract renewal" : fee ? `Transfer fee agreed: ${money(fee)}` : "Free transfer"}${!renewal ? ` · ${esc(intr)}` : ""}</p>
      <p>He sees himself as a <b>${esc(exp)}</b>.</p>
      <label class="f" for="nrole">Role you promise</label><select id="nrole">${ROLES.map(r => `<option ${r === exp ? "selected" : ""}>${r}</option>`).join("")}</select>
      <label class="f" for="nyrs">Contract length</label><select id="nyrs">${[1, 2, 3, 4, 5].map(y => `<option value="${y}" ${y === 3 ? "selected" : ""}>${y} year${y > 1 ? "s" : ""}</option>`).join("")}</select>
      <label class="f" for="nwage">Weekly wage (£k)</label><input id="nwage" type="number" inputmode="numeric" min="1" max="2000">
      <p class="small muted" id="ndem"></p><p id="nres" class="small"></p>
      <div class="row2"><button class="btn" data-close>Walk away</button><button class="btn pri" id="noffer">Make offer</button></div>`, {
      mount(el) {
        const role = el.querySelector("#nrole"), yrs = el.querySelector("#nyrs"), wage = el.querySelector("#nwage"), dem = el.querySelector("#ndem"), out = el.querySelector("#nres");
        const upd = () => { const d = wageDemand(p, c.key, role.value, +yrs.value); dem.textContent = `Agent's demand: about £${d}k/wk · Wage budget room: £${c.wb - wageBill(c.key) + (renewal ? p.wage : 0)}k/wk · Round ${rounds + 1} of 3`; return d; };
        wage.value = upd();
        role.onchange = () => { wage.value = upd(); }; yrs.onchange = () => { wage.value = upd(); };
        el.querySelector("#noffer").onclick = () => {
          const w = Math.round(+wage.value || 0), y = +yrs.value, rl = role.value;
          if (wageBill(c.key) - (renewal ? p.wage : 0) + w > c.wb) { out.className = "small bad"; out.textContent = "The board blocks this: it would break the wage budget. Offer less, or move money into wages in More → Club & board."; return; }
          const [res, inf] = contractResponse(p, c.key, w, y, rl, renewal);
          rounds++;
          if (res === "accept") {
            if (renewal) renew(p, w, y, rl); else completeTransfer(p, c.key, fee, w, y, rl);
            sheetResolve = null; $(".sheet-bg").remove(); save(true);
            toast(renewal ? `${p.name} signs a new deal until June ${p.ce}!` : `${p.name} signs for ${c.name}!`);
            resolve(true); return;
          }
          if (res === "reject") { out.className = "small bad"; out.textContent = inf; el.querySelector("#noffer").disabled = true; return; }
          if (rounds >= 3) { out.className = "small bad"; out.textContent = "Talks have broken down."; el.querySelector("#noffer").disabled = true; return; }
          out.className = res === "counter" ? "small warn" : "small bad";
          out.textContent = res === "counter" ? `He's close, but wants £${inf}k/wk.` : `His agent dismisses that. They're looking for around £${inf}k/wk.`;
          wage.value = inf; upd();
        };
      }
    }).then(() => resolve(false));
  });
}
async function seasonPlan() {
  const c = myClub(), sq = squad(c.key);
  const need = { GK: 2, DEF: 7, MID: 6, ATT: 5 }, by = { GK: [], DEF: [], MID: [], ATT: [] };
  sq.forEach(p => by[GROUP[pos0(p)]].push(p));
  const q = g => { const a = by[g].sort((x, y) => y.ovr - x.ovr).slice(0, need[g]); return a.length ? sum(a.map(p => p.ovr)) / a.length : 0; };
  const weak = Object.keys(by).reduce((a, b) => q(b) < q(a) ? b : a);
  const pros = sq.filter(p => p.age <= 21).sort((a, b) => b.pot - a.pot).slice(0, 8);
  await info("Season plan", `<p>Board objective: <b>${esc(targetText(c.target))}</b></p>
    <table class="t"><tr><th class="l">Unit</th><th>Players</th><th>Quality</th><th class="l">Flags</th></tr>${Object.keys(by).map(g => {
      const old = by[g].filter(p => p.age >= 31).length, ex = by[g].filter(p => p.ce <= S.year + 1).length;
      const f = [by[g].length < need[g] ? `<span class="bad">short by ${need[g] - by[g].length}</span>` : "", old >= 2 ? `<span class="warn">${old} ageing</span>` : "", ex ? `<span class="warn">${ex} expiring</span>` : ""].filter(Boolean).join(", ");
      return `<tr><td class="l">${g}</td><td>${by[g].length}</td><td>${q(g).toFixed(1)}</td><td class="l small">${f || "-"}</td></tr>`;
    }).join("")}</table>
    <p><b>Recruitment priority:</b> strengthen your ${weak} unit.</p>
    ${pros.length ? `<h3>Development pipeline (U21)</h3>${pros.map(p => `<p class="small" style="margin:4px 0">${esc(p.name)} (${pos0(p)}, ${p.age}) · OVR ${p.ovr} → POT ${p.pot} · ${p.season.apps} apps</p>`).join("")}` : ""}`);
}

// ---------------------------------------------------------------- tactics
VIEWS.tactics = () => {
  const c = myClub(), t = c.tactic, [lu, bench] = userLineup(), slots = slotsOf(t.f);
  const rows = FORMS[t.f]; let idx = slots.length; const chips = [];
  // rows listed attack->GK; slot indices: GK first
  let start = 0; const rowIdx = [];
  rows.slice().reverse().forEach(r => { rowIdx.push(r.map((_, i) => start + i)); start += r.length; });
  rowIdx.reverse().forEach((ri_, ry) => {
    const y = 12 + ry * (76 / Math.max(1, rows.length - 1));
    ri_.forEach((si, j) => {
      const x = (j + 1) * 100 / (ri_.length + 1);
      const id = lu[si], p = id ? P(id) : null, f = p ? posFit(p.positions, slots[si]) : 0;
      const of = (c.off || {})[si] || [0, 0], px = clamp(x + of[1] * 46, 8, 92), py = clamp(y - of[0] * 38, 6, 94);
      chips.push(`<button class="pchip" style="left:${px}%;top:${py}%" data-a="slot" data-v="${si}"><b style="--ring:${f >= .95 ? "#f7f5ee" : f >= .8 ? "#ffd43b" : "#ff6b6f"}">${p ? p.ovr : "–"}</b><span>${p ? esc(p.name.split(" ").slice(-1)[0]) : "-"}</span><em>${esc(dutyOf(c, si, slots[si])[0])}</em></button>`);
    });
  });
  void idx;
  const style = styleOf(t);
  const seg = (lab, key, dict, vals) => `<label class="f">${lab}</label><div class="seg">${vals.map(v => `<button class="${t[key] === v ? "on" : ""}" data-a="tac" data-v="${key}:${v}">${dict[v]}</button>`).join("")}</div>`;
  const tk = c.tk || (c.tk = {}), xi = lu.filter(Boolean).map(P), tkSel = (l, k) => `<div><label class="f" for="tk${k}">${l}</label><select id="tk${k}" data-tk="${k}"><option value="">Assistant picks</option>${xi.map(p => `<option value="${p.id}" ${tk[k] === p.id ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select></div>`;
  return `<div class="pitch ${tab.drag ? "drag" : ""}" id="pitch"><span class="cc"></span>${chips.join("")}</div>
  <p class="small muted">${tab.drag ? "Drag any player to where you want him to stand. This changes where he plays in 3D matches." : `Tap a player to change him or his role. The ring shows position fit: white good, yellow okay, red poor. ${c.lineup ? "Manual lineup (gaps auto-filled)." : "Auto-picking the best XI."}`}</p>
  <div class="row2"><button class="btn" data-a="autoXI">Auto-pick best XI</button><button class="btn" data-a="formation">Shape: ${t.f}</button><button class="btn ${tab.drag ? "pri" : ""}" data-a="dragMode">${tab.drag ? "Done moving" : "Move positions"}</button><button class="btn" data-a="resetPos">Reset positions</button></div>
  <div style="height:12px"></div>${benchCard(lu, bench)}
  <div class="card" style="margin-top:12px">
    <p style="margin:0 0 6px">Style: <b>${style}</b> · your mastery ${styleLevel(style)}/10 · familiarity ${pct(c.fam[t.f])}</p>
    ${seg("Mentality", "m", MENT, [-2, -1, 0, 1, 2])}${seg("Pressing", "p", PRESS, [-1, 0, 1])}${seg("Tempo", "t", TEMPO, [-1, 0, 1])}${seg("Width", "w", WIDTH, [-1, 0, 1])}${seg("Back line", "l", LINE, [-1, 0, 1])}
    <label class="f">Presets</label><div class="seg">${Object.keys(PRESETS).map(n => `<button data-a="preset" data-v="${n}">${n} ${styleLevel(n) ? `(${styleLevel(n)})` : ""}</button>`).join("")}</div>
  </div>
  <div class="card"><h3>Captain and set pieces</h3><div class="row2">${tkSel("Captain", "cap")}${tkSel("Penalties", "pen")}${tkSel("Free kicks", "fk")}${tkSel("Corners", "ck")}</div></div>
  <div class="card"><h3>Training focus</h3><div class="list">${Object.entries(TRAINING).map(([k, d]) => `<button class="li" data-a="train" data-v="${k}"><span class="main"><span class="nm">${k}${t.tr === k ? ' <span class="good">✓</span>' : ""}</span><span class="sub">${d}</span></span></button>`).join("")}</div></div>`;
};
async function slotMenu(si) {
  if (tab.drag) return; const c = myClub(), slot = slotsOf(c.tactic.f)[si], [lu] = userLineup(), p = lu[si] ? P(lu[si]) : null, cur = (c.duty[si] || 0);
  const v = await sheet(p ? p.name : slot, `<div class="row2"><button class="btn pri" data-r="swap">Change player</button>${p ? `<button class="btn" data-r="prof">Profile</button>` : "<span></span>"}</div><h3 style="margin-top:14px">Role at ${slot}</h3><div class="list">${DUTY[slot].map((d, i) => { const f = p ? keyFit(p, d) : 0; return `<button class="li" data-r="d${i}"><span class="main"><span class="nm">${d[0]}${i === cur ? ' <span class="good">✓</span>' : ""}</span><span class="sub">${d[1]} · needs ${d[7].map(k => ATTR[k].toLowerCase()).join(", ")}</span></span>${p ? `<span class="pill ${f > 2 ? "good" : f < -5 ? "bad" : ""}">${f > 2 ? "Suits him" : f < -5 ? "Poor fit" : "OK"}</span>` : ""}</button>`; }).join("")}</div>`);
  if (v === "swap") return pickSlot(si); if (v === "prof") return playerSheet(p.id); if (v && v[0] === "d") { c.duty[si] = +v.slice(1); render(); }
}
function dragSetup() {
  const el = $("#pitch"); if (!el || !tab.drag) return; const c = myClub(); let d = null;
  el.addEventListener("pointerdown", e => { const b = e.target.closest(".pchip"); if (!b || +b.dataset.v === 0) return; e.preventDefault(); d = { b, i: +b.dataset.v, x: e.clientX, y: e.clientY, l: parseFloat(b.style.left), t: parseFloat(b.style.top), o: (c.off[+b.dataset.v] || [0, 0]).slice() }; b.setPointerCapture(e.pointerId); });
  el.addEventListener("pointermove", e => { if (!d) return; const r = el.getBoundingClientRect(), dx = (e.clientX - d.x) / r.width * 100, dy = (e.clientY - d.y) / r.height * 100; d.b.style.left = clamp(d.l + dx, 8, 92) + "%"; d.b.style.top = clamp(d.t + dy, 6, 88) + "%"; c.off[d.i] = [clamp(d.o[0] - dy / 38, -1, 1), clamp(d.o[1] + dx / 46, -1.6, 1.6)]; });
  const up = () => { if (d) { d = null; save(); } }; el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
}
const benchCard = (lu, b) => `<div class="card"><h3>Substitutes</h3><p class="small muted">Tap a name to change him. These nine are your options during the match.</p><div class="list">${b.map((id, i) => { const p = P(id); return `<button class="li" data-a="bench" data-v="${i}">${ovrB(p.ovr)}<span class="main"><span class="nm">${esc(p.name)}</span><span class="sub">${posStr(p)} · condition ${Math.round(p.fitness)}%${p.u21 ? " · U21" : ""}</span></span><span class="muted">Change</span></button>`; }).join("")}</div>${myClub().bench ? `<button class="btn block" data-a="benchAuto">Let the assistant pick the bench</button>` : ""}</div>`;
async function benchPick(i) {
  const c = myClub(), [lu, b] = userLineup(), cur = P(b[i]), ord = {}; POS.forEach((p, n) => ord[p] = n);
  const l = squad(c.key).filter(p => avail(p) && !lu.includes(p.id) && p.id !== b[i]).sort((x, y) => (b.includes(x.id) - b.includes(y.id)) || (!!x.u21 - !!y.u21) || ord[pos0(x)] - ord[pos0(y)] || y.ovr - x.ovr);
  const j = await choose(`Instead of ${cur ? cur.name : "nobody"}`, l.map(p => ({ label: esc(p.name) + (b.includes(p.id) ? ' <span class="muted small">(on the bench)</span>' : p.u21 ? ' <span class="muted small">(U21)</span>' : ""), sub: `${posStr(p)} · ${p.age} · condition ${Math.round(p.fitness)}%`, right: ovrB(p.ovr) })));
  if (j !== null) setBench(i, l[j].id);
}
/* The same choice from the pre-match screen. */
async function benchMenu() {
  for (; ;) {
    const [, b] = userLineup(), i = await choose("Your substitutes", b.map(id => ({ label: esc(P(id).name), sub: `${posStr(P(id))} · condition ${Math.round(P(id).fitness)}%`, right: ovrB(P(id).ovr) })).concat([{ label: "Let the assistant pick" }, { label: "<b>Done</b>" }]), "Tap a player to swap him for someone else.");
    if (i === null || i === b.length + 1) return; if (i === b.length) { myClub().bench = null; continue; } await benchPick(i);
  }
}
async function pickSlot(si) {
  const c = myClub(), slots = slotsOf(c.tactic.f); const [lu] = userLineup(); const lineup = lu.slice();
  const cands = squad(c.key).filter(avail).sort((a, b) => (!!a.u21 - !!b.u21) * 100 + b.ovr * posFit(b.positions, slots[si]) - a.ovr * posFit(a.positions, slots[si])).slice(0, 30);
  const j = await choose(`Pick for ${slots[si]}`, cands.map(p => ({ label: esc(p.name) + (lineup.includes(p.id) ? ' <span class="muted small">(in XI)</span>' : p.u21 ? ' <span class="muted small">(U21)</span>' : ""), sub: `${posStr(p)} · ${pct(posFit(p.positions, slots[si]))} fit · condition ${Math.round(p.fitness)}%`, right: ovrB(p.ovr) })));
  if (j === null) return;
  const nid = cands[j].id, at = lineup.indexOf(nid);
  const off = lineup[si], bi = userBench(lu).indexOf(nid); if (at >= 0) lineup[at] = off; else if (bi >= 0 && off) { const b = userBench(lu); b[bi] = off; c.bench = b; }
  lineup[si] = nid; c.lineup = lineup; render();
}

// ---------------------------------------------------------------- transfers
VIEWS.transfers = () => {
  const c = myClub(), t = tab.tr || "search";
   const tabs = [["search", "Search"], ["short", `Shortlist (${S.shortlist.length})`], ["loans", "Loans"], ["fa", "Free agents"], ["former", "Former players"], ["offers", `Offers (${S.offers.filter(o => P(o.pid).club === S.mgr.club).length})`], ["news", "News"]];
  let body = "";
  if (t === "search") {
    const f = tab.f || { name: "", pos: "", min: 72, age: 40, max: 300, lg: "" };
    const res = tab.res;
    body = `<div class="card"><div class="row2"><div><label class="f" for="sn">Name</label><input id="sn" type="text" value="${esc(f.name)}"></div>
      <div><label class="f" for="sp">Position</label><select id="sp"><option value="">Any</option>${POS.map(p => `<option ${f.pos === p ? "selected" : ""}>${p}</option>`).join("")}</select></div>
      <div><label class="f" for="so">Min OVR</label><input id="so" type="number" inputmode="numeric" value="${f.min}"></div>
      <div><label class="f" for="sa">Max age</label><input id="sa" type="number" inputmode="numeric" value="${f.age}"></div></div>
      <div class="row2"><div><label class="f" for="sx">Max value (£m)</label><input id="sx" type="number" inputmode="decimal" value="${f.max}"></div><div><label class="f" for="sl">League</label><select id="sl"><option value="">All</option>${Object.entries(LEAGUES).map(([k, x]) => `<option value="${k}" ${f.lg === k ? "selected" : ""}>${x.name}</option>`).join("")}<option value="WLD" ${f.lg === "WLD" ? "selected" : ""}>Rest of the world</option></select></div></div>
      <p><button class="btn pri block" data-a="search">Search</button></p></div>
      ${res ? `<div class="card"><p class="small muted">${res.length} players${res.length > 60 ? ", showing the top 60" : ""}</p><div class="list">${res.slice(0, 60).map(id => P(id)).filter(p => p.club !== S.mgr.club && !p.retired).map(p => playerRow(p)).join("") || "<p class='muted'>No matches.</p>"}</div></div>` : ""}`;
  } else if (t === "short") {
    const l = S.shortlist.map(P).filter(p => p && !p.retired && p.club !== S.mgr.club);
    body = `<div class="card"><div class="list">${l.map(p => playerRow(p)).join("") || "<p class='muted'>Add players to your shortlist from their profile.</p>"}</div></div>`;
  } else if (t === "loans") {
    const f = tab.lp || "", a = tab.la || 0, l = loanMarket(f, a);
    body = `<p class="small muted">Players their clubs would lend. You have ${loansIn().length} of 6 borrowed players.</p><div class="row2"><div><label class="f" for="lp">Position</label><select id="lp" data-lm="lp"><option value="">Any</option>${POS.map(p => `<option ${f === p ? "selected" : ""}>${p}</option>`).join("")}</select></div><div><label class="f" for="la">Age</label><select id="la" data-lm="la">${[[0, "Any"], [21, "21 or under"], [23, "23 or under"], [26, "26 or under"]].map(([v, t]) => `<option value="${v}" ${a === v ? "selected" : ""}>${t}</option>`).join("")}</select></div></div><div class="card" style="margin-top:12px"><div class="list">${l.map(p => playerRow(p)).join("") || "<p class='muted'>Nobody fits right now.</p>"}</div></div>`;
  } else if (t === "fa") {
    const l = S.fa.map(P).sort((a, b) => b.ovr - a.ovr).slice(0, 60);
    body = `<p class="small muted">Free agents can be signed at any time, even when the window is closed.</p><div class="card"><div class="list">${l.map(p => playerRow(p)).join("")}</div></div>`;
  } else if (t === "former") {
    const l = S.mgr.former.map(P).filter(p => p && p.club !== S.mgr.club && !p.retired).sort((a, b) => b.ovr - a.ovr);
    body = `<p class="small muted">Players you've managed before are keener to join you and ask for about 15% less in wages.</p><div class="card"><div class="list">${l.map(p => playerRow(p)).join("") || "<p class='muted'>Nobody yet. Players you manage who later move on will appear here.</p>"}</div></div>`;
  } else if (t === "offers") {
    const l = S.offers.filter(o => P(o.pid).club === S.mgr.club);
    body = `<div class="card"><div class="list">${l.map(o => `<button class="li" data-a="offerResp" data-v="${S.offers.indexOf(o)}">${crest(o.club, 34)}<span class="main"><span class="nm">${o.loan ? `${esc(C(o.club).name)}: loan` : `${esc(C(o.club).name)} bid ${money(o.fee)}`}</span><span class="sub">for ${esc(P(o.pid).name)} · ${o.loan ? `${o.role} · pay ${Math.round(o.w * 100)}% of wages` : `value ${money(value(P(o.pid)))}`} · expires after MD${o.exp - 1}</span></span></button>`).join("") || "<p class='muted'>No offers at the moment. Transfer-list players or offer them to clubs from their profile.</p>"}</div></div>`;
  } else body = `<div class="card">${S.news.filter(n => n.t.startsWith("TRANSFER") || n.t.includes("released")).slice(0, 50).map(n => `<p class="small" style="margin:6px 0">${esc(n.t.replace("TRANSFER: ", ""))}</p>`).join("") || "<p class='muted'>No transfer news yet.</p>"}</div>`;
  return `<p class="small"><b>${esc(windowName())}</b><br><span class="muted">Budget ${money(c.balance)} · Wages £${wageBill(c.key)}k of £${c.wb}k · Scout reports ${S.scout}</span></p>
    <div class="seg">${tabs.map(([k, l]) => `<button class="${t === k ? "on" : ""}" data-a="trtab" data-v="${k}">${l}</button>`).join("")}</div>${body}`;
};
async function offerResp(i) {
  const o = S.offers[i]; if (!o) return; const p = P(o.pid);
  if (o.loan) { const j = await choose(`${C(o.club).name} want ${p.name} on loan`, [{ label: "Discuss terms" }, { label: "Reject" }], `${o.role}. They would pay ${Math.round(o.w * 100)}% of his wages${o.fee ? ` and a ${money(o.fee)} fee` : ""}.`); if (j === 0) { if (windowOpen()) await loanTerms(p, o); else toast("The transfer window is closed."); } else if (j === 1) S.offers.splice(S.offers.indexOf(o), 1); render(); return; }
  const j = await choose(`${C(o.club).name}: ${money(o.fee)} for ${p.name}`, [{ label: "Accept" }, { label: "Reject" }, { label: "Counter-offer" }], `His value: ${money(value(p))}.`);
  if (j === 0) { acceptOffer(o); toast(`${p.name} sold to ${C(o.club).name}.`); }
  else if (j === 1) { S.offers.splice(S.offers.indexOf(o), 1); toast("Offer rejected."); }
  else if (j === 2) {
    const ask = await askNum("Counter-offer", "Your asking price (£m)", r1(o.fee * 1.2), 0, 1000, .1);
    if (ask !== null) {
      if (respondCounter(o, ask)) { if (await confirmBox("They agree!", `<p>${esc(C(o.club).name)} will pay ${money(ask)}.</p>`, "Complete sale", "Keep him")) { acceptOffer(o); toast("Sale completed."); } }
      else { S.offers.splice(S.offers.indexOf(o), 1); toast("They refuse and withdraw the offer."); }
    }
  }
  render();
}

// ---------------------------------------------------------------- more screens
VIEWS.more = () => {
  const items = S.mgr.club
    ? [["table", "League tables", "All five leagues"], ["cup", "Cups", S.mgr.club ? "Champions League, Europa League, " + cupName(myClub().lg) : "Champions League, Europa League, national cups"], ["creator", "Create a player", "Build your own footballer"], ["fixtures", "Fixtures & results", "Your season"], ["stats", "Season leaders", "Goals, assists, ratings"], ["contracts", "Contracts", "Renewals and expiries"], ["inbox", `Inbox (${unread()})`, "Messages"], ["club", "Club & board", "Confidence and finances"], ["manager", "Manager profile", "Skills, badges, honours"], ["staff", "Staff", "Backroom team"], ["jobs", "Job centre", "Vacancies and offers"], ["legacy", "Legacy", "Career, Hall of Fame, history"], ["savemenu", "Save & backup", "Backup code, restart season, new career"], ["level", "Difficulty", LEVELS[simLevel()][0] + " career, " + DIFFS[S.settings.diff == null ? 1 : S.settings.diff][0] + " in 3D"], ["settings", "Settings", "Match, camera, sound"]]
    : [["cup", "Cups", S.mgr.club ? "Champions League, Europa League, " + cupName(myClub().lg) : "Champions League, Europa League, national cups"], ["fixtures", "Results", "Latest round"], ["stats", "Season leaders", "Goals, assists, ratings"], ["inbox", `Inbox (${unread()})`, "Messages"], ["legacy", "Legacy", "Career, Hall of Fame, history"], ["savemenu", "Save & backup", "Backup code, restart season, new career"], ["level", "Difficulty", LEVELS[simLevel()][0]], ["settings", "Settings", "Match speed"]];
  return `<div class="card"><div class="list">${items.map(([k, l, s]) => `<button class="li" data-a="go" data-v="${k}"><span class="main"><span class="nm">${l}</span><span class="sub">${s}</span></span><span class="muted">›</span></button>`).join("")}</div></div>`;
};
VIEWS.table = () => { const l = tab.lg || myLg(), L = LEAGUES[l], rows = sortedTable(l), n = rows.length; return lgSeg(l, "lgtab") + `<div class="card scroll"><table class="t"><tr><th class="l">#</th><th class="l">Club</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th><th class="l">Form</th></tr>${rows.map(([k, r], i) => `<tr class="${k === S.mgr.club ? "me" : ""}" data-a="clubInfo" data-v="${k}"><td class="l">${i + 1}</td><td class="l ${i >= n - L.down ? "bad" : i < L.ucl ? "good" : i < L.euro ? "warn" : ""}">${esc(short(C(k)))}</td><td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf - r.ga}</td><td><b>${r.pts}</b></td><td class="l">${r.form.map(x => `<span class="${x === "W" ? "good" : x === "L" ? "bad" : "muted"}">${x}</span>`).join("")}</td></tr>`).join("")}</table><p class="small muted"><span class="good">Top ${L.ucl}: Champions League.</span> <span class="warn">Next ${L.euro - L.ucl}: Europa League, though the ${cupName(l)} winners can take the last of those places.</span> <span class="bad">Bottom ${L.down} go down.</span> Tap a club to see its squad.</p></div>`; };
VIEWS.cup = () => {
  const own = S.mgr.club ? myCups().map(c => c.id) : [], id = tab.cup && COMPS[tab.cup] ? tab.cup : S.cupDue || own.find(x => !S.cups[x].champion && S.cups[x].alive.includes(S.mgr.club) && COMPS[x].eu) || (S.mgr.club ? myClub().lg : "UCL"), c = S.cups[id];
  const seg = `<div class="seg">${Object.keys(COMPS).map(x => `<button class="${x === id ? "on" : ""}" data-a="cuptab" data-v="${x}">${COMPS[x].n}</button>`).join("")}</div>`;
  if (!c) return seg + `<div class="card"><h3>${cupName(id)}</h3><p class="muted">This cup starts next season.</p></div>`;
  let top;
  if (c.champion) top = `<div class="score one"><div class="tm">${crest(c.champion, 72)}<b>${esc(C(c.champion).name)}</b><span class="small muted">Winners</span></div></div>`;
  else { const st = stepOf(c); top = `<p class="muted small">Next: ${st.n}${st.k === "l1" ? ", first leg" : st.k === "l2" ? ", second leg" : ""}, ${S.cupDue === id ? "now" : `after matchday ${st.md}`}.${own.includes(id) ? "" : " Your club is not in it."}</p><table class="t">${c.ties.slice().sort((a, b) => mineTie(b) - mineTie(a)).map(tieRow).join("")}</table>`; }
  const T = c.table ? `<div class="card scroll"><h3>League phase</h3><table class="t"><tr><th class="l">#</th><th class="l">Club</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th></tr>${euroTable(c).map(([k, r], i) => `<tr class="${k === S.mgr.club ? "me" : ""}"><td class="l">${i + 1}</td><td class="l ${i < 8 ? "good" : i < 24 ? "warn" : "bad"}">${esc(short(C(k)))}</td><td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf - r.ga}</td><td><b>${r.pts}</b></td></tr>`).join("")}</table><p class="small muted"><span class="good">1 to 8 go to the last 16.</span> <span class="warn">9 to 24 play off.</span> <span class="bad">25 to 36 are out.</span></p></div>` : "";
  const past = c.log.slice().reverse().map(l => `<details class="card"><summary style="min-height:32px"><b>${l.n}${l.k === "l1" ? ", first leg" : l.k === "l2" ? ", second leg" : ""}</b></summary><table class="t">${l.ties.slice().sort((a, b) => mineTie(b) - mineTie(a)).map(tieRow).join("")}</table></details>`).join("");
  return seg + `<div class="card hot"><h3>${cupName(id)} ${esc(seasonLabel(S.year))}</h3>${top}</div>` + T + (past ? `<h3 style="margin:14px 0 8px">Played</h3>${past}` : "");
};
const mineTie = t => +(!!S.mgr.club && (t.h === S.mgr.club || t.a === S.mgr.club));
VIEWS.level = () => {
  const cur = simLevel(), st = S.settings, d3 = ["Defenders give you time and your shots fly in.", "A gentle game while you learn the controls.", "A fair fight. The better side usually wins.", "Quick pressing, sharp finishing, and your own man gets less help in duels.", "They press in pairs, finish their chances and close the gap to a star squad. Draws are good results here."];
  return `<div class="card"><h3>Career difficulty</h3><p class="small muted">Used for quick results, text commentary and matches you watch, and for transfer prices and the board's patience. The match odds on the home screen include it.</p>
    <div class="list">${LEVELS.map((x, i) => `<button class="li" data-a="setLevel" data-v="${i}" aria-pressed="${i === cur}"><span class="main"><span class="nm">${x[0]}</span><span class="sub" style="white-space:normal">${x[5]}</span></span>${i === cur ? `<b class="good">On</b>` : ""}</button>`).join("")}</div></div>
  <div class="card"><h3>Playable 3D matches</h3><p class="small muted">How good the other team is when you are on the stick. You can also change it before any match.</p>
    <div class="list">${DIFFS.map((x, i) => `<button class="li" data-a="setDiff" data-v="${i}" aria-pressed="${i === st.diff}"><span class="main"><span class="nm">${x[0]}</span><span class="sub" style="white-space:normal">${d3[i]}</span></span>${i === st.diff ? `<b class="good">On</b>` : ""}</button>`).join("")}</div></div>`;
};
VIEWS.fixtures = () => {
  const k = S.mgr.club, L = S.lg[myLg()];
  if (!k) { const md = Math.max(1, S.md - 1); return `<div class="card"><h3>Matchday ${md}</h3><table class="t">${(L.results[md] || []).map(r => `<tr><td class="l">${esc(short(C(r.h)))}</td><td><b>${r.hg}–${r.ag}</b></td><td class="l">${esc(short(C(r.a)))}</td></tr>`).join("")}</table></div>`; }
  let rows = "";
  const cupRows = md => myCups().map(c => { // your cup ties sit between the matchdays they follow
    const i = stepsOf(c).findIndex(x => x.md === md); if (i < 0) return ""; const st = stepsOf(c)[i], l = c.log.find(x => x.r === i), src = l ? l.ties : i === c.r ? c.ties : st.k === "lg" && c.fx ? c.fx[i] : null, t = src && src.find(t => mineTie(t));
    if (src && !t) return ""; if (!t && (c.champion || !c.alive.includes(k) || i <= c.r)) return ""; const nm = `<span class="small warn">${cupName(c.id)}, ${st.n.replace("League phase, match", "match")}${st.k === "l1" ? " (1st leg)" : st.k === "l2" ? " (2nd leg)" : ""}</span>`;
    if (!t) return `<tr><td></td><td></td><td class="l" style="white-space:normal">${nm}</td><td></td></tr>`; const H = t.h === k, my = H ? t.hg : t.ag, th = H ? t.ag : t.hg;
    return `<tr class="${S.cupDue === c.id && i === c.r ? "me" : ""}"><td></td><td class="l">${st.nt ? "N" : H ? "H" : "A"}</td><td class="l" style="white-space:normal">${esc(C(H ? t.a : t.h).name)}<br>${nm}</td><td>${t.hg == null ? "" : `<b class="${my > th ? "good" : my < th ? "bad" : "warn"}">${t.hg}–${t.ag}</b>${t.pen ? `<br><span class="small muted">${t.pen[0]}–${t.pen[1]} p</span>` : ""}`}</td></tr>`;
  }).join("");
  for (let md = 1; md <= MDS; md++) {
    const f = fixtureFor(k, md); if (!f) { rows += `<tr class="${md === S.md ? "me" : ""}"><td class="l">${md}</td><td></td><td class="l muted">Winter break</td><td></td></tr>` + cupRows(md); continue; }
    const [h, a] = f, opp = h === k ? a : h, r = (L.results[md] || []).find(x => x.h === h && x.a === a);
    let res = ""; if (r) { const my = h === k ? r.hg : r.ag, th = h === k ? r.ag : r.hg; res = `<b class="${my > th ? "good" : my < th ? "bad" : "warn"}">${r.hg}–${r.ag}</b>`; }
    rows += `<tr class="${md === S.md && !S.cupDue ? "me" : ""}"><td class="l">${md}</td><td class="l">${h === k ? "H" : "A"}</td><td class="l">${esc(C(opp).name)}</td><td>${res}</td></tr>` + cupRows(md);
  }
  return `<div class="card"><table class="t"><tr><th class="l">MD</th><th class="l"></th><th class="l">Opponent</th><th>Result</th></tr>${rows}</table></div>`;
};
VIEWS.stats = () => {
  const l = tab.lg || myLg(), ps = Object.values(S.players).filter(p => p.club && S.lg[l].table[p.club] && !p.retired);
  const list = (lab, f, fmtv, src) => `<div class="card"><h3>${lab}</h3><table class="t">${(src || ps).slice().sort((a, b) => f(b) - f(a)).slice(0, 10).map(p => `<tr class="${p.club === S.mgr.club ? "me" : ""}" data-a="player" data-v="${p.id}"><td class="l">${esc(p.name)}</td><td class="l muted">${esc(short(C(p.club)))}</td><td><b>${fmtv(p)}</b></td></tr>`).join("")}</table></div>`;
  return lgSeg(l, "lgtab") + `<p class="small muted">League matches only.</p>` + list("Goals", p => lgS(p).goals, p => lgS(p).goals) + list("Assists", p => lgS(p).assists, p => lgS(p).assists) + list("Average rating", p => avgR(p), p => avgR(p).toFixed(2), ps.filter(p => lgS(p).apps >= Math.max(3, Math.floor((S.md - 1) / 2))));
};
VIEWS.contracts = () => {
  const sq = squad(S.mgr.club).filter(p => !p.loan).concat(loansOut()).sort((a, b) => a.ce - b.ce || b.ovr - a.ovr);
  return `<p class="small muted">Tap a player to renew. Red = expires this summer.</p><div class="card"><div class="list">${sq.map(p => `<button class="li" data-a="renewP" data-v="${p.id}">${ovrB(p.ovr)}<span class="main"><span class="nm">${esc(p.name)}</span><span class="sub">${pos0(p)} · ${p.age} · £${p.wage}k/wk · <span class="${p.ce <= S.year + 1 ? "bad" : ""}">June ${p.ce}</span>${p.promise ? ` · ${esc(p.promise)}` : ""}</span></span></button>`).join("")}</div></div>`;
};
VIEWS.inbox = () => `<div class="row2" style="margin-bottom:10px"><button class="btn" data-a="readAll">Mark all read</button><span></span></div><div class="card"><div class="list">${S.inbox.map((m, i) => `<button class="li" data-a="openMsg" data-v="${i}"><span class="main"><span class="nm">${m.read ? "" : '<span class="warn">● </span>'}${esc(m.title)}</span><span class="sub">${esc(m.when)}</span></span></button>`).join("") || "<p class='muted'>No messages.</p>"}</div></div>`;
VIEWS.club = () => {
  const c = myClub(), m = S.mgr, conf = Math.round(m.conf), bill = wageBill(c.key);
  const col = conf >= 60 ? "var(--good)" : conf >= 35 ? "var(--warn)" : "var(--bad)";
  return `<div class="card"><h3>Board confidence</h3><div class="stat" style="color:${col}">${conf}%</div><div class="bar" style="margin:8px 0"><i style="width:${conf}%;background:${col}"></i></div>
    <p>Objective: <b>${esc(targetText(c.target))}</b> (${c.target}${ordinal(c.target)} or higher)${S.phase !== "preseason" ? ` · now ${positionOf(c.key)}${ordinal(positionOf(c.key))}` : ""}</p>
    <p class="small muted">Your contract: £${m.wage}k/wk until June ${m.ce} · Club reputation ${c.rep} · Titles ${c.titles.length}</p></div>
  <div class="card"><h3>Finances</h3><div class="kv"><div>Transfer budget</div><div><b>${money(c.balance)}</b></div><div>Wage budget</div><div>£${c.wb}k/wk</div><div>Wage bill</div><div class="${bill > c.wb ? "bad" : ""}">£${bill}k/wk</div><div>Room</div><div>£${c.wb - bill}k/wk</div></div>
    <div class="list" style="margin-top:10px"><button class="li" data-a="toWages"><span class="main"><span class="nm">Move transfer money into wages</span><span class="sub">£1m → +£12k/wk</span></span></button>
    <button class="li" data-a="toTransfers"><span class="main"><span class="nm">Move wage room into transfers</span><span class="sub">£12k/wk → +£0.8m</span></span></button>
    <button class="li" data-a="askBoard"><span class="main"><span class="nm">Ask the board for more money</span><span class="sub">Needs high confidence. They may be annoyed.</span></span></button></div></div>`;
};
VIEWS.manager = () => {
  const m = S.mgr, sig = signature();
  return `<div class="card"><h3>${esc(m.name)}</h3><p class="small muted">Age ${m.age} · ${esc(m.bg)} · Reputation ${Math.round(m.rep)} (${repLabel(m.rep)})</p>
    <p>Record: ${m.twdl[0]}W ${m.twdl[1]}D ${m.twdl[2]}L · Earnings ${money(m.earnings)}</p>
    ${sig ? `<p>Coaching identity: <b>a ${esc(sig)} coach</b></p>` : ""}
    <p class="small muted">Clubs: ${m.managed.map(k => esc(C(k).name)).join(", ") || "-"}</p></div>
  <div class="card"><h3>Attributes</h3>${m.points ? `<p class="warn"><b>${m.points} skill point${m.points > 1 ? "s" : ""} to spend. Tap + to improve.</b></p>` : skillRoom() ? "" : `<p class="good"><b>Every attribute is at its maximum. No more points to earn.</b></p>`}
    ${SKILLS.map(s => { const need = 20 + m.skills[s] * 6; return `<div style="display:flex;gap:10px;align-items:center;margin:8px 0"><div style="flex:1"><div style="display:flex;justify-content:space-between"><b>${s}</b><span>${m.skills[s]}/${SKILL_MAX}</span></div><div class="bar"><i style="width:${m.skills[s] / SKILL_MAX * 100}%"></i></div><div class="small muted">${m.skills[s] >= SKILL_MAX ? "Maximum reached" : `XP ${Math.floor(m.xp[s])}/${need}`}</div></div>${m.points && m.skills[s] < SKILL_MAX ? `<button class="btn pri" style="min-width:44px;padding:0" data-a="spend" data-v="${s}" aria-label="Improve ${s}">+</button>` : ""}</div>`; }).join("")}
    <p class="small muted">Tactical boosts match performance. Motivation makes team talks land. Man-Management lifts morale and board trust. Negotiation lowers fees and wages. Youth Development speeds up U21 growth and improves intakes.</p></div>
  <div class="card"><h3>Styles mastered</h3>${STYLES.map(s => `<div style="margin:6px 0"><div style="display:flex;justify-content:space-between" class="small"><span>${s}</span><span>${styleLevel(s)}/10</span></div><div class="bar"><i style="width:${styleLevel(s) * 10}%;background:var(--acc)"></i></div></div>`).join("")}<p class="small muted">Winning with a style builds mastery, which adds a small bonus whenever you use it.</p></div>
  <div class="card"><h3>Coaching badges</h3><p>${m.badge ? `You hold the <b>${BADGES[m.badge][0]}</b> licence.` : "You have no badge yet."} Career earnings: ${money(m.earnings)}</p>${m.course > 0 ? `<p class="warn">Studying for ${BADGES[m.badge + 1][0]}: ${m.course} matchdays left.</p>` : BADGES[m.badge + 1] ? `<button class="btn pri block" data-a="badge" ${m.earnings < BADGES[m.badge + 1][2] ? "disabled" : ""}>Start ${BADGES[m.badge + 1][0]} (${money(BADGES[m.badge + 1][2])}, ${BADGES[m.badge + 1][1]} matchdays)</button>` : `<p class="good">Top licence earned.</p>`}<p class="small muted">Each badge gives 2 skill points (while you still have attributes to improve) and makes bigger clubs more willing to hire you. Courses are paid from your wages.</p></div>
  ${m.trophies.length || m.awards.length ? `<div class="card"><h3>Honours</h3>${m.trophies.concat(m.awards).map(t => `<p class="tro">${esc(t)}</p>`).join("")}</div>` : ""}`;
};
VIEWS.staff = () => {
  const cands = S.staffC.slice().sort((a, b) => STAFF_ROLES.indexOf(a.role) - STAFF_ROLES.indexOf(b.role) || b.rating - a.rating);
  return `<div class="card"><h3>Backroom team</h3>${STAFF_ROLES.map(r => { const s = S.staff[r]; return `<div style="margin:8px 0"><div style="display:flex;justify-content:space-between"><b>${r}</b><span>${s ? s.rating : "-"}/20</span></div><div class="small muted">${s ? `${esc(s.name)} · £${s.wage}k/wk${s.former ? " · ★ former player" : ""}` : "Vacant"}</div><div class="bar"><i style="width:${s ? s.rating * 5 : 0}%"></i></div></div>`; }).join("")}
    <p class="small muted">Assistant: match edge and better reports. Coach: development and recovery. Scout: more and sharper reports. Youth Coach: academy intake quality.</p></div>
  <div class="card"><h3>Candidates</h3><p class="small muted">★ = a retired player you managed. They always say yes.</p><div class="list">${cands.map(s => `<button class="li" data-a="hire" data-v="${S.staffC.indexOf(s)}"><span class="main"><span class="nm">${esc(s.name)}${s.former ? ' <span class="warn">★</span>' : ""}</span><span class="sub">${s.role} · £${s.wage}k/wk · current ${S.staff[s.role] ? S.staff[s.role].rating : "-"}</span></span><span class="ovr o3">${s.rating}</span></button>`).join("")}</div></div>`;
};
VIEWS.jobs = () => {
  const offers = S.jobOffers.filter(k => !C(k).mgr && C(k).tier === 1); S.jobOffers = offers;
  const vac = (S.sandbox ? plClubs().filter(k => k !== S.mgr.club) : vacancies()).sort((a, b) => C(b).rep - C(a).rep).filter(k => !offers.includes(k));
  return `<p class="small muted">Your reputation: ${Math.round(S.mgr.rep)} (${repLabel(S.mgr.rep)})</p>
  ${offers.length ? `<div class="card" style="border-color:var(--acc)"><h3>Job offers</h3><div class="list">${offers.map(k => `<button class="li" data-a="jobOffer" data-v="${k}">${crest(k)}<span class="main"><span class="nm">${esc(C(k).name)}</span><span class="sub">${LEAGUES[C(k).lg].name} · Rep ${C(k).rep}${S.phase === "season" ? ` · ${positionOf(k)}${ordinal(positionOf(k))} in table` : ""}</span></span></button>`).join("")}</div></div>` : ""}
  <div class="card"><h3>${S.sandbox ? "Sandbox: take over any club" : "Vacancies"}</h3><div class="list">${vac.map(k => `<button class="li" data-a="apply" data-v="${k}">${crest(k)}<span class="main"><span class="nm">${esc(C(k).name)}</span><span class="sub">${LEAGUES[C(k).lg].name} · Rep ${C(k).rep} · interview chance ${pct(interviewChance(k))}</span></span><span class="pill">Apply</span></button>`).join("") || "<p class='muted'>No vacancies right now. Managers get sacked as the season goes on.</p>"}</div></div>
  ${S.mgr.club ? `<button class="btn dang block" data-a="resign">Resign from ${esc(myClub().name)}</button>` : ""}`;
};
VIEWS.legacy = () => {
  const m = S.mgr;
  const hof = Object.entries(m.pstats).filter(([id]) => S.players[id]).sort((a, b) => (b[1][0] + b[1][1] * 2 + b[1][2]) - (a[1][0] + a[1][1] * 2 + a[1][2])).slice(0, 15);
  return `<div class="card scroll"><h3>Your career</h3>${m.career.length ? `<table class="t"><tr><th class="l">Season</th><th class="l">Club</th><th>Pos</th><th>Tgt</th><th>Pts</th><th class="l">Honours</th></tr>${m.career.map(r => `<tr><td class="l">${esc(r.year)}</td><td class="l">${esc(r.club)}</td><td>${r.pos}</td><td>${r.target}</td><td>${r.pts}</td><td class="l small">${esc(r.honours.join(", "))}</td></tr>`).join("")}</table>` : "<p class='muted'>No completed seasons yet.</p>"}</div>
  <div class="card"><h3>Hall of Fame</h3>${hof.length ? `<table class="t"><tr><th class="l">Player</th><th>Apps</th><th>Gls</th><th>Ast</th><th class="l">Now</th></tr>${hof.map(([id, [a, g, s]]) => { const p = P(+id); return `<tr><td class="l">${esc(p.name)}</td><td>${a}</td><td>${g}</td><td>${s}</td><td class="l small muted">${p.retired ? "Retired" : p.club ? esc(short(C(p.club))) : "Free"}</td></tr>`; }).join("")}</table>` : "<p class='muted'>Play some matches first.</p>"}</div>
  <div class="card"><h3>Roll of honour</h3>${S.history.map(h => `<p style="margin:8px 0"><b>${esc(h.year)}</b><br><span class="small">${h.champs.map(([l, n]) => `${LEAGUES[l].name}: ${esc(n)}`).join("<br>")}${h.cup ? `<br>European Cup: ${esc(h.cup)}` : ""}${(h.cups || []).map(([id, n]) => `<br>${cupName(id)}: ${esc(n)}`).join("")}</span></p>`).join("") || "<p class='muted'>No completed seasons yet.</p>"}</div>
  <div class="card"><h3>Club titles in this save</h3>${Object.values(S.clubs).filter(c => c.titles.length).sort((a, b) => b.titles.length - a.titles.length).slice(0, 12).map(c => `<p style="margin:4px 0">${esc(c.name)}: ${c.titles.length} (${esc(c.titles.join(", "))})</p>`).join("") || "<p class='muted'>None yet.</p>"}</div>`;
};
VIEWS.savemenu = () => `<div class="card"><h3>Autosave</h3><p class="small muted">Your career saves on this device after every action${cloud ? ", and a second copy goes to your private Claude storage every few minutes" : ". Copy a backup code now and then, and before clearing Safari data"}.</p>${cloud ? `<p><button class="btn block" data-a="cloudNow">Back up now</button></p>` : ""}
  <button class="btn pri block" data-a="exportCode">Copy backup code</button><textarea id="expout" aria-label="Your backup code" style="margin-top:10px;display:none" readonly></textarea></div>
  <div class="card"><h3>Restore</h3><textarea id="imp2" aria-label="Paste backup code"></textarea><p><button class="btn block" data-a="importHere">Restore from code</button></p></div>
  ${S.mgr.club ? `<div class="card"><h3>Restart this season</h3><p class="small muted">Goes back to matchday 1 of ${seasonLabel(S.year)} with the full Champions League, Europa League and national cups. Your squad, tactics, money and manager attributes stay as they are. Results, tables and season stats start from zero.</p><button class="btn block" data-a="restartSeason">Restart ${seasonLabel(S.year)}</button>${undoCode() ? `<p><button class="btn block" data-a="undoRestart">Undo the restart</button></p>` : ""}</div>` : ""}
  <div class="card"><h3>New career</h3><button class="btn dang block" data-a="newCareer">Start a new career</button></div>`;
VIEWS.settings = () => { const st = S.settings, sg = (l, k, vs) => `<label class="f">${l}</label><div class="seg wrapseg">${vs.map(([v, t]) => `<button class="${st[k] === v || (st[k] === undefined && v === true) ? "on" : ""}" data-a="set" data-v='${JSON.stringify([k, v])}'>${t}</button>`).join("")}</div>`; return `<div class="card"><h3>3D matches</h3>${sg("Graphics", "gq", [[3, "Best"], [2, "High"], [1, "Medium"], [0, "Fastest"]])}${sg("Half length", "half", [1, 2, 3, 4, 6].map(n => [n, n + " min"]))}${sg("Camera", "cam", [["broadcast", "Broadcast"], ["close", "Close"], ["high", "High"], ["end to end", "End to end"]])}${sg("Goal replays", "replay", [[true, "On"], [false, "Off"]])}${sg("Offside", "offside", [[true, "On"], [false, "Off"]])}${sg("Sound", "sound", [[true, "On"], [false, "Off"]])}</div>
  <div class="card"><h3>Text commentary speed</h3><div class="seg">${Object.keys(SPEEDS).map(k => `<button class="${S.settings.speed === k ? "on" : ""}" data-a="speed" data-v="${k}">${k}</button>`).join("")}</div>
  <h3 style="margin-top:12px">In-match substitutions</h3><div class="seg"><button class="${S.settings.autoSubs ? "" : "on"}" data-a="autosubs" data-v="0">I make them</button><button class="${S.settings.autoSubs ? "on" : ""}" data-a="autosubs" data-v="1">Assistant makes them</button></div>
  </div>`; };

// ---------------------------------------------------------------- creator and player editor
let ed = null, prev = null;
const PRE = { Prospect: [17, 62, 90, "Fast"], "First-team ready": [21, 76, 90, "Realistic"], Star: [24, 87, 93, "Realistic"], "Best in the world": [24, 95, 97, "Manual"] };
function blankPlayer() {
  ed = { p: null, name: "", num: 10, nat: "", age: 17, ht: 181, positions: ["ST"], ft: "R", wf: 3, sm: 4, a: [], pot: 90, look: { skin: 3, hair: 3, hc: 1, beard: 0, boots: 2, sl: 0, so: 0, band: 0, glove: 0, build: 0, cele: 0 }, tr: ["Clinical"], growth: "Fast", auto: false, focus: -1 };
  preset("Prospect");
}
function openCreator(p) {
  if (p) ed = { p, n0: p.name, t0: p.nat, name: p.name, num: p.num || 0, nat: p.nat || "", age: p.age, ht: p.ht || 181, positions: p.positions.slice(), ft: p.ft, wf: p.wf, sm: p.sm, a: p.a.slice(), pot: p.pot, look: Object.assign({}, lookOf(p)), tr: traitsOf(p).slice() };
  else blankPlayer();
  tab.ed = "look"; view = "creator"; window.scrollTo(0, 0); render();
}
function preset(n) { const [age, o, pot, g] = PRE[n]; ed.age = age; ed.pot = pot; ed.growth = g; ed.pre = n; levelTo(o); }
function levelTo(o) { const w = POS_W[ed.positions[0]], gk = ed.positions[0] === "GK"; ed.a = w.map((x, i) => i === 8 ? (gk ? o : 10) : gk ? 40 : clamp(Math.round(x >= .05 ? o - 1 + (x > .2 ? 1 : 0) : o - 12), 25, 97)); for (let i = 0; i < 40; i++) { const d = o - calcOvr(ed); if (!d) break; w.forEach((x, j) => { if (x >= .05) ed.a[j] = clamp(ed.a[j] + Math.sign(d), 1, 99); }); } }
const edOvr = () => { if (!ed.p) return calcOvr(ed); return clamp(Math.round(ed.p.ovr + rawOvr(ed) + POS_B[ed.positions[0]] - rawOvr(ed.p) - POS_B[ed.p.positions[0]]), 1, 99); };
VIEWS.creator = () => {
  if (!ed) blankPlayer(); const L = ed.look, t = tab.ed || "look", gk = ed.positions[0] === "GK";
  const sw = (k, arr) => `<div class="sw">${arr.map((c, i) => `<button style="background:${c}" class="${L[k] === i ? "on" : ""}" data-a="edl" data-v="${k}:${i}" aria-label="Option ${i + 1}"></button>`).join("")}</div>`, op = (k, arr) => `<div class="seg wrapseg">${arr.map((n, i) => `<button class="${L[k] === i ? "on" : ""}" data-a="edl" data-v="${k}:${i}">${n}</button>`).join("")}</div>`;
  const body = t === "look" ? `${ed.p && ed.p.look && (ed.p.real || ed.p.lk) ? `<button class="btn block" data-a="realLook">Back to his real look</button>` : ""}<label class="f">Skin tone</label>${sw("skin", SKINS)}<label class="f">Hair</label>${op("hair", HAIRS)}<label class="f">Hair colour</label>${sw("hc", HAIRC)}<label class="f">Facial hair</label>${op("beard", BEARDS)}<label class="f">Boots</label>${sw("boots", BOOTS)}
      <label class="f">Build</label><div class="seg wrapseg">${["Slim", "Lean", "Average", "Strong", "Powerful"].map((n, i) => `<button class="${L.build === i - 2 ? "on" : ""}" data-a="edl" data-v="build:${i - 2}">${n}</button>`).join("")}</div>
      <label class="f">Sleeves</label>${op("sl", SLEEVES)}<label class="f">Socks</label>${op("so", SOCKS)}<label class="f">Accessories</label><div class="seg wrapseg"><button class="${L.band ? "on" : ""}" data-a="edt" data-v="band">Headband</button><button class="${L.glove ? "on" : ""}" data-a="edt" data-v="glove">Gloves</button></div><label class="f">Goal celebration</label>${op("cele", CELES)}`
    : t === "bio" ? `<label class="f" for="en">Name</label><input id="en" type="text" maxlength="24" autocomplete="off" value="${esc(ed.name)}" placeholder="First and last name"><div class="row2"><div><label class="f" for="enum">Shirt number</label><input id="enum" type="number" inputmode="numeric" min="1" max="99" value="${ed.num || ""}"></div><div><label class="f" for="eage">Age</label><input id="eage" type="number" inputmode="numeric" min="15" max="45" value="${ed.age}"></div><div><label class="f" for="eht">Height (cm)</label><input id="eht" type="number" inputmode="numeric" min="150" max="210" value="${ed.ht}"></div><div><label class="f" for="enat">Nationality</label><input id="enat" type="text" maxlength="24" value="${esc(ed.nat)}"></div></div>
      <label class="f">Main position</label><div class="seg wrapseg">${POS.map(x => `<button class="${ed.positions[0] === x ? "on" : ""}" data-a="edpos" data-v="${x}">${x}</button>`).join("")}</div><label class="f">Can also play</label><div class="seg wrapseg">${POS.filter(x => x !== ed.positions[0] && x !== "GK").map(x => `<button class="${ed.positions.includes(x) ? "on" : ""}" data-a="edalt" data-v="${x}">${x}</button>`).join("")}</div>
      <label class="f">Strong foot</label><div class="seg wrapseg"><button class="${ed.ft === "L" ? "on" : ""}" data-a="edf" data-v="ft:L">Left</button><button class="${ed.ft === "R" ? "on" : ""}" data-a="edf" data-v="ft:R">Right</button></div>
      <label class="f">Weak foot</label><div class="seg wrapseg">${[1, 2, 3, 4, 5].map(n => `<button class="${ed.wf === n ? "on" : ""}" data-a="edf" data-v="wf:${n}">${n}</button>`).join("")}</div><label class="f">Skill moves</label><div class="seg wrapseg">${[1, 2, 3, 4, 5].map(n => `<button class="${ed.sm === n ? "on" : ""}" data-a="edf" data-v="sm:${n}">${n}</button>`).join("")}</div>`
    : `${ed.p ? "" : `<label class="f">Start as</label><div class="seg wrapseg">${Object.keys(PRE).map(n => `<button class="${ed.pre === n ? "on" : ""}" data-a="edpre" data-v="${n}">${n}</button>`).join("")}</div>`}
      <div id="sls">${ATTR.map((n, i) => i === 8 && !gk ? "" : `<div class="sl"><label for="at${i}">${n}</label><input id="at${i}" type="range" min="1" max="99" value="${ed.a[i]}" data-at="${i}"><output>${ed.a[i]}</output></div>`).join("")}<div class="sl"><label for="apot">Potential</label><input id="apot" type="range" min="40" max="99" value="${ed.pot}"><output>${ed.pot}</output></div></div>
      <label class="f">Traits (up to 3)</label><div class="chips">${Object.entries(TRAITS).map(([n, d]) => `<button class="chip ${ed.tr.includes(n) ? "on" : ""}" data-a="edtr" data-v="${n}"><b>${n}</b><br><span class="small muted">${d}</span></button>`).join("")}</div>
      ${ed.p ? "" : `<label class="f">Growth</label><div class="seg wrapseg">${Object.keys(GROWTH).map(g => `<button class="${ed.growth === g ? "on" : ""}" data-a="edf" data-v="growth:${g}">${g}</button>`).join("")}</div><p class="small muted">Realistic, Fast and Superstar set how quickly he earns skill points. Manual means he only changes when you edit him.</p>`}`;
  return `<div class="stagep"><canvas id="pv" aria-label="3D preview, drag to turn"></canvas><div class="pvo"><span class="stat" id="eo">${edOvr()}</span><small>OVR</small></div><button class="btn pvz" data-a="pvz">${tab.zoom ? "Full body" : "Face"}</button></div>
    <div class="seg wrapseg three">${[["look", "Looks"], ["bio", "Identity"], ["skill", "Ability"]].map(([k, l]) => `<button class="${t === k ? "on" : ""}" data-a="edtab" data-v="${k}">${l}</button>`).join("")}</div><div class="card">${body}</div>
    <div class="row2"><button class="btn" data-a="edcancel">Cancel</button><button class="btn pri" data-a="edsave">${ed.p ? "Save changes" : "Sign him"}</button></div>`;
};
let pvCanvas = null;
async function mountPreview() {
  const c = $("#pv"); if (!c) return;
  if (pvCanvas && prev && prev.alive) { c.replaceWith(pvCanvas); }
  else { try { await loadThree(); } catch (e) { return; } const c2 = $("#pv"); if (!c2) return; prev = new Preview(c2, 1); pvCanvas = c2; }
  dressPrev();
  app.querySelectorAll("[data-at]").forEach(r => r.oninput = () => { ed.a[+r.dataset.at] = +r.value; ed.pre = null; r.nextElementSibling.value = r.value; $("#eo").textContent = edOvr(); });
  const pt = $("#apot"); if (pt) pt.oninput = () => { ed.pot = +pt.value; pt.nextElementSibling.value = pt.value; };
  const b = (id, f) => { const e = $(id); if (e) e.oninput = () => { f(e.value); if (id !== "#enat" && id !== "#eage") dressPrev(); }; }; b("#en", v => ed.name = v); b("#enum", v => ed.num = clamp(parseInt(v) || 0, 0, 99)); b("#eage", v => ed.age = clamp(parseInt(v) || 18, 15, 45)); b("#eht", v => ed.ht = clamp(parseInt(v) || 181, 150, 210)); b("#enat", v => ed.nat = v);
}
function dressPrev() { if (!prev || !prev.alive || !ed) return; const k = kitOf(ed.p && ed.p.club ? ed.p.club : S.mgr.club); k.gk = "#35d07f"; prev.zoom = tab.zoom ? 1 : 0; prev.rig.dress(0, { look: ed.look, kit: k, num: ed.num || "", name: ed.name.trim().split(" ").slice(-1)[0], gk: ed.positions[0] === "GK", ht: ed.ht }); }
function closeCreator(v) { if (prev) { prev.dispose(); prev = null; pvCanvas = null; } ed = null; go(v || "squad"); }

// ---------------------------------------------------------------- actions
const keepY = () => { const y = window.scrollY; render(); window.scrollTo(0, y); };
const A = {
  go: v => go(v),
  continueSave: () => { S = loadSaved(); view = "home"; render(); if (!S.mgr.club && !S.mgr.managed.length) pickClub(); },
  cloudRestore: async (_, b) => { b.disabled = true; b.textContent = "Restoring…"; try { S = await cloudLoad(); save(true); go("home"); } catch (e) { b.disabled = false; b.textContent = "Try again"; toast("The backup could not be read."); } },
  cloudNow: async () => { toast("Backing up…"); toast(await cloudSave(true) ? "Backed up." : "Backup didn't go through. Try again in a minute."); },
  pickLg: v => pickClub(v), lgtab: v => { tab.lg = v; render(); },
  create: () => openCreator(null), badge: () => { if (startCourse()) toast("Course started."); render(); },
  cuptab: v => { tab.cup = v; render(); }, setLevel: v => { S.settings.sim = +v; render(); }, setDiff: v => { S.settings.diff = +v; render(); },
  set: v => { const [k, x] = JSON.parse(v); S.settings[k] = x; if (k === "gq") S.settings.flat = false; render(); },
  dragMode: () => { tab.drag = !tab.drag; render(); }, resetPos: () => { myClub().off = {}; toast("Positions reset."); render(); },
  clubInfo: v => { const c = C(v); sheet(c.name, `<p class="muted small">${esc(c.stadium)} · Manager: ${esc(c.mgr || (v === S.mgr.club ? S.mgr.name : "vacant"))} · Squad ${strength(v).toFixed(1)}</p><div class="list">${squad(v).sort((a, b) => b.ovr - a.ovr).map(p => `<button class="li" data-r="${p.id}">${ovrB(p.ovr)}<span class="main"><span class="nm">${esc(p.name)}</span><span class="sub">${posStr(p)} · ${p.age} · ${money(value(p))}</span></span></button>`).join("")}</div>`).then(r => { if (r) playerSheet(+r); }); },
  edtab: v => { tab.ed = v; tab.zoom = v === "look" ? tab.zoom : false; render(); }, pvz: () => { tab.zoom = !tab.zoom; render(); },
  edl: v => { const [k, x] = v.split(":"); ed.look[k] = +x; if (["hair", "hc", "beard", "skin"].includes(k) && !tab.zoomSet) { tab.zoom = true; tab.zoomSet = true; } keepY(); if (k === "cele" && prev) { prev.state = "cele"; clearTimeout(prev.ct); const q = prev; q.ct = setTimeout(() => q.state = "run", 2600); } },
  edt: v => { ed.look[v] = ed.look[v] ? 0 : 1; keepY(); }, edf: v => { const [k, x] = v.split(":"); ed[k] = k === "wf" || k === "sm" ? +x : x; keepY(); },
  edpos: v => { const o = ed.p ? null : calcOvr(ed), was = ed.positions[0]; ed.positions = [v].concat(ed.positions.filter(x => x !== v && x !== was && v !== "GK")); if (o != null) levelTo(o); else if ((v === "GK") !== (was === "GK")) { toast("Set his goalkeeping under Ability."); } keepY(); },
  edalt: v => { ed.positions = ed.positions.includes(v) ? ed.positions.filter(x => x !== v) : ed.positions.concat(v).slice(0, 4); keepY(); },
  edpre: v => { preset(v); keepY(); }, edtr: v => { if (ed.tr.includes(v)) ed.tr = ed.tr.filter(x => x !== v); else if (ed.tr.length < 3) ed.tr.push(v); else toast("Three traits at most. Remove one first."); keepY(); },
  edcancel: () => { const p = ed && ed.p; closeCreator("squad"); if (p) playerSheet(p.id); },
  edsave: () => {
    const nm = ed.name.trim().replace(/\s+/g, " "); if (!nm) { tab.ed = "bio"; render(); toast("Give him a name first."); const e = $("#en"); if (e) e.focus(); return; } ed.name = nm;
    const clash = squad(ed.p && ed.p.club ? ed.p.club : S.mgr.club).find(x => x.num === ed.num && x !== ed.p); if (clash) clash.num = 0;
    let p = ed.p; if (p) { const o = edOvr(); Object.assign(p, { name: nm, num: ed.num, nat: ed.nat, age: ed.age, ht: ed.ht, positions: ed.positions.slice(), ft: ed.ft, wf: ed.wf, sm: ed.sm, a: ed.a.slice(), tr: ed.tr.slice(), ovr: o, pot: Math.max(ed.pot, o), of: 0, ed: 1 }); const base = Object.assign({}, p); delete base.look; base.name = ed.n0; base.nat = ed.t0; if (JSON.stringify(lookOf(base)) === JSON.stringify(ed.look) && base.name === nm && base.nat === ed.nat) delete p.look; else p.look = Object.assign({}, ed.look); p.peak = Math.max(p.peak, o); }
    else p = createPlayer(ed, S.mgr.club);
    const isNew = !ed.p; closeCreator("squad"); save(true); if (isNew) toast(`${p.name} joins ${myClub().name}!`); else playerSheet(p.id);
  },
  importStart: async () => { try { S = await importCode($("#imp").value); save(true); view = "home"; render(); toast("Career restored."); } catch (e) { toast("That code didn't work. Check you pasted all of it."); } },
  importHere: async () => { try { const s = await importCode($("#imp2").value); if (await confirmBox("Restore this career?", "<p>It replaces the career on this device.</p>", "Restore")) { S = s; dropUndo(); save(true); go("home"); toast("Career restored."); } } catch (e) { toast("That code didn't work. Check you pasted all of it."); } },
  exportCode: async (_, b) => {
    const code = await exportCode(); const ta = $("#expout"); ta.style.display = "block"; ta.value = code;
    try { await navigator.clipboard.writeText(code); toast(`Backup code copied (${Math.round(code.length / 1024)} KB). Paste it somewhere safe, like Notes.`); }
    catch (e) { ta.select(); toast("Select the code below and copy it."); }
  },
  restartSeason: async () => {
    if (!await confirmBox(`Restart ${seasonLabel(S.year)}?`, `<p>You go back to matchday 1. Your squad stays exactly as it is, and everyone is fit and available.</p><p>All results from this season are wiped. You can undo this until matchday 3.</p>`, "Restart season")) return;
    const i = await choose("Career difficulty", LEVELS.map((x, j) => ({ label: x[0] + (j === simLevel() ? " (current)" : ""), sub: x[5] }))); if (i === null) { toast("Nothing changed."); return; }
    const before = packState(S); try { restartSeason(); } catch (e) { S = unpackState(before); render(); toast("The restart didn't work. Your season is unchanged."); return; }
    S.settings.sim = i; save(true); keepUndo(before); go("home"); toast("Season restarted. Good luck!");
  },
  undoRestart: async () => { const u = undoCode(); if (u && await confirmBox("Undo the restart?", "<p>This brings back the season as it was before you restarted it.</p>", "Undo")) { S = unpackState(u); dropUndo(); save(true); go("home"); toast("Your old season is back."); } },
  newCareer: async () => { if (await confirmBox("Start over?", "<p>This replaces your current career on this device. Copy a backup code first if you want to keep it.</p>", "Start over")) { try { localStorage.removeItem(KEY); } catch (e) { } dropUndo(); S = null; render(); } },
  kickoff: async () => { if (await confirmBox(`Start ${seasonLabel(S.year)}?`, "<p>Matchday 1 is next. The summer window stays open until Matchday 3.</p>", "Kick off")) { S.phase = "season"; render(); } },
  advance: () => { playMatchday(); save(true); roundUp(); },
  playLive: () => startLive(),
  quickSim: () => quickSim(),
  seasonEnd: () => seasonEnd(),
  liveSub, liveTac, liveRatings, liveGo,
  liveTalk: async () => { const s = live.m.sides[live.si], o = live.m.sides[1 - live.si]; await teamTalk(s.goals > o.goals ? "winning" : s.goals < o.goals ? "losing" : "drawing", "Half-time team talk"); },
  liveSpeed: () => { const k = Object.keys(SPEEDS); S.settings.speed = k[(k.indexOf(S.settings.speed) + 1) % k.length]; renderLive(); },
  liveSkip: () => { const sp = S.settings.speed; S.settings.speed = "instant"; clearTimeout(live.timer); const end = live.m.minute < 45 + live.extra1 ? [45 + live.extra1, "ht"] : live.m.minute < 70 ? [70, "70"] : [90 + live.extra2, "ft"]; runTo(end[0], end[1]); if (S) S.settings.speed = sp; },
  player: v => playerSheet(+v),
  sort: v => { sortBy = v; render(); },
  plan: () => seasonPlan(), sqtab: v => { tab.sq = v; render(); }, bench: v => benchPick(+v).then(keepY), benchAuto: () => { myClub().bench = null; keepY(); },
  trial: v => playerSheet(+v), trialAll: () => { trialists().forEach(signTrial); toast("All signed."); render(); }, realLook: () => { const q = Object.assign({}, ed.p); delete q.look; ed.look = lookOf(q); keepY(); },
  slot: v => slotMenu(+v),
  autoXI: () => { myClub().lineup = null; toast("Your assistant will pick the best XI."); render(); },
  formation: async () => { const n = Object.keys(FORMS); const j = await choose("Formation", n.map(f => ({ label: f, sub: `Familiarity ${pct(myClub().fam[f])}` }))); if (j !== null) { const c = myClub(); c.tactic.f = n[j]; c.lineup = null; c.duty = {}; c.off = {}; render(); } },
  tac: v => { const [k, x] = v.split(":"); myClub().tactic[k] = +x; render(); },
  preset: v => { const t = myClub().tactic; [t.m, t.p, t.t, t.w] = PRESETS[v]; toast(`${v} set.`); render(); },
  train: v => { myClub().tactic.tr = v; toast(`Training focus: ${v}`); render(); },
  trtab: v => { tab.tr = v; render(); },
  search: () => {
    const f = { name: $("#sn").value.trim(), pos: $("#sp").value, min: +$("#so").value || 40, age: +$("#sa").value || 45, max: +$("#sx").value || 999, lg: $("#sl").value };
    const plain = x => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ø/g, "o").replace(/ı/g, "i").toLowerCase();
    tab.f = f; const nm = plain(f.name);
    tab.res = Object.values(S.players).filter(p => !p.retired && p.club !== S.mgr.club && (!nm || plain(p.name).includes(nm)) && (!f.pos || p.positions.includes(f.pos)) && !p.trial && !mineLoan(p) && p.ovr >= f.min && p.age <= f.age && (!f.lg || (p.club && C(p.club).lg === f.lg)) && (!p.club || value(p) <= f.max)).sort((a, b) => b.ovr - a.ovr).map(p => p.id);
    render();
  },
  offerResp: v => offerResp(+v),
  renewP: v => negotiate(P(+v), true, 0).then(render),
  openMsg: v => { const m = S.inbox[+v]; m.read = true; info(m.title, `<p class="small muted">${esc(m.when)}</p><p>${esc(m.body).replace(/\n/g, "<br>")}</p>`).then(render); },
  readAll: () => { S.inbox.forEach(m => m.read = true); render(); },
  toWages: async () => { const c = myClub(); const n = await askNum("Into wages", "£m to move", 0, 0, Math.floor(c.balance), 1); if (n) { c.balance -= n; c.wb += 12 * n; render(); } },
  toTransfers: async () => { const c = myClub(); const room = Math.max(0, Math.floor((c.wb - wageBill(c.key)) / 12)); const n = await askNum("Into transfers", "Blocks of £12k/wk", 0, 0, room, 1, `You have room for ${room} block(s).`); if (n) { c.wb -= 12 * n; c.balance += .8 * n; render(); } },
  askBoard: async () => {
    const c = myClub(), m = S.mgr, key = `${S.year}-${Math.floor(S.md / 10)}`;
    if (S.askedBoard === key) { toast("The board won't hear the same request again so soon."); return; }
    S.askedBoard = key;
    if (m.conf >= 70 && rnd() < .35 + (m.skills["Man-Management"] - 10) * .03) { const x = r1(3 + c.rep / 10); c.balance += x; toast(`The board backs you with an extra ${money(x)}.`); }
    else { m.conf = clamp(m.conf - 3, 0, 100); toast("The board declines and isn't impressed you asked."); }
    render();
  },
  spend: v => { spendPoint(v); render(); },
  hire: async v => {
    const s = S.staffC[+v]; if (!s) return; const cur = S.staff[s.role];
    if (!(await confirmBox(`Hire ${s.name}?`, `<p>${s.role}, rating ${s.rating}, £${s.wage}k/wk.${cur ? ` Replaces ${esc(cur.name)} (${cur.rating}).` : ""}</p>`, "Offer job"))) return;
    if (wageBill(S.mgr.club) + s.wage - (cur ? cur.wage : 0) > myClub().wb) { toast("Not enough room in the wage budget."); return; }
    const ok = s.former || rnd() < clamp(.5 + (myClub().rep - 60) / 60 - (s.rating - 12) * .04, .15, .95);
    S.staffC.splice(+v, 1);
    if (ok) { S.staff[s.role] = s; toast(`${s.name} joins as ${s.role}!`); } else toast(`${s.name} turns the job down.`);
    render();
  },
  jobOffer: async v => { if (await clubPreview(v) && await contractTalks(v)) go("home"); },
  apply: async v => {
    const key = `${S.year}-${S.md}`; S.applied = S.applied || {};
    if (S.applied[v] === key) { toast("You've already applied this week."); return; }
    S.applied[v] = key;
    if (S.sandbox || rnd() < interviewChance(v)) { toast(`Interview success! ${C(v).name} want you.`); if (await clubPreview(v) && await contractTalks(v)) go("home"); }
    else { toast(`${C(v).name} have chosen other candidates.`); render(); }
  },
  resign: async () => { if (await confirmBox("Resign?", "<p>You'll be out of work until another club hires you.</p>", "Resign")) { leaveClub(false); go("home"); } },
  speed: v => { S.settings.speed = v; render(); },
  autosubs: v => { S.settings.autoSubs = v === "1"; render(); },
};
document.addEventListener("click", e => {
  if (e.target.closest(".sheet-bg")) return;
  const b = e.target.closest("[data-a]"); if (!b) return;
  const f = A[b.dataset.a]; if (f) f(b.dataset.v, b);
});

// ---------------------------------------------------------------- boot
function start(data) {
  if (data && data.S && data.S.mgr) S = unpackState(data.S);
  else { const s = loadSaved(); if (s && s.mgr && s.v === 2 && s.mgr.managed.length) S = s; }
  render(); cloudInit(); setTimeout(() => loadThree().catch(() => { }), 1500);
}
try {
  const hot = window.claude && window.claude.hot;
  if (hot) { hot.snapshot(() => ({ S: S ? JSON.parse(packState(S)) : null })); hot.ready ? hot.ready(start) : start(hot.data || {}); }
  else start({});
} catch (e) { start({}); }
}
