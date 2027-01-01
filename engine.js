/* Gaffer 27 - career engine (no DOM). State lives in S and is plain JSON.
   Five leagues run side by side. 18-team leagues play 34 rounds spread over the same 38 matchdays. */
"use strict";
const START = 2026;
let S = null;

const POS = ["GK", "CB", "LB", "RB", "DM", "CM", "AM", "LW", "RW", "ST"];
const GROUP = { GK: "GK", CB: "DEF", LB: "DEF", RB: "DEF", DM: "MID", CM: "MID", AM: "MID", LW: "ATT", RW: "ATT", ST: "ATT" };
const FIT = {
  CB: { DM: .85, RB: .82, LB: .82 },
  RB: { LB: .85, CB: .82, RW: .82, DM: .75, CM: .72 },
  LB: { RB: .85, CB: .82, LW: .82, DM: .75, CM: .72 },
  DM: { CM: .93, CB: .85, AM: .78 },
  CM: { DM: .92, AM: .90, RW: .75, LW: .75 },
  AM: { CM: .90, LW: .88, RW: .88, ST: .85, DM: .75 },
  LW: { RW: .90, AM: .88, ST: .83, LB: .72, CM: .72 },
  RW: { LW: .90, AM: .88, ST: .83, RB: .72, CM: .72 },
  ST: { AM: .85, LW: .83, RW: .83 },
};
const FORMS = {
  "4-3-3": [["LW", "ST", "RW"], ["CM", "CM"], ["DM"], ["LB", "CB", "CB", "RB"], ["GK"]],
  "4-2-3-1": [["ST"], ["LW", "AM", "RW"], ["DM", "DM"], ["LB", "CB", "CB", "RB"], ["GK"]],
  "4-4-2": [["ST", "ST"], ["LW", "CM", "CM", "RW"], ["LB", "CB", "CB", "RB"], ["GK"]],
  "4-1-4-1": [["ST"], ["LW", "CM", "CM", "RW"], ["DM"], ["LB", "CB", "CB", "RB"], ["GK"]],
  "3-5-2": [["ST", "ST"], ["CM", "CM"], ["LB", "DM", "RB"], ["CB", "CB", "CB"], ["GK"]],
  "3-4-3": [["LW", "ST", "RW"], ["LB", "CM", "CM", "RB"], ["CB", "CB", "CB"], ["GK"]],
  "5-3-2": [["ST", "ST"], ["CM", "DM", "CM"], ["LB", "CB", "CB", "CB", "RB"], ["GK"]],
  "3-4-2-1": [["ST"], ["AM", "AM"], ["LB", "CM", "CM", "RB"], ["CB", "CB", "CB"], ["GK"]],
  "4-1-2-1-2": [["ST", "ST"], ["AM"], ["CM", "CM"], ["DM"], ["LB", "CB", "CB", "RB"], ["GK"]],
  "4-5-1": [["ST"], ["LW", "CM", "DM", "CM", "RW"], ["LB", "CB", "CB", "RB"], ["GK"]],
  "5-4-1": [["ST"], ["LW", "CM", "CM", "RW"], ["LB", "CB", "CB", "CB", "RB"], ["GK"]],
  "4-2-2-2": [["ST", "ST"], ["AM", "AM"], ["DM", "DM"], ["LB", "CB", "CB", "RB"], ["GK"]],
};
const slotsOf = f => FORMS[f].slice().reverse().flat();
const MENT = { "-2": "Very defensive", "-1": "Defensive", "0": "Balanced", "1": "Attacking", "2": "Very attacking" };
const PRESS = { "-1": "Low block", "0": "Mid block", "1": "High press" };
const TEMPO = { "-1": "Patient", "0": "Normal", "1": "Direct" };
const WIDTH = { "-1": "Narrow", "0": "Normal", "1": "Wide" };
const LINE = { "-1": "Deep", "0": "Standard", "1": "High" };

// ---------------------------------------------------------------- leagues
const LEAGUES = {
  ENG: { name: "Premier League", country: "England", down: 3, euro: 7, ucl: 5 },
  ESP: { name: "La Liga", country: "Spain", down: 3, euro: 7, ucl: 5 },
  ITA: { name: "Serie A", country: "Italy", down: 3, euro: 7, ucl: 4 },
  GER: { name: "Bundesliga", country: "Germany", down: 2, euro: 6, ucl: 4 },
  FRA: { name: "Ligue 1", country: "France", down: 2, euro: 5, ucl: 3 },
};
const MDS = 38, BREAK = [18, 19, 20, 21]; // matchdays off for 18-team leagues

// ---------------------------------------------------------------- attributes
const ATTR = ["Pace", "Shooting", "Passing", "Dribbling", "Defending", "Physical", "Stamina", "Heading", "Goalkeeping"];
const ATTR_S = ["PAC", "SHO", "PAS", "DRI", "DEF", "PHY", "STA", "HEA", "GK"];
const POS_W = {
  ST: [.16, .40, .08, .18, 0, .10, 0, .08, 0], LW: [.26, .22, .18, .30, 0, .02, .02, 0, 0], RW: [.26, .22, .18, .30, 0, .02, .02, 0, 0],
  AM: [.12, .20, .30, .32, 0, .02, .04, 0, 0], CM: [.07, .10, .34, .22, .15, .05, .07, 0, 0], DM: [.06, .03, .25, .13, .36, .11, .06, 0, 0],
  CB: [.10, 0, .07, .04, .50, .19, 0, .10, 0], LB: [.20, 0, .18, .14, .33, .06, .09, 0, 0], RB: [.20, 0, .18, .14, .33, .06, .09, 0, 0],
  GK: [0, 0, 0, 0, 0, 0, 0, 0, 1],
};
const POS_B = { ST: 1.6, LW: 0, RW: 0, AM: 1.4, CM: 2.8, DM: 3.6, CB: 2.2, LB: 2.3, RB: 2.3, GK: 0 };
const TRAITS = {
  "Clinical": "Steadier shooting inside the box", "Long shots": "More accurate from distance", "Playmaker": "Crisper passing",
  "Trickster": "Harder to tackle when dribbling", "Rapid": "Extra top speed", "Engine": "Tires more slowly", "Ball winner": "Wins more tackles",
  "Aerial": "Wins more headers", "Dead ball": "Better free kicks and penalties", "Shot stopper": "Keeper with quicker reactions",
};
const rawOvr = p => { const w = POS_W[p.positions[0]]; let t = 0; for (let i = 0; i < 9; i++) t += w[i] * p.a[i]; return t; };
const calcOvr = p => clamp(Math.round(rawOvr(p) + POS_B[p.positions[0]]), 1, 99);
/* Move a player's overall by n and carry his attributes with it. */
function bump(p, n) {
  if (!n) return;
  const w = POS_W[p.positions[0]], o = clamp(p.ovr + n, 30, 99); n = o - p.ovr; p.ovr = o;
  for (let i = 0; i < 9; i++) if (w[i] >= .05) p.a[i] = clamp(p.a[i] + n, 5, 99);
}
function traitsOf(p) {
  if (p.tr) return p.tr;
  const a = p.a, t = [];
  if (p.positions[0] === "GK") return a[8] >= 84 ? ["Shot stopper"] : [];
  if (a[0] >= 89) t.push("Rapid"); if (a[1] >= 85) t.push("Clinical"); if (a[2] >= 85) t.push("Playmaker"); if (a[3] >= 87) t.push("Trickster");
  if (a[4] >= 85) t.push("Ball winner"); if (a[7] >= 85) t.push("Aerial"); if (a[6] >= 90) t.push("Engine");
  return t.slice(0, 3);
}

// ---------------------------------------------------------------- player roles (duties) per slot
// at: how far forward he plays, w: drift wide (+) or inside (-), run: runs in behind, sh: shoots, e: [attack, midfield, defence] weight change, k: key attributes
const DUTY = {
  GK: [["Goalkeeper", "Stays on his line", 0, 0, 0, 0, [0, 0, 0], [8]], ["Sweeper keeper", "Comes out to clear and start attacks", .06, 0, 0, 0, [0, .1, -.05], [8, 2]]],
  CB: [["Central defender", "Marks and clears", 0, 0, 0, 0, [0, 0, 0], [4]], ["Ball-playing defender", "Starts moves from the back", .04, 0, 0, 0, [0, .3, -.06], [4, 2]], ["Stopper", "Steps out to meet the striker", .08, 0, 0, 0, [0, .05, .05], [4, 5]], ["Cover", "Sits deeper and sweeps up", -.08, 0, 0, 0, [0, 0, .04], [4, 0]]],
  LB: [["Full-back", "Balanced", 0, 0, .1, 0, [0, 0, 0], [4, 6]], ["Wing-back", "Bombs forward and crosses", .22, .06, .4, 0, [.6, .1, -.15], [0, 6, 2]], ["Inverted full-back", "Tucks into midfield", .1, -.5, 0, 0, [0, .5, -.08], [2, 4]], ["Defensive full-back", "Holds his position", -.05, 0, -.1, 0, [-.5, 0, .1], [4, 5]]],
  DM: [["Anchor", "Shields the defence", -.04, 0, 0, 0, [0, 0, .06], [4, 5]], ["Deep playmaker", "Dictates the tempo", 0, 0, 0, 0, [.2, .15, -.1], [2, 3]], ["Ball-winner", "Hunts the ball", .06, 0, 0, 0, [0, .05, .05], [4, 6]], ["Half-back", "Drops between the centre-backs", -.16, 0, 0, 0, [-.1, -.1, .15], [4, 2]]],
  CM: [["Central midfielder", "Balanced", 0, 0, .1, 0, [0, 0, 0], [2, 6]], ["Box-to-box", "Up and down all match", .1, 0, .4, .1, [.3, 0, .1], [6, 5]], ["Playmaker", "Looks for the killer pass", 0, 0, 0, 0, [.2, .15, -.15], [2, 3]], ["Goal-getter", "Arrives late in the box", .18, 0, .6, .25, [.7, -.15, -.2], [1, 6]]],
  AM: [["Attacking midfielder", "Links midfield and attack", 0, 0, .2, 0, [0, 0, 0], [2, 3]], ["Shadow striker", "Runs beyond the forward", .18, 0, .7, .2, [.2, -.2, 0], [1, 0]], ["Number ten", "Creates in the hole", 0, 0, 0, -.1, [.1, .1, -.05], [2, 3]]],
  LW: [["Winger", "Hugs the line and crosses", 0, .1, .3, -.1, [0, 0, 0], [0, 3]], ["Inside forward", "Cuts in to shoot", .06, -.35, .5, .25, [.12, -.05, -.03], [1, 3]], ["Wide playmaker", "Drifts in to create", -.06, -.3, .1, 0, [0, .2, 0], [2, 3]], ["Defensive winger", "Tracks back", -.12, 0, .1, 0, [-.2, .05, .25], [6, 4]]],
  ST: [["Centre-forward", "A bit of everything", 0, 0, .4, 0, [0, 0, 0], [1, 3]], ["Poacher", "Lives on the last shoulder", .08, 0, .8, .25, [.08, -.2, 0], [1, 0]], ["Target man", "Wins headers and holds it up", 0, 0, .1, 0, [0, .15, 0], [5, 7]], ["False nine", "Drops deep to create", -.2, 0, .1, -.1, [-.05, .4, 0], [2, 3]], ["Pressing forward", "Closes down defenders", 0, 0, .4, 0, [-.04, .15, .06], [6, 0]]],
};
DUTY.RB = DUTY.LB; DUTY.RW = DUTY.LW;
const dutyOf = (c, i, slot) => DUTY[slot][(c.duty && c.duty[i]) || 0] || DUTY[slot][0];
const keyFit = (p, d) => d[7].reduce((t, i) => t + p.a[i], 0) / d[7].length - (rawOvr(p));

// ---------------------------------------------------------------- coaching badges
const BADGES = [["No badge", 0, 0, ""], ["National C", 6, .05, "Basics of coaching"], ["National B", 9, .15, "Session design"], ["UEFA B", 12, .4, "Tactical periodisation"], ["UEFA A", 16, .9, "Elite team management"], ["UEFA Pro", 22, 2, "The top licence"]];
const TRAINING = {
  Balanced: "Small all-round gains.", Attacking: "+3% chance creation next match.",
  Defending: "-3% chances conceded next match.", Fitness: "Faster recovery between matches.",
  Tactical: "Faster familiarity with your formation.", Youth: "Boosts development of U21 players.",
};
const ROLES = ["Star Player", "Regular Starter", "Rotation", "Squad Player", "Youth Prospect"];
const ROLE_SHARE = { "Star Player": .7, "Regular Starter": .5, "Rotation": .25, "Squad Player": 0, "Youth Prospect": 0 };
const PERS = ["Professional", "Ambitious", "Loyal", "Temperamental", "Balanced", "Determined"];
const W_ATT = { ST: 1, LW: .9, RW: .9, AM: .9, CM: .45, DM: .15, LB: .25, RB: .25, CB: .05, GK: 0 };
const W_MID = { CM: 1, DM: .9, AM: .8, LW: .4, RW: .4, ST: .2, LB: .3, RB: .3, CB: .15, GK: 0 };
const W_DEF = { GK: 1.6, CB: 1, LB: .7, RB: .7, DM: .7, CM: .3, AM: .1, LW: .08, RW: .08, ST: .05 };
const MID_REF = 4.6;
const STYLES = ["Gegenpress", "Tiki-Taka Possession", "Counter-Attack", "Park the Bus", "Wing Play", "All-Out Attack", "Balanced"];
const PRESETS = {
  "Gegenpress": [1, 1, 1, 0], "Tiki-Taka Possession": [0, 0, -1, -1], "Counter-Attack": [-1, 0, 1, 0],
  "Park the Bus": [-2, -1, 0, -1], "Wing Play": [0, 0, 0, 1], "All-Out Attack": [2, 1, 1, 1], "Balanced": [0, 0, 0, 0],
};
const SKILLS = ["Tactical", "Motivation", "Man-Management", "Negotiation", "Youth Development"];
const STAFF_ROLES = ["Assistant Manager", "First-Team Coach", "Chief Scout", "Youth Coach"];

// ---------------------------------------------------------------- utils
const rnd = Math.random;
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const ru = (a, b) => a + rnd() * (b - a);
const rc = a => a[Math.floor(rnd() * a.length)];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const r1 = x => Math.round(x * 10) / 10;
function gauss(m, s) { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return m + s * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }
const money = m => m >= 1 ? `£${m.toFixed(1)}m` : `£${Math.round(m * 1000)}k`;
const seasonLabel = y => `${y}/${String(y + 1).slice(-2)}`;
const ordinal = n => (n % 100 >= 10 && n % 100 <= 20) ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
const baseWage = o => Math.max(2, Math.round(120 * Math.exp(0.12 * (o - 85))));
const sum = a => a.reduce((x, y) => x + y, 0);

function styleOf(t) {
  const m = t.m, p = t.p, tp = t.t, w = t.w;
  if (m >= 2) return "All-Out Attack";
  if (p === 1 && tp === 1) return "Gegenpress";
  if (m <= -1 && p === -1) return "Park the Bus";
  if (m <= 0 && tp === 1) return "Counter-Attack";
  if (tp === -1 && m >= 0) return "Tiki-Taka Possession";
  if (w === 1 && m >= 0) return "Wing Play";
  return "Balanced";
}
function posFit(positions, slot) {
  let best = 0;
  positions.forEach((p, i) => {
    let f;
    if (p === slot) f = i === 0 ? 1 : .96;
    else if (p === "GK" || slot === "GK") f = .3;
    else f = FIT[p][slot] || .6;
    best = Math.max(best, f);
  });
  return best;
}
function poisson(lh, la) {
  const pmf = (l, k) => { let f = 1; for (let i = 2; i <= k; i++) f *= i; return Math.exp(-l) * l ** k / f; };
  let w = 0, d = 0, l = 0;
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
    const pr = pmf(lh, i) * pmf(la, j);
    if (i > j) w += pr; else if (i === j) d += pr; else l += pr;
  }
  const s = w + d + l; return [w / s, d / s, l / s];
}
const newStats = () => ({ apps: 0, starts: 0, goals: 0, assists: 0, rsum: 0, motm: 0, yel: 0, red: 0, cs: 0 });

// ---------------------------------------------------------------- entities
const P = id => S.players[id];
const C = k => S.clubs[k] || (k && k[0] === "~" ? lowClub(k) : undefined);
const avail = p => p.injury === 0 && p.susp === 0 && !p.retired;
const avgR = (p, s) => { s = s || p.season; return s.apps ? s.rsum / s.apps : 0; };
const pos0 = p => p.positions[0];
const posStr = p => p.positions.join("/");

function value(p) {
  const base = 40 * Math.exp(0.132 * (p.ovr - 80));
  const a = p.age, gap = Math.max(0, p.pot - p.ovr);
  const am = a <= 21 ? 1.25 + gap * .035 : a <= 24 ? 1.15 + gap * .02 : a <= 27 ? 1 : a <= 29 ? .8 : a <= 31 ? .55 : a <= 33 ? .33 : .18;
  const yl = p.ce - (S.year + 1);
  const cm = yl <= 0 ? .45 : yl === 1 ? .7 : yl === 2 ? .88 : 1;
  return r1(Math.max(.1, base * am * cm));
}

function mkPlayer(name, positions, age, ovr, pot, club, a) {
  const id = ++S.nextId;
  const p = {
    id, name, positions, age, ovr, pot: Math.max(pot, ovr), peak: ovr, club, wage: 0, ce: START + 3,
    a: a || rollAttrs(positions[0], ovr, age), ft: rnd() < .22 ? "L" : "R", wf: ri(2, 4), sm: positions[0] === "GK" ? 1 : ri(2, 3), ht: positions[0] === "GK" || positions[0] === "CB" ? ri(183, 196) : ri(170, 188), nat: "",
    morale: ri(62, 78), fitness: 100, injury: 0, injName: "", susp: 0, yc: 0, season: newStats(), career: newStats(),
    log: [], form: [], pers: rc(PERS), promise: null, listed: false, retired: false, scouted: null, joined: S.year, academy: false,
  };
  S.players[id] = p;
  return p;
}
function rollAttrs(pos, ovr, age) {
  const w = POS_W[pos], a = [];
  for (let i = 0; i < 9; i++) a.push(clamp(Math.round(w[i] >= .05 ? ovr + gauss(0, 4) : ovr - 14 + gauss(0, 7)), 20, 95));
  if (pos === "GK") { for (let i = 0; i < 8; i++) a[i] = ri(18, 55); a[8] = ovr; } else a[8] = ri(6, 14);
  const t = { positions: [pos], a }, d = ovr - (rawOvr(t) + POS_B[pos]);
  for (let i = 0; i < 9; i++) if (w[i] >= .05) a[i] = clamp(Math.round(a[i] + d), 5, 99);
  return a;
}
function mkClub(key, info) {
  const [f, m, p, t, w] = info.tactic || ["4-2-3-1", 0, 0, 0, 0];
  const fam = {}; Object.keys(FORMS).forEach(n => fam[n] = .4); fam[f] = 1;
  return {
    key, name: info.name, sh: info.sh, lg: info.lg, tier: info.tier, rep: info.rep, balance: info.budget, wb: 0, baseWb: 0, stadium: info.stadium, cap: info.cap,
    mgr: info.manager, tactic: { f, m, p, t, w, l: p > 0 ? 1 : 0, tr: "Balanced" }, players: [], fam, conf: 60, target: 10, expRank: 10,
    lineup: null, titles: [], vac: null, duty: {}, off: {}, tk: {},
  };
}
const short = c => c.sh || c.name;
function mkStaff(name, role, rating, former) {
  return { name, role, rating, wage: Math.max(2, Math.round(2 * Math.exp(.12 * rating))), former: !!former };
}
function mkManager(name, age, bg) {
  const base = { "Sunday League": [25, 6], "Former Pro": [45, 9], "International Legend": [60, 11] }[bg];
  const skills = {}; SKILLS.forEach(s => skills[s] = base[1] + ri(0, 2));
  if (bg === "Former Pro") skills["Man-Management"] += 2;
  if (bg === "International Legend") skills.Motivation += 3;
  if (bg === "Sunday League") { skills.Tactical += 2; skills["Youth Development"] += 2; }
  const xp = {}; SKILLS.forEach(s => xp[s] = 0);
  const sp = {}; STYLES.forEach(s => sp[s] = 0);
  return {
    name, age, bg, rep: base[0], skills, xp, stylePts: sp, points: 0, club: null, ce: null, wage: 0, earnings: 0,
    career: [], trophies: [], former: [], pstats: {}, conf: 60, badge: bg === "Sunday League" ? 0 : bg === "Former Pro" ? 2 : 3, course: 0, swdl: [0, 0, 0], twdl: [0, 0, 0], managed: [], awards: [],
  };
}
function repLabel(r) {
  for (const [lim, lab] of [[20, "Unknown"], [40, "Local"], [55, "National"], [70, "Respected"], [85, "World-class"], [101, "Legendary"]])
    if (r <= lim) return lab;
  return "Legendary";
}
const styleLevel = s => Math.min(10, Math.floor(Math.sqrt(S.mgr.stylePts[s] / 3)));
function signature() {
  const s = STYLES.reduce((a, b) => S.mgr.stylePts[b] > S.mgr.stylePts[a] ? b : a);
  return S.mgr.stylePts[s] > 0 ? s : null;
}
const isFormer = id => S.mgr.former.includes(id);
function addFormer(id) { if (!isFormer(id)) S.mgr.former.push(id); }
const SKILL_MAX = 25;
const skillRoom = () => sum(SKILLS.map(s => Math.max(0, SKILL_MAX - S.mgr.skills[s])));
/* Skill points stop coming once every attribute is full. Returns how many were added. */
function givePoints(n) { const m = S.mgr, g = clamp(skillRoom() - m.points, 0, n); m.points += g; return g; }
function addXp(skill, amt) {
  const m = S.mgr;
  if (m.skills[skill] >= SKILL_MAX) return false;
  m.xp[skill] += amt;
  const need = 20 + m.skills[skill] * 6;
  if (m.xp[skill] >= need) {
    m.xp[skill] -= need; m.skills[skill]++; m.points = Math.min(m.points, skillRoom());
    msg("Skill improved", `Your ${skill} attribute has risen to ${m.skills[skill]}.`, "manager");
    return true;
  }
  return false;
}

// ---------------------------------------------------------------- new game
function newGame(name, age, bg, sandbox) {
  S = {
    v: 2, v3: 1, v4: 1, year: START, md: 1, phase: "preseason", players: {}, clubs: {}, nextId: 1, sandbox, mgr: mkManager(name, age, bg),
    inbox: [], news: [], offers: [], jobOffers: [], history: [], retiredPool: [], fa: [], staff: {}, staffC: [], shortlist: [],
    scout: 2, settings: { speed: "normal", autoSubs: false, mode: "team", half: 2, diff: 1, cam: "broadcast", sound: true, offside: true, sim: 2 },
    lg: {}, cups: {}, cupDue: false, unemployedMds: 0, warned: false,
  };
  for (const [k, info] of Object.entries(CLUBS)) S.clubs[k] = mkClub(k, info);
  for (const [k, txt] of Object.entries(SQUADS)) loadSquad(k, txt);
  loadWorld();
  for (const c of Object.values(S.clubs)) {
    if (c.tier === 3) continue;
    topUp(c);
    const bill = sum(c.players.map(id => P(id).wage));
    c.wb = Math.floor(bill * 1.08); c.baseWb = c.wb;
  }
  for (let i = 0; i < 40; i++) {
    const age = ri(20, 33), ovr = ri(60, 73);
    const p = mkPlayer(randName(), [rc(POS)], age, ovr, ovr + (age < 26 ? 4 : 0), null);
    identity(p); p.wage = baseWage(ovr); p.ce = S.year; S.fa.push(p.id);
  }
  newSeasonSetup(true);
  drawCups(null);
}
/* Players at clubs outside the five leagues. Those clubs only sell and buy. */
function loadWorld() {
  const by = {};
  WORLD.trim().split("\n").forEach(l => { const i = l.lastIndexOf("|"); (by[l.slice(i + 1)] = by[l.slice(i + 1)] || []).push(l.slice(0, i)); });
  Object.entries(by).forEach(([n, ls], i) => {
    const k = "W" + i, top = Math.max(...ls.map(l => +l.split("|")[3]));
    S.clubs[k] = mkClub(k, { name: n, sh: n, lg: "WLD", tier: 3, rep: clamp(top - 6, 55, 82), budget: 30, stadium: "", cap: 0, manager: "-" });
    loadSquad(k, ls.join("\n"));
  });
}
function autoPot(age, ovr) {
  if (age <= 19) return Math.min(94, ovr + ri(8, 16));
  if (age <= 21) return Math.min(92, ovr + ri(5, 11));
  if (age <= 23) return ovr + ri(2, 7);
  if (age <= 25) return ovr + ri(0, 4);
  return ovr;
}
function setContract(p, c, years) {
  const repf = .7 + .4 * c.rep / 100;
  p.wage = Math.max(1, Math.round(baseWage(p.ovr) * ru(.8, 1.15) * repf));
  if (years == null) years = p.age < 31 ? rc([1, 2, 2, 3, 3, 4, 4, 5]) : rc([1, 1, 2, 2, 3]);
  p.ce = S.year + years;
}
function loadSquad(k, txt) {
  const c = C(k);
  for (const line of txt.trim().split("\n")) {
    if (!line) continue;
    const f = line.split("|"), age = +f[2], ovr = +f[3], ps = f[1].split("/"), a = f[5].split(",").map(Number);
    a.push(ps[0] === "GK" ? ovr : 10);
    const p = mkPlayer(f[0], ps, age, ovr, +f[4], k, a);
    p.ft = f[6]; p.wf = +f[7]; p.sm = +f[8]; p.ht = +f[9]; p.nat = f[10]; p.real = 1;
    setContract(p, c);
    c.players.push(p.id);
  }
}
const randName = () => `${rc(FIRST)} ${rc(LAST)}`;
/* Real players' appearance and height, by name and nation: "skin hair colour beard build", one base-36 digit each. */
let REAL = null, NATP = null;
function realData() {
  if (REAL) return; REAL = {}; NATP = {};
  const add = l => { const f = l.split("|"); if (f.length < 12) return; (REAL[f[0] + "|" + f[10]] = REAL[f[0] + "|" + f[10]] || []).push([f[11].trim(), +f[9], f[1].split("/")[0]]);
    const w = f[0].split(" "); if (w.length < 2 || !f[10]) return; const n = NATP[f[10]] = NATP[f[10]] || { f: [], l: [] }; n.f.push([w[0], f[11]]); n.l.push([w.slice(1).join(" "), f[11]]); };
  Object.values(SQUADS).forEach(t => t.trim().split("\n").forEach(add)); WORLD.trim().split("\n").forEach(add);
}
function realOf(p) { realData(); const a = REAL[p.name + "|" + p.nat]; return a ? a.find(x => x[2] === pos0(p)) || a[0] : null; }
const HOME = { ENG: "England", ESP: "Spain", ITA: "Italy", GER: "Germany", FRA: "France" };
/* Gives a made-up player a nation, a name that fits it and a look that fits the name. */
function identity(p, lg, nat) {
  realData(); const all = Object.keys(NATP).filter(n => NATP[n].l.length > 24);
  if (nat && !(NATP[nat] && NATP[nat].l.length > 8)) nat = null;
  let n = nat ? nat : lg && HOME[lg] && rnd() < .8 ? HOME[lg] : rc(all); const N = NATP[n]; if (!N) return p;
  const l = rc(N.l), like = N.f.filter(x => Math.abs(parseInt(x[1][0], 36) - parseInt(l[1][0], 36)) <= 1), f = rc(like.length ? like : N.f); p.name = `${f[0]} ${l[0]}`; p.nat = n; if (REAL[p.name + "|" + n]) return identity(p, lg, nat);
  const dark = parseInt(l[1][0], 36) > 3; p.lk = l[1][0] + (dark ? rc(["1", "1", "4", "9", "5"]) : rc(["2", "3", "3", "a", "4", "2"])) + l[1][2] + (p.age > 20 ? rc(["0", "1"]) : "0") + rc(["1", "1", "2"]);
  return p;
}
function genYouth(c, pos, q) {
  q = q || 0;
  pos = pos || rc(["GK", "CB", "CB", "LB", "RB", "DM", "CM", "CM", "AM", "LW", "RW", "ST", "ST"]);
  const ovr = ri(48, 60) + Math.floor(q / 3);
  const pot = clamp(Math.round(gauss(66 + q + c.rep * .08, 7)), ovr + 4, 94);
  const p = mkPlayer(randName(), [pos], ri(16, 18), ovr, pot, c.key);
  identity(p, c.lg); p.wage = ri(1, 4); p.ce = S.year + 3; p.academy = true;
  c.players.push(p.id);
  return p;
}
function topUp(c) {
  const need = { GK: 3, DEF: 7, MID: 6, ATT: 4 };
  for (; ;) {
    const g = { GK: 0, DEF: 0, MID: 0, ATT: 0 };
    const men = c.players.map(P).filter(p => !p.u21); men.forEach(p => g[GROUP[pos0(p)]]++);
    const sh = Object.keys(need).filter(x => g[x] < need[x]);
    if (!sh.length && men.length >= 22) break;
    const grp = sh.length ? sh[0] : rc(Object.keys(need));
    const pos = { GK: "GK", DEF: rc(["CB", "LB", "RB"]), MID: rc(["DM", "CM", "AM"]), ATT: rc(["ST", "LW", "RW"]) }[grp];
    const p = genYouth(c, pos, 4); p.ovr = Math.max(p.ovr, 56); p.pot = Math.max(p.pot, p.ovr);
  }
}

// ---------------------------------------------------------------- queries
const plClubs = () => Object.keys(S.clubs).filter(k => C(k).tier === 1);
const lgClubs = l => Object.keys(S.clubs).filter(k => C(k).tier === 1 && C(k).lg === l);
const myLg = () => S.mgr.club ? C(S.mgr.club).lg : (S.lastLg || "ENG");
const rowOf = k => { const l = S.lg[C(k).lg]; return l ? l.table[k] : null; };
const myClub = () => S.mgr.club ? C(S.mgr.club) : null;
const squad = k => C(k).players.map(P);
function strength(k) {
  const top = squad(k).filter(avail).map(p => p.ovr).sort((a, b) => b - a).slice(0, 16);
  return top.length ? sum(top) / top.length : 0;
}
function windowOpen() { return S.phase === "preseason" || (S.phase === "season" && (S.md <= 3 || (S.md >= 20 && S.md <= 22))); }
function windowName() {
  if (S.phase === "preseason" || S.md <= 3) return "Summer window open until Matchday 3";
  if (S.md >= 20 && S.md <= 22) return "January window open until Matchday 22";
  return S.md < 20 ? "Window closed - January opens on Matchday 20" : "Window closed - reopens in pre-season";
}
function wageBill(k) {
  let b = sum(C(k).players.map(id => { const p = P(id); return p.loan ? Math.round(p.wage * p.loan.w) : p.wage; }));
  for (const id of S.loans || []) { const p = P(id); if (p && p.loan && p.loan.from === k) b += Math.round(p.wage * (1 - p.loan.w)); }
  if (k === S.mgr.club) b += sum(Object.values(S.staff).map(s => s.wage));
  return b;
}
const staffR = role => S.staff[role] ? S.staff[role].rating : 8;
const aiSkill = c => clamp(8 + c.rep / 12, 8, 17);
function targetText(pos, l) {
  const n = LEAGUES[l || myLg()], sz = lgClubs(l || myLg()).length;
  if (pos <= 1) return `Win the ${n.name}`;
  if (pos <= 4) return "Finish in the top 4";
  if (pos <= n.ucl) return `Reach the Champions League (top ${n.ucl})`;
  if (pos <= n.euro) return `Qualify for Europe (top ${n.euro})`;
  if (pos <= sz / 2) return "Finish in the top half";
  if (pos <= sz * .7) return "Comfortable mid-table finish";
  return "Avoid relegation";
}
function sortedTable(l) {
  return Object.entries(S.lg[l || myLg()].table).sort((a, b) => b[1].pts - a[1].pts || (b[1].gf - b[1].ga) - (a[1].gf - a[1].ga) || b[1].gf - a[1].gf || C(a[0]).name.localeCompare(C(b[0]).name));
}
function positionOf(k) { const i = sortedTable(C(k).lg).findIndex(r => r[0] === k); return i < 0 ? null : i + 1; }
function fixtureFor(k, md) {
  md = md || S.md; const l = S.lg[C(k).lg];
  if (md > MDS || !l || !l.fixtures[md - 1]) return null;
  return l.fixtures[md - 1].find(f => f[0] === k || f[1] === k) || null;
}
function when() { return S.phase === "preseason" ? `Pre-season ${seasonLabel(S.year)}` : `MD${Math.min(S.md, MDS)} ${seasonLabel(S.year)}`; }
function msg(title, body, kind) { S.inbox.unshift({ title, body, kind: kind || "info", read: false, when: when() }); S.inbox = S.inbox.slice(0, 80); }
function news(t, l) { S.news.unshift({ w: when(), t, l: l || "" }); S.news = S.news.slice(0, 160); }
const unread = () => S.inbox.filter(m => !m.read).length;

// ---------------------------------------------------------------- fixtures & season setup
function makeFixtures(teams) {
  teams = shuffle(teams.slice());
  const n = teams.length; let arr = teams.slice(); const pr = [];
  for (let r = 0; r < n - 1; r++) {
    const ps = []; for (let i = 0; i < n / 2; i++) ps.push([arr[i], arr[n - 1 - i]]);
    pr.push(ps); arr = [arr[0], arr[n - 1], ...arr.slice(1, n - 1)];
  }
  const homes = {}, last = {}, streak = {};
  teams.forEach(t => { homes[t] = 0; last[t] = null; streak[t] = 0; });
  const want = t => { let s = -homes[t] * 2; if (last[t] === "A") s += 3 + streak[t]; else if (last[t] === "H") s -= 3 + streak[t]; return s + rnd() * .1; };
  const rounds = pr.map(ps => ps.map(([a, b]) => {
    const [h, aw] = want(a) >= want(b) ? [a, b] : [b, a];
    for (const [t, v] of [[h, "H"], [aw, "A"]]) { streak[t] = last[t] === v ? streak[t] + 1 : 1; last[t] = v; }
    homes[h]++; return [h, aw];
  }));
  return rounds.concat(rounds.map(r => r.map(([a, b]) => [b, a])));
}
function newSeasonSetup(first) {
  for (const l of Object.keys(LEAGUES)) {
    const ks = lgClubs(l); let fx = makeFixtures(ks);
    if (fx.length < MDS) { const out = []; let i = 0; for (let md = 1; md <= MDS; md++) out.push(BREAK.includes(md) ? [] : fx[i++]); fx = out; }
    const table = {}; ks.forEach(k => table[k] = { p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: [] });
    S.lg[l] = { fixtures: fx, table, results: {} };
    const q = {}; ks.forEach(k => q[k] = strength(k) + C(k).rep * .05);
    ks.slice().sort((a, b) => q[b] - q[a]).forEach((k, i) => { const c = C(k); c.target = Math.min(ks.length - LEAGUES[l].down, i + 1 + (i < 6 ? 1 : 2)); c.expRank = i + 1; if (first && !c.mgr) c.mgr = rc(MGRPOOL); });
  }
  Object.values(S.clubs).forEach(c => c.conf = first ? 60 : clamp(c.conf, 50, 80));
  S.mgr.swdl = [0, 0, 0];
  if (S.mgr.club) S.mgr.conf = clamp(S.mgr.conf + 10, 45, 80);
  refreshStaffC();
}

// ---------------------------------------------------------------- cups: Champions League, Europa League and five national cups
/* k: "lg" league phase, "l1"/"l2" first and second leg, "one" a single match. Level ties are settled on penalties.
   md is the league matchday after which the round is played. */
const EUR_STEPS = [...[4, 6, 8, 10, 13, 15, 20, 22].map((md, i) => ({ md, k: "lg", n: `League phase, match ${i + 1}` })),
  { md: 24, k: "l1", n: "Play-off", i: 0 }, { md: 25, k: "l2", n: "Play-off", i: 0 }, { md: 28, k: "l1", n: "Round of 16", i: 1 }, { md: 29, k: "l2", n: "Round of 16", i: 1 },
  { md: 31, k: "l1", n: "Quarter-final", i: 2 }, { md: 32, k: "l2", n: "Quarter-final", i: 2 }, { md: 34, k: "l1", n: "Semi-final", i: 3 }, { md: 35, k: "l2", n: "Semi-final", i: 3 }, { md: 37, k: "one", n: "Final", i: 4, nt: 1 }];
const domSteps = names => [18, 21, 26, 30, 33, 36].map((md, i) => ({ md, k: "one", n: names[i], i, nt: i === 5 ? 1 : 0 }));
const DOM_N = ["Round of 64", "Round of 32", "Round of 16", "Quarter-final", "Semi-final", "Final"];
const COMPS = {
  UCL: { n: "Champions League", sh: "Champions Lg", eu: 1, steps: EUR_STEPS, entry: 12, win: 1.8, draw: .6, prize: [4, 9, 11, 15, 20], rep: 4 },
  UEL: { n: "Europa League", sh: "Europa Lg", eu: 1, steps: EUR_STEPS, entry: 4, win: .6, draw: .2, prize: [1.5, 3, 4, 6, 9], rep: 2.5 },
  ENG: { n: "FA Cup", steps: domSteps(["Third round", "Fourth round", "Fifth round", "Quarter-final", "Semi-final", "Final"]) },
  ESP: { n: "Copa del Rey", steps: domSteps(DOM_N) }, ITA: { n: "Coppa Italia", steps: domSteps(DOM_N) }, GER: { n: "DFB-Pokal", steps: domSteps(DOM_N) }, FRA: { n: "Coupe de France", steps: domSteps(DOM_N) },
};
for (const l of Object.keys(LEAGUES)) Object.assign(COMPS[l], { dom: 1, prize: [.3, .5, .9, 1.6, 2.5, 5], rep: 2 });
/* Lower-league clubs for the national cups, strongest first. They only exist while a cup needs them. */
const LOWER = {
  ENG: "Leicester City|West Bromwich Albion|Norwich City|Watford|Birmingham City|Bristol City|Millwall|Derby County|Stoke City|Swansea City|Blackburn Rovers|Preston North End|Queens Park Rangers|Wrexham|Portsmouth|Sheffield Wednesday|Charlton Athletic|Oxford United|Bolton Wanderers|Cardiff City|Huddersfield Town|Luton Town|Bradford City|Stockport County|Lincoln City|Reading|Plymouth Argyle|Barnsley|Wigan Athletic|Leyton Orient|Peterborough United|Blackpool|Rotherham United|Wycombe Wanderers|Mansfield Town|Exeter City|Doncaster Rovers|Northampton Town|Port Vale|Notts County|Grimsby Town|AFC Wimbledon",
  ESP: "Real Zaragoza|Real Valladolid|Sporting Gijón|Granada|Eibar|Cádiz|Huesca|Burgos|Albacete|Castellón|Córdoba|FC Andorra|Tenerife|Cultural Leonesa|Mirandés|Ceuta|Cartagena|Racing de Ferrol|Eldense|Ponferradina|Real Murcia|Hércules|Sabadell|Gimnàstic|Ibiza|Lugo|Algeciras|Marbella|Antequera|Numancia|Alcorcón|Real Avilés|Mérida|Barakaldo|Zamora|Unionistas|Pontevedra|Talavera|Cacereño|Guadalajara|Arenas",
  ITA: "Spezia|Bari|Catanzaro|Cesena|Modena|Avellino|Südtirol|Juve Stabia|Carrarese|Reggiana|Mantova|Padova|Pescara|Virtus Entella|Brescia|Salernitana|Cittadella|Cosenza|Vicenza|Catania|Benevento|Ternana|Ascoli|Perugia|Crotone|Foggia|Arezzo|Triestina|Trapani|Livorno|Ravenna|Casertana|Novara|Lecco|Potenza|Pro Vercelli|Renate|Giana Erminio|Pontedera|Siena",
  GER: "VfL Bochum|Holstein Kiel|Darmstadt 98|Fortuna Düsseldorf|1. FC Kaiserslautern|1. FC Nürnberg|Karlsruher SC|1. FC Magdeburg|Arminia Bielefeld|Greuther Fürth|Dynamo Dresden|Preußen Münster|Eintracht Braunschweig|Rot-Weiss Essen|1. FC Saarbrücken|MSV Duisburg|Hansa Rostock|Energie Cottbus|1860 Munich|VfL Osnabrück|FC Ingolstadt|Jahn Regensburg|SSV Ulm|Waldhof Mannheim|SV Sandhausen|Alemannia Aachen|Wehen Wiesbaden|Viktoria Köln|SC Verl|Erzgebirge Aue|TSV Havelse|Schweinfurt 05|Kickers Offenbach|Würzburger Kickers|Hallescher FC|Carl Zeiss Jena|Lokomotive Leipzig|Stuttgarter Kickers|Fortuna Köln|FC Homburg|VfB Lübeck|Wuppertaler SV|Unterhaching",
  FRA: "Guingamp|Clermont Foot|Red Star|Dunkerque|Pau FC|Amiens|Laval|Grenoble|Annecy|Rodez|Bastia|Nancy|Caen|Boulogne|Sochaux|Dijon|Ajaccio|Bordeaux|Valenciennes|Châteauroux|Orléans|Niort|Rouen|Versailles|Concarneau|Quevilly-Rouen|Bourg-en-Bresse|Villefranche|Le Puy|Aubagne|Fleury|Nîmes|Martigues|Cannes|Stade Briochin|Avranches|Créteil|Saint-Malo|Vannes|Épinal|Andrézieux|Chambly|Beauvais",
};
/* European clubs outside the five leagues: name | country | squad level | colours | pattern */
const EUCLUBS = `FC Porto|Portugal|77|#0a4ba0|#ffffff|stripes
Sporting CP|Portugal|78|#00813f|#ffffff|hoop
SL Benfica|Portugal|78|#d8141c|#ffffff|plain
SC Braga|Portugal|74|#c8102e|#ffffff|sleeves
FC Famalicão|Portugal|70|#ffffff|#0a3c8c|plain
SCU Torreense|Portugal|66|#a81e32|#1a2c5b|stripes
Galatasaray|Turkey|78|#fdb912|#a90432|halves
Fenerbahçe|Turkey|78|#1b2f6b|#ffed00|stripes
Beşiktaş|Turkey|74|#ffffff|#111111|stripes
Trabzonspor|Turkey|73|#7b1e3a|#5fb4e5|stripes
Başakşehir|Turkey|70|#f26522|#1c2a57|plain
Ajax|Holland|74|#ffffff|#d2122e|band
PSV|Holland|76|#ed1c24|#ffffff|stripes
Feyenoord|Holland|75|#ed1c24|#ffffff|halves
AZ|Holland|72|#d9001b|#ffffff|plain
FC Twente|Holland|72|#e2001a|#ffffff|plain
N.E.C. Nijmegen|Holland|71|#c8102e|#0b7a3e|plain
Club Brugge|Belgium|75|#0e6bb0|#111111|stripes
R. Union St.-G.|Belgium|73|#ffd400|#0a3c8c|plain
KRC Genk|Belgium|73|#0b4ea2|#ffffff|plain
RSC Anderlecht|Belgium|71|#4b2682|#ffffff|plain
KAA Gent|Belgium|70|#0b4ea2|#ffffff|plain
Royal Antwerp FC|Belgium|70|#d2122e|#ffffff|plain
Sp. Charleroi|Belgium|69|#111111|#ffffff|stripes
KVC Westerlo|Belgium|68|#ffd400|#0b4ea2|plain
Olympiacos FC|Greece|75|#d2122e|#ffffff|stripes
AEK Athens|Greece|73|#ffd200|#111111|plain
PAOK FC|Greece|73|#111111|#ffffff|stripes
Panathinaikos|Greece|73|#0a7a3b|#ffffff|plain
OFI|Greece|66|#111111|#ffffff|plain
Rangers|Scotland|72|#1b458f|#ffffff|plain
Celtic|Scotland|72|#ffffff|#018749|hoop
Hearts|Scotland|68|#7a1235|#ffffff|plain
Slavia Praha|Czech Republic|74|#ffffff|#d2122e|halves
Sparta Praha|Czech Republic|72|#8b1a2b|#ffffff|plain
Viktoria Plzeň|Czech Republic|71|#d2122e|#0b4ea2|stripes
Shakhtar Donetsk|Ukraine|73|#f58220|#111111|stripes
Dynamo Kyiv|Ukraine|71|#ffffff|#0b4ea2|plain
Dinamo Zagreb|Croatia|72|#0b4ea2|#ffffff|plain
Hajduk Split|Croatia|69|#ffffff|#0b4ea2|plain
Ferencvárosi TC|Hungary|71|#0a7a3b|#ffffff|stripes
RB Salzburg|Austria|72|#ffffff|#d2122e|plain
Sturm Graz|Austria|70|#111111|#ffffff|plain
LASK|Austria|69|#111111|#ffffff|stripes
FC Basel 1893|Switzerland|70|#d2122e|#0b4ea2|halves
FK Bodø/Glimt|Norway|74|#ffe500|#111111|plain
Viking FK|Norway|69|#1c2a57|#ffffff|plain
Lillestrøm|Norway|67|#ffe500|#111111|plain
FC Midtjylland|Denmark|72|#111111|#d2122e|plain
AGF|Denmark|69|#ffffff|#0b4ea2|plain
Slovan Bratislava|Slovakia|68|#5fa8dc|#ffffff|plain
Lech Poznań|Poland|70|#0b4ea2|#ffffff|plain
Jagiellonia|Poland|69|#ffd400|#d2122e|stripes
NK Celje|Slovenia|67|#ffd400|#0b4ea2|plain
Omonia|Cyprus|67|#0a7a3b|#ffffff|plain
Hapoel Be'er Sheva|Israel|67|#d2122e|#ffffff|plain
Levski Sofia|Bulgaria|67|#0b4ea2|#ffffff|plain
Ararat-Armenia|Armenia|64|#ffffff|#d2122e|plain
Sabah FK|Azerbaijan|66|#0b6bb0|#ffffff|plain`;
/* The 2026/27 fields. */
const FIELD1 = {
  UCL: "AEK Athens|ARS|AVL|ATM|BAR|FCB|FK Bodø/Glimt|BVB|Club Brugge|COM|Fenerbahçe|Feyenoord|Galatasaray|INT|LASK|RBL|RCL|LIL|LIV|MCI|MUN|NAP|PSG|FC Porto|PSV|BET|RMA|ROM|Sabah FK|Shakhtar Donetsk|Slavia Praha|Slovan Bratislava|Sporting CP|VFB|Viking FK|VIL",
  UEL: "B04|SL Benfica|JUV|MIL|OL|AZ|Olympiacos FC|RSO|OM|Ferencvárosi TC|Viktoria Plzeň|R. Union St.-G.|Dinamo Zagreb|RB Salzburg|Celtic|Sparta Praha|REN|RSC Anderlecht|Sturm Graz|Lech Poznań|CRY|BOU|SUN|NK Celje|Jagiellonia|Omonia|CEL|TSG|Beşiktaş|SCU Torreense|Hapoel Be'er Sheva|N.E.C. Nijmegen|OFI|Lillestrøm|Levski Sofia|Ararat-Armenia",
};
const EU = {}; EUCLUBS.split("\n").forEach(r => { const f = r.split("|"); EU[f[0]] = { co: f[1], lv: +f[2], col: [f[3], f[4], f[3] === "#ffffff" ? f[4] : f[3]], pat: f[5] }; });
const LOWC = {}, LOWCOL = [["#c8102e", "#ffffff"], ["#0b4ea2", "#ffffff"], ["#0a7a3b", "#ffffff"], ["#111111", "#ffffff"], ["#ffd400", "#111111"], ["#f58220", "#111111"], ["#7a1235", "#f3d27a"], ["#ffffff", "#0b4ea2"], ["#5fa8dc", "#ffffff"], ["#4b2682", "#ffffff"], ["#ffffff", "#c8102e"], ["#1c2a57", "#ffd400"]];
/* A lower-league club, made on demand from its key (for example "~ENG12"). */
function lowClub(k) {
  let c = LOWC[k]; if (!c) {
    const l = k.slice(1, 4), i = +k.slice(4), name = LOWER[l] && LOWER[l].split("|")[i]; if (!name) return undefined; const lv = Math.round(70 - i * .42);
    c = LOWC[k] = mkClub(k, { name, sh: name, lg: l, tier: 4, rep: lv, budget: 0, stadium: "", cap: 0, manager: "-" }); let h = 0; for (const x of name) h = (h * 31 + x.charCodeAt(0)) >>> 0; const q = LOWCOL[h % LOWCOL.length]; c.look = { col: [q[0], q[1], h % 3 ? q[0] : q[1]], pat: ["plain", "plain", "stripes", "hoop", "sleeves"][h % 5] };
  }
  c.players = S && S.lowp && S.lowp[k] || []; return c;
}
const isLow = k => k[0] === "~";
/* Shirt colours and crest pattern of any club. */
function clubLook(k) { if (CLUBS[k]) return CLUBS[k]; const c = C(k); return c ? c.look || EU[c.name] || null : null; }
/* Three letters for crests and the scoreboard. */
const clubCode = k => CLUBS[k] ? k : C(k).name.replace(/^(FC|AS|AC|SC|CF|CR|SE|Al|SL|FK|NK|SCU|VfL|VfB|SV|SSV|TSV|MSV|1\.|Real|R\.|KRC|KAA|KVC|RSC|Sp\.) /, "").replace(/^FC /, "").slice(0, 3).toUpperCase();
const countryOf = k => { const c = C(k); return LEAGUES[c.lg] ? LEAGUES[c.lg].country : (EU[c.name] || {}).co || ""; };
let NKEY = null, NKN = null;
function keyOf(name) { if (S.clubs[name]) return name; if (NKN !== S.clubs) { NKN = S.clubs; NKEY = {}; for (const [k, c] of Object.entries(S.clubs)) if (c.tier === 3) NKEY[c.name] = k; } return NKEY[name]; }
/* Clubs that qualify for Europe but have no players in the transfer data. */
function addEuroClubs() {
  NKN = null; let i = 0; for (const [n, e] of Object.entries(EU)) if (!keyOf(n)) { const k = "E" + i++; S.clubs[k] = mkClub(k, { name: n, sh: n, lg: "WLD", tier: 3, rep: clamp(e.lv, 55, 82), budget: 20, stadium: "", cap: 0, manager: "-" }); } NKN = null;
}
const SHAPE20 = ["GK", "CB", "CB", "LB", "RB", "DM", "CM", "CM", "LW", "RW", "ST", "GK", "CB", "AM", "ST", "CM", "LB", "RB", "RW", "LW"];
/* Completes a foreign club's squad around the real players we know. */
function fillSquad(ps, lv, co, add) {
  const have = ps.map(p => pos0(p)); let n = ps.length;
  SHAPE20.forEach((pos, i) => { const at = have.indexOf(pos); if (at >= 0) { have.splice(at, 1); return; } if (n >= 24) return; n++; const age = ri(19, 32), ovr = clamp(Math.round(gauss(lv - (i < 11 ? 0 : 4), 1.8)), 45, 84); add(pos, age, ovr, co); });
}
function fillEuro(k) {
  const c = C(k), e = EU[c.name]; if (!e || c.tier !== 3) return;
  fillSquad(squad(k), e.lv, e.co, (pos, age, ovr, co) => { const p = mkPlayer("x", [pos], age, ovr, autoPot(age, ovr), k); identity(p, null, rnd() < .62 ? co : null); setContract(p, c); c.players.push(p.id); });
}
/* A lower-league squad exists only for the days around your tie against them. */
function lowSquad(k) {
  S.lowp = S.lowp || {}; if (S.lowp[k]) return; const c = C(k), ids = S.lowp[k] = [];
  fillSquad([], c.rep, HOME[c.lg], (pos, age, ovr, co) => { const p = mkPlayer("x", [pos], age, ovr, ovr, null); identity(p, null, rnd() < .75 ? co : null); p.trial = 1; p.wage = 1; ids.push(p.id); }); C(k);
}
function clearLow() { if (!S.lowp) return; for (const ids of Object.values(S.lowp)) ids.forEach(id => delete S.players[id]); S.lowp = {}; }

// ---- draws
const cupName = id => COMPS[id].n;
const stepsOf = c => c.st || COMPS[c.id].steps;
const stepOf = c => stepsOf(c)[c.r];
const myCups = () => S.mgr.club ? Object.values(S.cups).filter(c => c.teams.includes(S.mgr.club)) : [];
function mkCup(id, teams) { return { id, teams: teams.slice(), alive: teams.slice(), r: 0, ties: [], log: [], champion: null }; }
/* Eight rounds for 36 clubs: nobody meets a club from his own country or the same club twice, four at home and four away. */
function leaguePhase(teams) {
  const co = {}; teams.forEach(k => co[k] = countryOf(k));
  for (let tries = 0; tries < 400; tries++) {
    const met = {}; teams.forEach(k => met[k] = new Set([k])); const rounds = [], strict = tries < 300;
    for (let r = 0; r < 8; r++) {
      let ok = null; for (let q = 0; q < 40 && !ok; q++) {
        const left = new Set(shuffle(teams.slice())), out = []; const can = (a, b) => !met[a].has(b) && !(strict && co[a] && co[a] === co[b]);
        while (left.size) { let a = null, best = null; for (const k of left) { const o = [...left].filter(x => x !== k && can(k, x)); if (!best || o.length < best.length) { a = k; best = o; } if (!o.length) break; } if (!best.length) break; const b = rc(best); out.push([a, b]); left.delete(a); left.delete(b); }
        if (!left.size) ok = out;
      }
      if (!ok) break; ok.forEach(([a, b]) => { met[a].add(b); met[b].add(a); }); rounds.push(ok);
    }
    if (rounds.length < 8) continue;
    // walking every closed loop of fixtures once gives each club as many home games as away games
    const adj = {}; teams.forEach(k => adj[k] = []); rounds.forEach((rd, r) => rd.forEach((e, i) => { const o = { r, i, e, used: false }; adj[e[0]].push(o); adj[e[1]].push(o); }));
    const fx = rounds.map(rd => rd.map(() => null));
    for (const s of teams) for (; ;) { let at = s, n = 0; for (; ;) { const o = adj[at].find(x => !x.used); if (!o) break; o.used = true; const to = o.e[0] === at ? o.e[1] : o.e[0]; fx[o.r][o.i] = { h: at, a: to }; at = to; n++; } if (!n) break; }
    return fx;
  }
  throw new Error("draw");
}
function mkEuro(id, teams) {
  const c = mkCup(id, teams); teams.forEach(fillEuro); c.fx = leaguePhase(teams); c.table = {}; teams.forEach(k => c.table[k] = [0, 0, 0, 0, 0, 0]); c.ties = c.fx[0]; return c;
}
const euroTable = c => Object.entries(c.table).map(([k, [w, d, l, gf, ga]]) => [k, { w, d, l, gf, ga, p: w + d + l, pts: w * 3 + d }]).sort((a, b) => b[1].pts - a[1].pts || (b[1].gf - b[1].ga) - (a[1].gf - a[1].ga) || b[1].gf - a[1].gf || (C(a[0]).name < C(b[0]).name ? -1 : 1));
function mkDom(l) {
  const real = Object.keys(S.clubs).filter(k => C(k).lg === l && C(k).tier < 3), names = new Set(real.map(k => C(k).name)), low = [];
  LOWER[l].split("|").forEach((n, i) => { if (real.length + low.length < 64 && !names.has(n)) low.push(`~${l}${i}`); }); const c = mkCup(l, real.concat(low)); drawTies(c); return c;
}
/* Pairs the clubs still in it for the step that comes next. */
function drawTies(c) {
  const st = stepOf(c); let t = shuffle(c.alive.slice()); const ties = [];
  if (COMPS[c.id].dom && !c.st) { for (let i = 0; i + 1 < t.length; i += 2) { let [h, a] = [t[i], t[i + 1]]; if (c.id !== "ENG" && !st.nt && C(h).tier < C(a).tier) [h, a] = [a, h]; ties.push({ h, a }); } }
  else if (c.table && st.i <= 1) { // seeded by the league phase: the higher club has the second leg at home
    const T = euroTable(c).map(x => x[0]); if (st.i === 0) for (let i = 0; i < 8; i++) ties.push({ h: T[23 - i], a: T[8 + i] }); else for (const i of [0, 7, 3, 4, 1, 6, 2, 5]) ties.push({ h: c.po[7 - i], a: T[i] });
  } else { if (c.table) t = c.alive.slice(); for (let i = 0; i + 1 < t.length; i += 2) ties.push(rnd() < .5 ? { h: t[i], a: t[i + 1] } : { h: t[i + 1], a: t[i] }); }
  c.ties = ties;
}
/* Everything for a new season. q: { ENG: [clubs in order of finish], ... }, w: last season's cup winners. */
function drawCups(q, w) {
  addEuroClubs(); w = w || {}; S.cups = {}; S.cupDue = false; clearLow();
  const get = s => s.split("|").map(keyOf); let ucl, uel;
  if (!q) { ucl = get(FIELD1.UCL); uel = get(FIELD1.UEL); }
  else {
    ucl = []; uel = []; for (const l of Object.keys(LEAGUES)) ucl.push(...q[l].slice(0, LEAGUES[l].ucl));
    for (const k of [w.UCL, w.UEL]) if (k && S.clubs[k] && !ucl.includes(k)) ucl.push(k);
    for (const l of Object.keys(LEAGUES)) { const free = q[l].slice(LEAGUES[l].ucl).filter(k => !ucl.includes(k)), n = LEAGUES[l].euro - LEAGUES[l].ucl, cw = w[l] && S.clubs[w[l]] && !ucl.includes(w[l]) && C(w[l]).lg === l ? w[l] : null, t = free.slice(0, n); if (cw && !t.includes(cw)) t[n - 1] = cw; uel.push(...t); }
    const out = Object.keys(EU).map(keyOf).filter(k => k && !ucl.includes(k)).map(k => [k, EU[C(k).name].lv + gauss(0, 1.6)]).sort((a, b) => b[1] - a[1]).map(x => x[0]), cnt = {};
    for (const k of out) { const co = countryOf(k); if (ucl.length < 36 && (cnt[co] || 0) < 2) { cnt[co] = (cnt[co] || 0) + 1; ucl.push(k); } }
    const c2 = {}; for (const lim of [3, 9]) for (const k of out) { const co = countryOf(k); if (uel.length < 36 && !ucl.includes(k) && !uel.includes(k) && (c2[co] || 0) < lim) { c2[co] = (c2[co] || 0) + 1; uel.push(k); } }
  }
  S.cups.UCL = mkEuro("UCL", ucl); S.cups.UEL = mkEuro("UEL", uel); for (const l of Object.keys(LEAGUES)) S.cups[l] = mkDom(l);
  cupWelcome();
}
function cupWelcome() {
  const mine = myCups(); for (const c of mine) if (COMPS[c.id].entry) myClub().balance += COMPS[c.id].entry;
  if (mine.length) { const e = mine.find(c => COMPS[c.id].eu); msg(e ? `In the ${cupName(e.id)}` : "Cup draw", `${e ? `You play eight league-phase matches in the ${cupName(e.id)}, the first after matchday ${EUR_STEPS[0].md}. The top 8 go straight to the last 16, places 9 to 24 into the play-offs. Entry money: ${money(COMPS[e.id].entry)}.\n` : ""}The ${cupName(myClub().lg)} starts after matchday 18.`, "cup"); }
}

// ---- playing a round
/* Does this tie need penalties at this score? Second legs count both matches. */
const needPens = (t, hg, ag) => !t ? false : t.k === "one" ? hg === ag : t.k === "l2" ? hg + t.f[0] === ag + t.f[1] : false;
const tieComp = () => S.cupDue ? S.cups[S.cupDue] : null;
const myTie = () => { const c = tieComp(), k = S.mgr.club; if (!c || !k || c.champion) return null; const t = c.ties.find(t => (t.h === k || t.a === k) && t.hg == null); if (t) { t.k = stepOf(c).k; if (stepOf(c).nt) t.nt = 1; } return t || null; };
function simPens() { let a = 0, b = 0, i = 0; for (; ;) { a += rnd() < .75; b += rnd() < .75; i++; if (i >= 5 && a !== b) return [a, b]; if (i < 5 && Math.abs(a - b) > 5 - i) return [a, b]; } }
/* Plays the whole round of the cup you are due in. */
function playCupRound(userMatch) { const c = tieComp(); S.cupDue = false; return c ? playStep(c, userMatch) : []; }
function playStep(c, userMatch) {
  const M = COMPS[c.id], st = stepOf(c), mc = S.mgr.club, played = [], through = [], next = [], last = st.k === "one" && c.alive.length === 2;
  for (const t of c.ties) {
    t.k = st.k; if (st.nt) t.nt = 1; const mine = mc === t.h || mc === t.a; let m = null;
    if (userMatch && userMatch.sides[0].key === t.h && userMatch.sides[1].key === t.a) m = userMatch;
    else if (!isLow(t.h) && !isLow(t.a) || mine) { for (const k of [t.h, t.a]) if (isLow(k)) lowSquad(k); m = newMatch(t.h, t.a); if (st.nt) m.neutral = 1; playUntil(m, 90); finishMatch(m); }
    if (m) {
      applyMatch(m, c.id); t.hg = m.sides[0].goals; t.ag = m.sides[1].goals; played.push(m);
      Object.keys(m.sides[0].played).concat(Object.keys(m.sides[1].played)).forEach(id => { const p = P(+id); if (p) p.fitness = clamp(p.fitness + 9, 0, 100); });
      if (mine) { mgrAfterMatch(m, mc === t.h ? 0 : 1); m.events.forEach(e => { if ((e[1] === "injury" || e[1] === "red") && m.sides[e[2]].key === mc) msg("Medical & discipline", e[3], "medical"); }); }
    } else { const s = k => isLow(k) ? C(k).rep - 1 : strength(k), d = s(t.h) - s(t.a); t.hg = pois(clamp(1.45 * Math.exp(.07 * d), .15, 6)); t.ag = pois(clamp(1.1 * Math.exp(-.07 * d), .15, 6)); }
    if (needPens(t, t.hg, t.ag)) t.pen = m && m.pens || simPens();
    const H = mine && mc === t.h, my = H ? t.hg : t.ag, op = H ? t.ag : t.hg, g = S.mgr;
    if (st.k === "lg") {
      for (const [k, x, y] of [[t.h, t.hg, t.ag], [t.a, t.ag, t.hg]]) { const r = c.table[k]; r[x > y ? 0 : x === y ? 1 : 2]++; r[3] += x; r[4] += y; const pz = x > y ? M.win : x === y ? M.draw : 0; C(k).balance += k === mc ? pz : pz * .4; }
      if (mine) { g.conf = clamp(g.conf + (my > op ? 2 : my < op ? -.5 : .5), 0, 100); if (my > op) g.rep = clamp(g.rep + .2, 1, 99); }
      continue;
    }
    if (st.k === "l1") { next.push({ h: t.a, a: t.h, f: [t.ag, t.hg] }); continue; }
    const f = t.f || [0, 0], x = t.hg + f[0], y = t.ag + f[1], w = x > y || (x === y && t.pen[0] > t.pen[1]) ? t.h : t.a; t.w = w; through.push(w);
    const pz = M.prize[st.i] || 1; if (S.clubs[w]) C(w).balance += w === mc ? pz : pz * .4;
    if (mine) {
      if (w === mc) { g.conf = clamp(g.conf + (M.dom ? 3 : 4), 0, 100); g.rep = clamp(g.rep + (M.dom ? .15 + st.i * .15 : .3 + st.i * .25), 1, 99); if (!last) msg(`${M.n}: through!`, `You are past the ${st.n.toLowerCase()}. Prize money: ${money(pz)}.`, "cup"); }
      else { const o = w; if (isLow(o) || C(o).tier === 2) g.conf = clamp(g.conf - 4, 0, 100); msg(`${M.n}: out`, last ? `You lost the final to ${C(o).name}.` : `${C(o).name} knock you out in the ${st.n.toLowerCase()}.`, "cup"); }
    }
  }
  c.log.push({ r: c.r, n: st.n, k: st.k, ties: c.ties }); c.r++;
  if (st.k === "lg") {
    const nx = stepOf(c); if (nx.k === "lg") { c.ties = c.fx[c.r]; return played; }
    delete c.fx; const T = euroTable(c).map(x => x[0]), at = T.indexOf(mc); c.alive = T.slice(0, 24); c.log.forEach(l => l.ties.forEach(t => { delete t.k; }));
    if (at >= 0) msg(`${M.n}: league phase over`, `You finished ${at + 1}${ordinal(at + 1)} of 36. ${at < 8 ? "That sends you straight to the round of 16." : at < 24 ? "A two-legged play-off stands between you and the last 16." : "That is not enough, your European season ends here."}`, "cup");
    drawTies(c); return played;
  }
  if (st.k === "l1") { c.ties = next; return played; }
  if (last) return crown(c, through[0]), played;
  if (c.table && st.i === 0) { c.po = through; c.alive = euroTable(c).slice(0, 8).map(x => x[0]).concat(through); } else c.alive = through;
  drawTies(c); return played;
}
function crown(c, k) {
  const M = COMPS[c.id], t = `${M.n} ${seasonLabel(S.year)}`, g = S.mgr; c.champion = k; c.alive = [k]; c.ties = []; news(`${C(k).name} win the ${M.n}!`, M.dom ? c.id : "");
  if (S.clubs[k]) { C(k).titles.push(t); C(k).rep = clamp(C(k).rep + (M.dom ? .5 : 1), 40, 99); }
  if (k === g.club) { g.trophies.push(`${t} (${C(k).name})`); g.rep = clamp(g.rep + M.rep, 1, 99); g.conf = clamp(g.conf + 8, 0, 100); const p = givePoints(1); msg(`You win the ${M.n}!`, `${C(k).name} lift the trophy. Prize money: ${money(M.prize[M.prize.length - 1])}.${p ? " One extra manager skill point." : ""}`, "cup"); }
}
/* After each matchday: rounds without you are played at once, yours waits on the home screen. */
function cupDay(md) {
  const mine = c => S.mgr.club && c.ties.some(t => t.h === S.mgr.club || t.a === S.mgr.club);
  for (const c of Object.values(S.cups).filter(c => !c.champion && stepOf(c).md === md).sort((a, b) => !!mine(a) - !!mine(b))) { // yours last
    S.cupDue = c.id; const t = myTie(); if (!t) { S.cupDue = false; playStep(c); continue; }
    const o = t.h === S.mgr.club ? t.a : t.h; if (isLow(o)) lowSquad(o); const st = stepOf(c); if (st.k !== "l2") msg(`${cupName(c.id)}: ${st.n}`, `${st.nt ? "On neutral ground against" : t.h === S.mgr.club ? "At home to" : "Away to"} ${C(o).name}${countryOf(o) !== LEAGUES[myClub().lg].country ? ` (${countryOf(o)})` : ""}. Play it before the league resumes.`, "cup"); return;
  }
}
/* Older saves: the European run that was under way goes on as the Champions League, everything else starts fresh. */
function migrateCups() {
  S.v4 = 1; const old = S.cup, md = S.md; S.cup = null; const rank = {}; for (const l of Object.keys(LEAGUES)) rank[l] = lgClubs(l).sort((a, b) => C(b).rep - C(a).rep);
  if (md <= 4 && !S.cupDue && !(old && old.log && old.log.length)) { drawCups(S.year === START ? null : rank); return; }
  addEuroClubs(); S.cups = {}; const due = S.cupDue; S.cupDue = false;
  if (old && old.ties && !old.champion) {
    const nm = ["Round of 32", "Round of 16", "Quarter-final", "Semi-final", "Final"], st = [7, 14, 24, 30, 35].map((m, i) => ({ md: m, k: "one", n: nm[i], i, nt: i === 4 ? 1 : 0 })), c = mkCup("UCL", old.log.length ? old.log[0].ties.flatMap(t => [t.h, t.a]) : old.alive);
    Object.assign(c, { st, r: old.round, alive: old.alive, ties: old.ties, log: old.log.map((l, r) => ({ r, n: l.name, k: "one", ties: l.ties })) }); S.cups.UCL = c; if (due) S.cupDue = "UCL";
  }
  if (md <= 18) { for (const l of Object.keys(LEAGUES)) S.cups[l] = mkDom(l); if (S.mgr.club) msg("Cup draw", `The ${cupName(myClub().lg)} starts after matchday 18. The full Champions League and Europa League begin next season.`, "cup"); }
  else if (S.mgr.club) msg("New competitions", "From next season you can play in the new Champions League, the Europa League and your national cup.", "cup");
}

// ---------------------------------------------------------------- jobs
function boardOffer(k) {
  const c = C(k);
  return [Math.round(25 * Math.exp(.05 * (c.rep - 60)) * (.8 + S.mgr.rep / 150)), S.mgr.rep < c.rep - 15 ? 2 : 3];
}
function takeJob(k, wage, years) {
  const m = S.mgr;
  if (m.club) { C(m.club).mgr = null; C(m.club).vac = S.md; squad(m.club).forEach(p => p.u21 = false); }
  const c = C(k); c.bench = null;
  c.mgr = null; c.vac = null; c.lineup = null;
  m.club = k; m.wage = wage; m.ce = S.year + years; m.conf = 60;
  if (!m.managed.includes(k)) m.managed.push(k);
  S.staff = {};
  const base = clamp(Math.floor(5 + c.rep / 12), 6, 14);
  STAFF_ROLES.forEach(r => S.staff[r] = mkStaff(randName(), r, clamp(base + ri(-2, 2), 4, 18)));
  S.jobOffers = []; S.offers = []; S.shortlist = [];
  c.players.forEach(id => P(id).promise = null);
  S.lastLg = c.lg; S.loans = S.loans || []; setupU21(k);
  msg(`Welcome to ${c.name}`, `The board welcomes you as manager of ${c.name}.\nObjective: ${targetText(c.target, c.lg)} (${c.target}${ordinal(c.target)} or better).\nTransfer budget ${money(c.balance)}, wage budget £${c.wb}k/wk.\nContract: ${years} years at £${wage}k per week.`, "board");
  if (S.phase === "preseason") cupWelcome();
  news(`${m.name} appointed manager of ${c.name}.`, c.lg);
}
function leaveClub(sacked) {
  const m = S.mgr, c = myClub();
  if (!c) return 0;
  let comp = 0;
  if (sacked) {
    comp = r1(m.wage * 52 * Math.max(.5, m.ce - S.year) / 1000);
    m.earnings += comp; m.rep = clamp(m.rep - 4, 1, 99);
    news(`${c.name} have sacked ${m.name}.`, c.lg);
  } else news(`${m.name} has left ${c.name}.`);
  c.mgr = null; c.vac = S.md; m.club = null; S.staff = {}; squad(c.key).forEach(p => p.u21 = false); S.offers = []; S.lastLg = c.lg;
  if (S.cupDue) playCupRound();
  return comp;
}
const vacancies = () => plClubs().filter(k => C(k).mgr === null && k !== S.mgr.club);
function interviewChance(k) { return S.sandbox ? 1 : clamp((S.mgr.rep + S.mgr.badge * 1.5 - C(k).rep + 20) / 30, .03, .97); }
function fillVacancies(force) {
  for (const k of vacancies()) {
    const c = C(k);
    let waited;
    if (S.phase === "season") waited = S.md - (c.vac != null ? c.vac : S.md);
    else waited = S.jobOffers.includes(k) ? 0 : 99;
    if (force || waited >= 3) {
      c.mgr = rc(MGRPOOL); c.conf = 60; c.vac = null;
      news(`${c.name} appoint ${c.mgr} as their new manager.`, c.lg);
      S.jobOffers = S.jobOffers.filter(o => o !== k);
    }
  }
}
function offerJob(k) {
  if (S.jobOffers.includes(k) || k === S.mgr.club) return;
  S.jobOffers.push(k);
  msg("Job offer!", `${C(k).name} have approached you about their vacant manager's job. Open the Job centre to respond.`, "job");
}

// ---------------------------------------------------------------- lineups & tactics
const SLOT_ORDER = ["GK", "CB", "LB", "RB", "DM", "ST", "LW", "RW", "AM", "CM"];
function benchFrom(rest) {
  rest.sort((a, b) => b.ovr * (.6 + .4 * b.fitness / 100) - a.ovr * (.6 + .4 * a.fitness / 100));
  const bench = [];
  const gk = rest.find(p => pos0(p) === "GK"); if (gk) bench.push(gk.id);
  for (const p of rest) { if (bench.length >= 9) break; if (!bench.includes(p.id) && pos0(p) !== "GK") bench.push(p.id); }
  return bench;
}
/* Who can be picked without asking: the first team, plus U21s only when it runs short. */
function pickPool(k) {
  const all = squad(k).filter(avail), a = all.filter(p => !p.u21); if (a.length === all.length) return a;
  const u = all.filter(p => p.u21).sort((x, y) => y.ovr - x.ovr);
  while (a.length < 18 && u.length) a.push(u.shift());
  if (a.filter(p => pos0(p) === "GK").length < 2) { const g = u.find(p => pos0(p) === "GK"); if (g) a.push(g); }
  return a;
}
function autoLineup(k, f) {
  const c = C(k); f = f || c.tactic.f;
  const slots = slotsOf(f);
  const av = pickPool(k);
  const order = slots.map((s, i) => i).sort((a, b) => SLOT_ORDER.indexOf(slots[a]) - SLOT_ORDER.indexOf(slots[b]));
  const chosen = slots.map(() => null), used = new Set();
  for (const i of order) {
    let best = null, bv = -1;
    for (const p of av) {
      if (used.has(p.id)) continue;
      const v = p.ovr * posFit(p.positions, slots[i]) * (.65 + .35 * p.fitness / 100) + (p.cr && k === S.mgr.club && posFit(p.positions, slots[i]) >= .9 ? 6 : 0) + (p.loan && k !== S.mgr.club ? (p.loan.role === "Regular Starter" ? 5 : 2) : 0);
      if (v > bv) { best = p; bv = v; }
    }
    if (best) { chosen[i] = best.id; used.add(best.id); }
  }
  return [chosen, benchFrom(av.filter(p => !used.has(p.id)))];
}
function userLineup() {
  const c = myClub();
  const [auto] = autoLineup(c.key);
  if (!c.lineup || c.lineup.length !== auto.length) return [auto, userBench(auto)];
  const slots = slotsOf(c.tactic.f);
  const chosen = c.lineup.map((id, i, a) => (id && c.players.includes(id) && avail(P(id)) && a.indexOf(id) === i) ? id : null);
  const used = new Set(chosen.filter(Boolean));
  chosen.forEach((id, i) => {
    if (id) return;
    let best = null, bv = -1;
    for (const p of pickPool(c.key)) {
      if (used.has(p.id)) continue;
      const v = p.ovr * posFit(p.positions, slots[i]);
      if (v > bv) { best = p; bv = v; }
    }
    if (best) { chosen[i] = best.id; used.add(best.id); }
  });
  return [chosen, userBench(chosen)];
}
/* The nine substitutes: your picks first, then the assistant fills any gaps. */
function userBench(xi) {
  const c = myClub(), out = (c.bench || []).filter((id, i, a) => id && c.players.includes(id) && avail(P(id)) && !xi.includes(id) && a.indexOf(id) === i).slice(0, 9);
  const gk = out.some(id => pos0(P(id)) === "GK");
  for (const id of benchFrom(pickPool(c.key).filter(p => !xi.includes(p.id) && !out.includes(p.id) && !(gk && pos0(p) === "GK")))) if (out.length < 9) out.push(id);
  return out;
}
function setBench(i, id) {
  const c = myClub(), [lu] = userLineup(), b = userBench(lu), at = b.indexOf(id);
  if (at >= 0) b[at] = b[i]; b[i] = id; c.bench = b.filter(Boolean);
}
function aiTactic(k, opp) {
  const t = Object.assign({}, C(k).tactic);
  if (t.l == null) t.l = 0;
  const d = strength(k) - strength(opp);
  if (d < -5) t.m = Math.max(-2, t.m - 1);
  else if (d > 5 && t.m < 1) t.m = t.m + 1;
  return t;
}

// ---------------------------------------------------------------- career difficulty
/* name, your goals, their goals, what you pay for players, how fast board confidence falls, what it does, how much of a stronger squad's edge counts, how fresh opponents are at least */
const LEVELS = [
  ["Relaxed", 1.3, .78, .85, .55, "Your team plays well above itself. Players cost 15% less and the board is very patient.", 1, 0],
  ["Easy", 1.14, .89, .93, .8, "A helping hand in simulated matches, friendlier prices, a patient board.", 1, 0],
  ["Normal", 1, 1, 1, 1, "Results follow the squads, tactics and form.", 1, 78],
  ["Hard", .92, 1.1, 1.12, 1.15, "Opponents are fresh and raise their game against you. Players cost 12% more and the board expects more.", .8, 86],
  ["Brutal", .81, 1.22, 1.3, 1.3, "Even the best squad has to fight for every point, and big clubs will punish you. Players cost 30% more and the board loses patience.", .62, 93]];
const simLevel = () => { const x = S.settings && S.settings.sim; return x == null ? 2 : x; };

// ---------------------------------------------------------------- match engine
const GOAL_HOW = ["low into the bottom corner", "with a thunderous strike", "with a cool side-foot finish", "with a towering header",
  "from close range", "with a curling effort into the top corner", "on the rebound", "with a delicate chip", "after a mazy run"];
const MISS = ["{p} fires just wide.", "{p} blazes over the bar.", "{p} sees the effort blocked.", "{p} drags a shot across goal."];
const SAVES = ["Big save! {gk} denies {p}.", "{gk} tips {p}'s strike around the post.", "{p} forces a sharp stop from {gk}.", "{gk} smothers at the feet of {p}."];
const POSTS = ["{p} hits the post!", "{p} rattles the crossbar!"];
const INJ = [["knock", 1], ["tight hamstring", 2], ["ankle sprain", 3], ["calf strain", 3], ["groin strain", 4], ["hamstring tear", 6], ["knee ligament damage", 10], ["broken foot", 8]];
const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);

function makeSide(k, opp) {
  const c = C(k); const mods = { att: 1, opp: 1 };
  let lineup, bench, tactic, skill, asst;
  if (k === S.mgr.club) {
    [lineup, bench] = userLineup(); tactic = Object.assign({}, c.tactic);
    skill = S.mgr.skills.Tactical; asst = staffR("Assistant Manager");
    const lvl = styleLevel(styleOf(tactic));
    mods.att = 1 + .005 * lvl; mods.opp = 1 - .003 * lvl;
    if (tactic.tr === "Attacking") mods.att *= 1.03;
    else if (tactic.tr === "Defending") mods.opp *= .97;
    else if (tactic.tr === "Balanced") { mods.att *= 1.01; mods.opp *= .99; }
  } else { [lineup, bench] = autoLineup(k); tactic = aiTactic(k, opp); skill = aiSkill(c); asst = 10; }
  const slots = slotsOf(tactic.f);
  const played = {}; lineup.forEach(id => { if (id) played[id] = 0; });
  const ratings = {}; Object.keys(played).forEach(id => ratings[id] = 6.5);
  return {
    key: k, slots, on: slots.map((s, i) => [s, lineup[i] || null]), bench: bench.slice(), tactic, skill, asst,
    fam: c.fam[tactic.f] != null ? c.fam[tactic.f] : .5, mods, goals: 0, shots: 0, onT: 0, subs: 0, reds: 0,
    played, starters: Object.keys(played).map(Number), exit: {}, ratings, yel: [], scorers: [], talk: 1,
  };
}
function curFit(side, id, minute) {
  const st = side.played[id] != null ? side.played[id] : minute;
  return P(id).fitness - Math.max(0, minute - st) * (.15 + .05 * side.tactic.p);
}
function sideStrength(side, minute) {
  let att = 0, mid = 0, dfn = 0, wa = 0, wd = 0;
  const c = C(side.key);
  side.slots.forEach(s => { wa += W_ATT[s]; wd += W_DEF[s]; });
  side.on.forEach(([slot, id], i) => {
    if (!id) return;
    const p = P(id), d = dutyOf(c, i, slot);
    const cond = (.72 + .28 * clamp(Math.max(curFit(side, id, minute), side.fresh ? side.fresh - Math.max(0, minute - (side.played[id] || 0)) * .15 : 0), 0, 100) / 100) * (.93 + .14 * p.morale / 100);
    const e = p.ovr * posFit(p.positions, slot) * cond * (1 + clamp(keyFit(p, d) * .002, -.02, .02));
    att += W_ATT[slot] * (1 + d[6][0] * .35) * e; mid += W_MID[slot] * (1 + d[6][1] * .35) * e; dfn += W_DEF[slot] * (1 + d[6][2] * .35) * e;
  });
  return [att / wa, mid / MID_REF, dfn / wd];
}
function newMatch(h, a) {
  const sides = [makeSide(h, a), makeSide(a, h)], mc = S.mgr.club; if (mc && (h === mc || a === mc)) sides[h === mc ? 1 : 0].fresh = LEVELS[simLevel()][7]; // other managers rest their stars for the match against you
  return { minute: 0, sides, events: [], dirty: true, lam: [1.4, 1.1], poss: .5, pacc: [0, 0], done: false };
}
function compute(m) {
  const [h, a] = m.sides;
  const [ah, mh, dh] = sideStrength(h, m.minute), [aa, ma, da] = sideStrength(a, m.minute);
  let lh = 1.16 * Math.exp(.054 * (ah - da)), la = .92 * Math.exp(.054 * (aa - dh));
  if (m.neutral) { lh *= .9; la *= 1.12; }
  const poss = clamp(.5 + (mh - ma) * .012 - .03 * h.tactic.t + .03 * a.tactic.t, .28, .72);
  lh *= .85 + .3 * poss; la *= .85 + .3 * (1 - poss);
  const lams = [lh, la];
  [[h, a], [a, h]].forEach(([s, o], i) => {
    const t = s.tactic, ot = o.tactic;
    let own = 1 + .09 * t.m + .05 * t.p + .04 * t.t, opp = 1 + .07 * t.m - .03 * t.p + .03 * t.t;
    const nAtt = s.slots.filter(x => ["ST", "LW", "RW", "AM"].includes(x)).length;
    const nDef = s.slots.filter(x => ["CB", "LB", "RB"].includes(x)).length;
    own *= 1 + .03 * (nAtt - 3); opp *= 1 - .03 * (nDef - 4);
    const ln = t.l || 0; own *= 1 + .025 * ln; opp *= 1 + (t.p >= 0 ? .01 : .04) * ln;
    if (ln === 1 && ot.t === 1) opp *= 1.05;
    if (t.m <= -1 && t.t === 1 && ot.m >= 1) own *= 1.12;
    if (t.p === 1 && ot.t === -1) own *= 1.06;
    if (t.p === 1 && ot.t === 1) opp *= 1.06;
    if (t.w === 1 && ot.w === -1) own *= 1.04;
    if (t.w === -1 && ot.w === 1) opp *= .97;
    own *= 1 + (s.skill - 10) * .006 + (s.asst - 10) * .003;
    opp *= 1 - (s.skill - 10) * .004;
    own *= .92 + .08 * s.fam; opp *= 1.06 - .06 * s.fam;
    own *= s.mods.att * s.talk; opp *= s.mods.opp;
    const missing = s.on.filter(x => !x[1]).length;
    own *= .82 ** missing; opp *= 1.18 ** missing;
    lams[i] *= own; lams[1 - i] *= opp;
  });
  const lv = LEVELS[simLevel()], ui = h.key === S.mgr.club ? 0 : a.key === S.mgr.club ? 1 : -1;
  if (ui >= 0) { // a big squad still helps on the top levels, but it no longer decides the match alone
    const u = lams[ui], o = lams[1 - ui], c = lv[6]; lams[ui] = (u > 1.25 ? 1.25 * (u / 1.25) ** c : u) * lv[1]; lams[1 - ui] = (o < 1.15 ? 1.15 * (o / 1.15) ** c : o) * lv[2];
  }
  const gd = h.goals - a.goals; if (Math.abs(gd) > 2) lams[gd > 0 ? 0 : 1] *= Math.abs(gd) > 4 ? .4 : .65; // a side three up eases off
  m.lam = [clamp(lams[0], .12, 5.5), clamp(lams[1], .12, 5.5)];
  m.poss = poss; m.dirty = false;
}
function winProbs(m) { compute(m); return poisson(m.lam[0], m.lam[1]); }
function pick(side, weights, exclude, ai) {
  const cl = C(side.key);
  const c = side.on.map(([s, id], i) => [s, id, i]).filter(x => x[1] && x[1] !== exclude).map(([s, id, i]) => {
    const p = P(id), q = ai == null ? p.ovr : (p.ovr + p.a[ai]) / 2, d = dutyOf(cl, i, s);
    return [id, (weights[s] != null ? weights[s] : .5) * (q / 80) ** 4 * (ai === 1 ? 1 + d[5] : 1)];
  });
  if (!c.length) return null;
  let r = rnd() * sum(c.map(x => x[1]));
  for (const [id, w] of c) { r -= w; if (r <= 0) return id; }
  return c[c.length - 1][0];
}
function gkOf(side) { const g = side.on.find(x => x[0] === "GK" && x[1]); if (g) return g[1]; const a = side.on.find(x => x[1]); return a ? a[1] : null; }
function ev(m, kind, si, text) { m.events.push([m.minute, kind, si, text, [m.sides[0].goals, m.sides[1].goals]]); }
function removeP(m, side, id) { side.on.forEach((x, i) => { if (x[1] === id) { side.on[i] = [x[0], null]; side.exit[id] = m.minute; } }); m.dirty = true; }
function substitute(m, si, outId, inId, quiet) {
  const side = m.sides[si];
  if (side.subs >= 5 || !side.bench.includes(inId)) return false;
  const idx = side.on.findIndex(x => outId ? x[1] === outId : x[1] === null);
  if (idx < 0) return false;
  if (outId) side.exit[outId] = m.minute;
  side.on[idx] = [side.on[idx][0], inId];
  side.bench = side.bench.filter(b => b !== inId);
  side.played[inId] = m.minute; if (side.ratings[inId] == null) side.ratings[inId] = 6.4;
  side.subs++; m.dirty = true;
  if (!quiet) {
    const cn = short(C(side.key));
    ev(m, "sub", si, outId ? `Substitution for ${cn}: ${P(inId).name} on, ${P(outId).name} off.` : `${P(inId).name} comes on for ${cn} to replace the injured man.`);
  }
  return true;
}
function bestBench(side, slot) {
  let best = null, bv = -1;
  for (const id of side.bench) { const p = P(id); if (!avail(p)) continue; const v = p.ovr * posFit(p.positions, slot) * (.7 + .3 * p.fitness / 100); if (v > bv) { best = id; bv = v; } }
  return best;
}
function aiSubs(m, si) {
  const side = m.sides[si];
  if (side.subs >= 5) return;
  const diff = side.goals - m.sides[1 - si].goals;
  if (m.minute >= 70 && diff < 0 && side.tactic.m < 2) { side.tactic.m++; m.dirty = true; }
  else if (m.minute >= 80 && diff > 0 && side.tactic.m > -1) { side.tactic.m--; m.dirty = true; }
  const n = m.minute < 75 ? 2 : 1;
  const c = side.on.filter(x => x[1] && x[0] !== "GK").sort((x, y) => (curFit(side, x[1], m.minute) + (side.ratings[x[1]] || 6.5) * 4) - (curFit(side, y[1], m.minute) + (side.ratings[y[1]] || 6.5) * 4));
  let done = 0;
  for (const [slot, id] of c) {
    if (done >= n || side.subs >= 5) break;
    const sb = bestBench(side, slot);
    if (sb && P(sb).ovr >= P(id).ovr - 8) { substitute(m, si, id, sb); done++; }
  }
}
function injury(m, si, autoReplace) {
  const side = m.sides[si];
  const on = side.on.filter(x => x[1]); if (!on.length) return;
  const [slot, id] = rc(on); const p = P(id);
  const [nm, w] = rc(INJ);
  p.injury = Math.max(1, w + ri(-1, 2)); p.injName = nm;
  ev(m, "injury", si, `${p.name} (${short(C(side.key))}) is injured (${nm}) and can't continue.`);
  removeP(m, side, id);
  if (autoReplace && side.subs < 5) { const sb = bestBench(side, slot); if (sb) substitute(m, si, null, sb); }
}
const SHOOT_W = { ST: 5, LW: 3, RW: 3, AM: 3, CM: 1.3, DM: .5, LB: .4, RB: .4, CB: .5, GK: 0 };
const AST_W = { AM: 4, LW: 3.5, RW: 3.5, CM: 2.5, ST: 2, LB: 1.5, RB: 1.5, DM: 1, CB: .5, GK: .1 };
const CARD_W = { CB: 2, DM: 2.5, CM: 1.5, LB: 1.5, RB: 1.5, ST: 1, LW: .8, RW: .8, AM: 1, GK: .2 };
function playUntil(m, end, userSide, autoSubs) {
  if (userSide == null) userSide = -1;
  if (autoSubs == null) autoSubs = true;
  const start = m.events.length;
  while (m.minute < end) {
    m.minute++;
    if (m.dirty || m.minute % 10 === 0) compute(m);
    m.pacc[0] += m.poss; m.pacc[1] += 1 - m.poss;
    for (let i = 0; i < 2; i++) {
      const side = m.sides[i], opp = m.sides[1 - i];
      const R = id => side.ratings[id] != null ? side.ratings[id] : 6.5;
      if (rnd() < m.lam[i] * 8.5 / 92) {
        side.shots++;
        const sh = pick(side, SHOOT_W, null, 1);
        if (sh) {
          const sp = P(sh), roll = rnd();
          if (roll < 1 / 8.5) {
            side.goals++; side.onT++;
            const as = rnd() < .75 ? pick(side, AST_W, sh, 2) : null;
            side.ratings[sh] = R(sh) + 1;
            if (as) side.ratings[as] = R(as) + .6;
            side.scorers.push([m.minute, sh, as]);
            const pk = rnd() < .09, how = pk ? "from the penalty spot" : rc(GOAL_HOW);
            const at = as && !how.includes("penalty") ? ` Assist: ${P(as).name}.` : "";
            ev(m, "goal", i, `GOAL! ${sp.name} scores ${how} for ${short(C(side.key))}!${at}`);
            const gk = gkOf(opp); if (gk) opp.ratings[gk] = (opp.ratings[gk] != null ? opp.ratings[gk] : 6.5) - .25;
            m.dirty = true;
          } else if (roll < .42) {
            side.onT++; side.ratings[sh] = R(sh) + .08;
            const gk = gkOf(opp); if (gk) opp.ratings[gk] = (opp.ratings[gk] != null ? opp.ratings[gk] : 6.5) + .15;
            if (rnd() < .35) ev(m, "chance", i, fmt(rc(SAVES), { gk: gk ? P(gk).name : "the defence", p: sp.name }));
          } else {
            const r2 = rnd();
            if (r2 < .04) ev(m, "chance", i, fmt(rc(POSTS), { p: sp.name }));
            else if (r2 < .15) ev(m, "chance", i, fmt(rc(MISS), { p: sp.name }));
          }
        }
      }
      if (rnd() < .019 + .004 * side.tactic.p) {
        const id = pick(side, CARD_W);
        if (id) {
          const p = P(id);
          if (side.yel.includes(id)) {
            side.ratings[id] = R(id) - 1.5; p.season.red++; p.susp = Math.max(p.susp, 1); side.reds++;
            ev(m, "red", i, `RED CARD! Second yellow for ${p.name} (${short(C(side.key))}).`); removeP(m, side, id);
          } else { side.yel.push(id); side.ratings[id] = R(id) - .3; ev(m, "yellow", i, `Yellow card: ${p.name} (${short(C(side.key))}).`); }
        }
      }
      if (rnd() < .0007) {
        const id = pick(side, { CB: 2, DM: 2, CM: 1, LB: 1, RB: 1, ST: 1, GK: .3 });
        if (id) {
          const p = P(id); side.ratings[id] = R(id) - 2; p.season.red++; p.susp = Math.max(p.susp, 3); side.reds++;
          ev(m, "red", i, `STRAIGHT RED! ${p.name} (${short(C(side.key))}) is sent off!`); removeP(m, side, id);
        }
      }
      if (rnd() < .0016) injury(m, i, i !== userSide || autoSubs);
    }
    for (let i = 0; i < 2; i++) {
      if (i === userSide && !autoSubs) continue;
      if ([60, 70, 80].includes(m.minute)) aiSubs(m, i);
    }
  }
  return m.events.slice(start);
}
function finishMatch(m) {
  m.done = true;
  m.sides.forEach((side, i) => {
    const opp = m.sides[1 - i];
    const res = side.goals > opp.goals ? .4 : side.goals < opp.goals ? -.3 : .05;
    for (const k of Object.keys(side.played)) {
      const id = +k, p = P(id);
      const on = side.on.find(x => x[1] === id); const slot = on ? on[0] : pos0(p);
      let r = (side.ratings[id] != null ? side.ratings[id] : 6.5) + res + (p.ovr - 76) * .02 + gauss(0, .35);
      if (GROUP[slot] === "DEF" || GROUP[slot] === "GK" || slot === "DM") { if (opp.goals === 0) r += .5; r -= .15 * opp.goals; }
      side.ratings[id] = r1(clamp(r, 3.5, 10));
    }
  });
  m.possFinal = Math.round(100 * m.pacc[0] / Math.max(1, m.pacc[0] + m.pacc[1]));
  return m;
}
function expPts(m, i) { const [w, d, l] = winProbs(m); return i === 0 ? 3 * w + d : 3 * l + d; }

// ---------------------------------------------------------------- team talks
const TALK_TABLE = { underdog: [2, 1, -1, 1], even: [0, 2, 1, 1], favourite: [-1, 1, 2, 0], losing: [-1, 1, 1, 2], drawing: [0, 2, 1, 1], winning: [2, 1, 0, -1] };
function talkEffect(choice, ctx) {
  let s = TALK_TABLE[ctx][choice];
  if (rnd() > .45 + S.mgr.skills.Motivation * .025) s -= 1;
  const react = { 2: "The players look fired up and focused.", 1: "The players respond well.", 0: "The message gets a muted response.", "-1": "The players look unconvinced.", "-2": "That talk went down badly in the dressing room." }[clamp(s, -2, 2)];
  if (s > 0) addXp("Motivation", 2 * s);
  return [s, react];
}
const talkMult = (s, skill) => 1 + .015 * s * (.6 + skill / 25);
function talkContext(m, si) {
  const [w, , l] = winProbs(m);
  const mine = si === 0 ? w : l, theirs = si === 0 ? l : w;
  return mine - theirs > .2 ? "favourite" : theirs - mine > .15 ? "underdog" : "even";
}

// ---------------------------------------------------------------- applying results
function applyMatch(m, cup) {
  const [h, a] = m.sides, L = cup ? null : S.lg[C(h.key).lg];
  if (L) (L.results[S.md] = L.results[S.md] || []).push({ h: h.key, a: a.key, hg: h.goals, ag: a.goals });
  if (L) for (const [k, gf, ga] of [[h.key, h.goals, a.goals], [a.key, a.goals, h.goals]]) {
    const r = L.table[k];
    r.p++; r.gf += gf; r.ga += ga;
    if (gf > ga) { r.w++; r.pts += 3; r.form.push("W"); } else if (gf === ga) { r.d++; r.pts++; r.form.push("D"); } else { r.l++; r.form.push("L"); }
    r.form = r.form.slice(-5);
  }
  let best = null;
  m.sides.forEach((side, i) => {
    const opp = m.sides[1 - i]; const won = side.goals > opp.goals, lost = side.goals < opp.goals;
    const mine = side.key === S.mgr.club;
    for (const k of Object.keys(side.played)) {
      const id = +k, p = P(id), st = p.season;
      const mins = Math.max(1, (side.exit[id] != null ? side.exit[id] : m.minute) - side.played[id]);
      st.apps++; if (side.starters.includes(id)) st.starts++;
      const rt = side.ratings[id] != null ? side.ratings[id] : 6.5;
      st.rsum += rt; p.form = p.form.concat([rt]).slice(-5);
      if (side.yel.includes(id)) { st.yel++; p.yc++; if (p.yc >= 5) { p.yc = 0; p.susp = Math.max(p.susp, 1); } }
      if (opp.goals === 0 && (GROUP[pos0(p)] === "GK" || GROUP[pos0(p)] === "DEF") && mins >= 60) st.cs++;
      p.fitness = clamp(p.fitness - mins * (.15 + .05 * side.tactic.p) - 3, 30, 100);
      p.morale = clamp(p.morale + (won ? 3 : lost ? -3 : 0) + (rt - 6.6) * 2, 5, 100);
      if (!best || rt > best[1]) best = [id, rt];
      if (p.cr) earnXp(p, rt, mins, mine && m.ctrl ? m.ctrl[id] : 0, side.scorers.filter(s => s[1] === id).length, side.scorers.filter(s => s[2] === id).length);
      if (mine) { const ps = S.mgr.pstats[id] = S.mgr.pstats[id] || [0, 0, 0, C(side.key).name]; ps[0]++; ps[3] = C(side.key).name; addFormer(id); }
    }
    for (const [, sc, as] of side.scorers) {
      P(sc).season.goals++; if (as) P(as).season.assists++;
      if (mine) {
        (S.mgr.pstats[sc] = S.mgr.pstats[sc] || [0, 0, 0, C(side.key).name])[1]++;
        if (as) (S.mgr.pstats[as] = S.mgr.pstats[as] || [0, 0, 0, C(side.key).name])[2]++;
      }
    }
    const c = C(side.key); const f = side.tactic.f;
    c.fam[f] = Math.min(1, c.fam[f] + (mine && c.tactic.tr === "Tactical" ? .15 : .08));
  });
  if (cup) for (const side of m.sides) { for (const id of Object.keys(side.played)) { const p = P(+id), x = p.cx = p.cx || [0, 0, 0, 0]; x[0]++; x[3] = Math.round((x[3] + (side.ratings[id] || 6.5)) * 10) / 10; } for (const [, sc, as] of side.scorers) { P(sc).cx[1]++; if (as && P(as).cx) P(as).cx[2]++; } }
  if (best) P(best[0]).season.motm++;
  m.motm = best;
}
function boardUpdate(m) {
  m.sides.forEach((side, i) => {
    const opp = m.sides[1 - i];
    const pts = side.goals > opp.goals ? 3 : side.goals === opp.goals ? 1 : 0;
    const d = (pts - (m.exp ? m.exp[i] : 1.3)) * 2.5;
    if (side.key === S.mgr.club) S.mgr.conf = clamp(S.mgr.conf + (d < 0 ? d * LEVELS[simLevel()][4] : d), 0, 100);
    else C(side.key).conf = clamp(C(side.key).conf + d, 0, 100);
  });
}
function mgrAfterMatch(m, si) {
  const g = S.mgr, side = m.sides[si], opp = m.sides[1 - si];
  const res = side.goals > opp.goals ? 0 : side.goals === opp.goals ? 1 : 2;
  g.swdl[res]++; g.twdl[res]++;
  g.stylePts[styleOf(C(side.key).tactic)] += 1 + (res === 0 ? 2 : 0);
  const stronger = strength(opp.key) > strength(side.key) + 1.5;
  addXp("Tactical", [2 + (stronger ? 3 : 0), 1, 0][res]);
  const u21 = Object.keys(side.played).filter(id => P(+id).age <= 21).length;
  if (u21) addXp("Youth Development", u21 * .7);
  const sq = C(side.key).players;
  if (sum(sq.map(id => P(id).morale)) / Math.max(1, sq.length) > 70) addXp("Man-Management", 1.5);
  if (res === 0 && stronger) g.rep = clamp(g.rep + .15, 1, 99);
}
function playMatchday(userMatch) {
  if (S.phase === "preseason") S.phase = "season";
  if (S.cupDue) playCupRound(); clearLow();
  const played = [];
  for (const l of Object.keys(LEAGUES)) for (const [h, a] of S.lg[l].fixtures[S.md - 1] || []) {
    let m;
    if (userMatch && userMatch.sides[0].key === h && userMatch.sides[1].key === a) {
      m = userMatch;
      if (!m.exp) { const m0 = newMatch(h, a); m.exp = [expPts(m0, 0), expPts(m0, 1)]; }
    } else {
      m = newMatch(h, a);
      m.exp = [expPts(m, 0), expPts(m, 1)];
      playUntil(m, 90); playUntil(m, 90 + ri(1, 5)); finishMatch(m);
    }
    applyMatch(m); boardUpdate(m);
    if (S.mgr.club === h || S.mgr.club === a) mgrAfterMatch(m, S.mgr.club === h ? 0 : 1);
    played.push(m);
  }
  afterMatchday(played);
  return played;
}
function afterMatchday(played) {
  const md = S.md, mc = S.mgr.club;
  const coach = staffR("First-Team Coach");
  const on = {}; played.forEach(m => m.sides.forEach(s => on[s.key] = new Set(Object.keys(s.played).map(Number))));
  S.mgr.earnings += S.mgr.club ? S.mgr.wage / 1000 : 0; course();
  for (const c of Object.values(S.clubs)) {
    if (c.tier !== 1) { for (const id of c.players) { const p = P(id); if (p.loan) continue; if (p.fitness < 100) p.fitness = Math.min(100, p.fitness + 16); if (p.injury > 0) p.injury--; if (p.susp > 0) p.susp--; } continue; }
    const playing = on[c.key] || new Set();
    for (const id of c.players) {
      const p = P(id);
      let rec = 14;
      if (c.key === mc) { rec += (coach - 10) * .4; if (c.tactic.tr === "Fitness") rec += 5; }
      p.fitness = clamp(p.fitness + rec, 0, 100);
      if (p.injury > 0 && !playing.has(id)) { p.injury--; if (!p.injury && c.key === mc) msg("Back from injury", `${p.name} has recovered and is available.`, "medical"); }
      if (p.susp > 0 && !playing.has(id)) p.susp--;
      p.morale += (65 - p.morale) * .04;
    }
  }
  if (mc) {
    played.forEach(m => { if (m.sides.some(s => s.key === mc)) m.events.forEach(e => { if ((e[1] === "injury" || e[1] === "red") && m.sides[e[2]].key === mc) msg("Medical & discipline", e[3], "medical"); }); });
    checkPromises(); checkBoard();
  }
  if (md % 4 === 0) develop(false);
  if (windowOpen() && md < MDS) { aiTransfers(.1); if (S.mgr.club) aiBids(); }
  S.offers = S.offers.filter(o => o.exp > md);
  aiSackings(); safetyNet(); fillVacancies(false); unsolicited();
  if (md === 3) msg("Deadline day", "The summer transfer window has closed. Free agents can still be signed.", "transfer");
  if (md === 19) msg("January window", "The January transfer window opens on Matchday 20.", "transfer");
  if (md === 22) msg("Window closed", "The January transfer window has closed.", "transfer");
  if (md === 30 && S.mgr.club) {
    const ex = squad(S.mgr.club).filter(p => !p.loan).concat(loansOut()).filter(p => p.ce <= S.year + 1);
    if (ex.length) msg("Expiring contracts", "These contracts expire this summer:\n" + ex.map(p => `${p.name} (${pos0(p)}, ${p.age})`).join("\n") + "\nRenew them in Contracts or they leave for free.", "contract");
  }
  S.scout = 1 + Math.floor(staffR("Chief Scout") / 5);
  loanDay(md); if (mc && S.mgr.club) { u21Day(); if (md >= 24) youthIntake(); if (windowOpen()) aiLoanBids(); }
  S.md++;
  cupDay(md);
  if (S.md > MDS) S.phase = "ended";
}

// ---------------------------------------------------------------- board & promises
function checkBoard() {
  const m = S.mgr;
  if (!m.club || S.phase !== "season") return;
  if (m.conf < 30 && !S.warned) { S.warned = true; msg("Board concern", "The board is unhappy with recent results. Improve quickly or your job is under threat.", "board"); }
  if (m.conf >= 40) S.warned = false;
  if (S.md >= 10 && m.conf <= 8 && !S.sandbox) {
    const nm = myClub().name; const comp = leaveClub(true);
    msg("Sacked", `The ${nm} board has terminated your contract after poor results.\nCompensation paid: ${money(comp)}.\nUse the Job centre to find your next challenge.`, "board");
    S.sackedFlag = true;
  }
}
function checkPromises() {
  if (S.md % 8 !== 0) return;
  for (const p of squad(S.mgr.club)) {
    if (!p.promise || p.injury) continue;
    const need = ROLE_SHARE[p.promise]; if (need <= 0) continue;
    const share = p.season.starts / Math.max(1, S.md);
    if (share + .1 < need) {
      p.morale = clamp(p.morale - 15, 0, 100);
      msg(`${p.name} is unhappy`, `${p.name} was promised the role of ${p.promise} but has started only ${p.season.starts} of ${S.md} matches. His morale has dropped.`, "squad");
      if (p.morale < 25 && !p.listed) { p.listed = true; msg("Transfer request", `${p.name} has handed in a transfer request.`, "squad"); }
    } else { p.morale = clamp(p.morale + 4, 0, 100); addXp("Man-Management", 2); }
  }
}
function develop(seasonEnd) {
  const mc = S.mgr.club;
  for (const p of Object.values(S.players)) {
    if (p.retired || !p.club || (p.cr && p.cr.growth === "Manual")) continue;
    const c = C(p.club); let gap = p.pot - p.ovr; const age = p.age;
    const af = age <= 20 ? 1.3 : age <= 23 ? 1 : age <= 26 ? .6 : .25;
    const share = S.phase === "season" && c.tier === 1 ? p.season.apps / Math.max(1, S.md - 1) : .5;
    let ls = share; if (p.loan) ls = (p.season.apps - p.loan.a0) / Math.max(1, S.md - p.loan.md0); else if (p.u21 && p.yu) ls = Math.max(share, p.yu[0] / Math.max(1, S.md - 1) * (age <= 18 ? .75 : .45));
    const pf = p.loan && age <= 23 ? (ls > .6 ? 1.2 : ls > .3 ? 1.05 : .75) : p.u21 ? (ls > .35 ? .9 : .75) : ls > .5 ? 1.2 : ls > .2 ? 1 : (age <= 21 ? .85 : .7);
    let cf;
    if (p.club === mc) {
      cf = .85 + staffR("First-Team Coach") * .015;
      if (age <= 21) { cf += S.mgr.skills["Youth Development"] * .015; if (c.tactic.tr === "Youth") cf += .2; }
    } else cf = .9 + c.rep * .002;
    for (let n = seasonEnd ? 3 : 1; n > 0; n--) {
      if (gap > 0 && rnd() < clamp(gap * .04 * af * pf * cf, 0, .9)) { bump(p, 1); gap--; }
      if (age >= 30 && rnd() < .04 + (age - 30) * .03) { bump(p, -1); if (rnd() < .5) p.a[0] = clamp(p.a[0] - 1, 5, 99); }
    }
    p.peak = Math.max(p.peak, p.ovr); p.pot = Math.max(p.pot, p.ovr);
    if (age >= 28) p.pot = Math.max(p.ovr, Math.min(p.pot, p.ovr + 1));
  }
}

// ---------------------------------------------------------------- transfers
function isKey(p) {
  if (!p.club) return false;
  if (C(p.club).tier === 3) return true;
  let better = 0; for (const id of C(p.club).players) if (P(id).ovr > p.ovr && ++better >= 11) return false;
  return true;
}
function askingPrice(p, buyer) {
  if (!p.club) return 0;
  let mult = 1.25;
  if (isKey(p)) mult += .25;
  if (p.listed) mult -= .3;
  if (p.ce - (S.year + 1) <= 0) mult -= .25;
  if (C(p.club).rep > 85) mult += .1;
  if (p.age > 31) mult -= .1;
  if (buyer === S.mgr.club) mult *= (1 - (S.mgr.skills.Negotiation - 10) * .012) * LEVELS[simLevel()][3];
  return r1(Math.max(.2, value(p) * mult));
}
function submitBid(id, fee) {
  const p = P(id), ask = askingPrice(p, S.mgr.club);
  if (p.loan) return ["reject", `${p.name} is on loan from ${C(p.loan.from).name}. Try again when he goes back.`];
  if (C(p.club).tier < 3 && C(p.club).players.length <= 18) return ["reject", `${C(p.club).name} cannot afford to lose any more players.`];
  if (fee >= ask) return ["accept", fee];
  if (fee >= ask * .85) return ["counter", r1(ask)];
  return ["reject", `${C(p.club).name} rejected the bid. Word is they'd want around ${money(r1(ask * ru(.92, 1.12)))}.`];
}
function interest(p, k) {
  const c = C(k);
  let s = c.rep - (p.ovr + 3);
  if (p.pers === "Ambitious") s -= 5;
  if (p.club && C(p.club).rep > c.rep + 5) s -= 4;
  if (!p.club) s += 8;
  if (p.age >= 31) s += 6;
  if (k === S.mgr.club) { s += (S.mgr.rep - 50) * .2; if (isFormer(p.id)) s += 15; }
  if (p.listed || p.morale < 35) s += 6;
  const t = s >= 5 ? "Very keen on the move" : s >= -4 ? "Open to the move" : s >= -12 ? "Hesitant - will need convincing" : "Not interested in joining";
  return [s, t];
}
function expectedRole(p, k) {
  const sq = squad(k).filter(x => GROUP[pos0(x)] === GROUP[pos0(p)] && x.id !== p.id);
  const better = sq.filter(x => x.ovr > p.ovr).length;
  const need = { GK: 1, DEF: 4, MID: 3, ATT: 3 }[GROUP[pos0(p)]];
  if (p.age <= 19 && p.ovr < 72) return "Youth Prospect";
  if (better === 0 && p.ovr >= 80) return "Star Player";
  if (better < need) return "Regular Starter";
  if (better < need + 2) return "Rotation";
  return "Squad Player";
}
function wageDemand(p, k, role, years) {
  const [sc] = interest(p, k);
  let w = baseWage(p.ovr);
  if (p.age >= 29) w *= 1.1;
  w *= { "Star Player": 1.15, "Regular Starter": 1, "Rotation": .9, "Squad Player": .82, "Youth Prospect": .7 }[role];
  w *= 1 - clamp(sc, -20, 20) * .01;
  if (k === S.mgr.club) { if (isFormer(p.id)) w *= .85; w *= 1 - (S.mgr.skills.Negotiation - 10) * .01; }
  if (p.club && p.club !== k) w = Math.max(w, p.wage * 1.05);
  if (years >= 5 && p.age >= 30) w *= 1.1;
  return Math.max(1, Math.round(w));
}
function contractResponse(p, k, wage, years, role, renewal) {
  const exp = expectedRole(p, k);
  const ie = ROLES.indexOf(exp), io = ROLES.indexOf(role);
  let demand = wageDemand(p, k, role, years);
  if (!renewal && interest(p, k)[0] < -12) return ["reject", `${p.name} is not interested in joining ${C(k).name}.`];
  if (renewal && p.morale < 30) return ["reject", `${p.name} is unhappy and refuses to discuss a new deal.`];
  if (role === "Youth Prospect" && p.age > 21) return ["reject", "He is too old to accept a youth prospect role."];
  if (io > ie + 1) {
    demand = Math.round(demand * (1 + .2 * (io - ie - 1)));
    if (io > ie + 2) return ["reject", `${p.name} sees himself as a ${exp} and won't accept being a ${role}.`];
  }
  if (p.age >= 32 && years > 2) demand = Math.round(demand * 1.05);
  if (wage >= demand * .95) return ["accept", wage];
  if (wage >= demand * .8) return ["counter", demand];
  return ["low", demand];
}
function completeTransfer(p, buyer, fee, wage, years, role, quiet) {
  if (p.loan) returnLoan(p, true);
  const seller = p.club; p.u21 = false; p.ll = false; p.trial = 0;
  if (seller) {
    const sc = C(seller); sc.players = sc.players.filter(x => x !== p.id); sc.balance += fee;
    if (sc.lineup && sc.lineup.includes(p.id)) sc.lineup = null;
  } else S.fa = S.fa.filter(x => x !== p.id);
  const b = C(buyer); b.balance -= fee; b.players.push(p.id);
  Object.assign(p, { club: buyer, wage, ce: S.year + years, listed: false, promise: buyer === S.mgr.club ? role : null, joined: S.year, yc: 0 });
  p.morale = clamp(p.morale + 10, 0, 100);
  S.shortlist = S.shortlist.filter(x => x !== p.id);
  if (!quiet) news(`TRANSFER: ${p.name} joins ${b.name} from ${seller ? C(seller).name : "free agency"} for ${fee > 0 ? money(fee) : "a free transfer"}.`, b.lg);
  if (buyer === S.mgr.club || seller === S.mgr.club) addXp("Negotiation", 4);
}
function releaseCost(p) { return r1(p.wage * 52 * Math.max(.5, p.ce - S.year - .5) * .5 / 1000); }
function releasePlayer(p) {
  const cost = releaseCost(p), c = C(p.club);
  c.players = c.players.filter(x => x !== p.id); c.balance -= cost;
  if (c.lineup && c.lineup.includes(p.id)) c.lineup = null;
  Object.assign(p, { club: null, listed: false, promise: null, u21: false, ll: false }); S.fa.push(p.id);
  news(`${p.name} has been released by ${c.name}.`);
  return cost;
}
function aiTransfers(chance) { for (const k of plClubs()) if (k !== S.mgr.club && rnd() < chance) aiBuy(k); }
function aiBuy(k) {
  const mc = S.mgr.club, c = C(k);
  const [lineup] = autoLineup(k); const slots = slotsOf(c.tactic.f);
  let weak = null, wv = 999;
  slots.forEach((s, i) => { const id = lineup[i]; const v = id ? P(id).ovr * posFit(P(id).positions, s) : 0; if (v < wv) { weak = s; wv = v; } });
  if (!weak) return false;
  const cands = [];
  for (const p of Object.values(S.players)) {
    if (p.ovr < wv + 4 || p.retired || p.club === k || p.club === mc || p.age > 32 || p.cr || p.loan || p.trial) continue;
    if (!p.positions.includes(weak) || c.rep < p.ovr - 8) continue;
    if (p.club && C(p.club).tier < 3 && C(p.club).players.length <= 20) continue;
    if (p.club && C(p.club).rep > c.rep + 4 && isKey(p)) continue;
    const price = askingPrice(p); if (price > c.balance * .8) continue;
    cands.push([p, price]);
  }
  if (!cands.length) return false;
  cands.sort((a, b) => b[0].ovr - a[0].ovr);
  const [p, price] = rc(cands.slice(0, 5));
  completeTransfer(p, k, price, wageDemand(p, k, expectedRole(p, k), 4), p.age < 30 ? ri(2, 5) : 2);
  if (c.players.length > 28) {
    const worst = squad(k).filter(p => !p.loan).reduce((a, b) => (b.ovr + (b.age < 21 ? 5 : 0)) < (a.ovr + (a.age < 21 ? 5 : 0)) ? b : a);
    const dest = rc(Object.keys(S.clubs).filter(x => C(x).tier === 2));
    completeTransfer(worst, dest, r1(value(worst) * .6), worst.wage, 2, null, true);
  }
  return true;
}
function aiRebuild() { for (const k of Object.keys(S.clubs)) { if (k === S.mgr.club) continue; if (C(k).tier === 3) continue; for (let i = 0; i < (C(k).tier === 1 ? 2 : 1); i++) if (rnd() < .8) aiBuy(k); } }
function aiBids() {
  const mc = S.mgr.club, sq = squad(mc).filter(p => !p.loan);
  if (sq.length <= 16) return;
  const targets = sq.filter(p => p.listed);
  if (rnd() < .25) targets.push(rc(sq.slice().sort((a, b) => value(b) - value(a)).slice(0, 10)));
  for (const p of targets) {
    if (S.offers.some(o => o.pid === p.id) || rnd() > (p.listed ? .55 : .5)) continue;
    const v = value(p);
    const buyers = Object.keys(S.clubs).filter(k => k !== mc && C(k).players.length < 32 && C(k).balance >= v * .8 && C(k).rep >= p.ovr - 10);
    if (!buyers.length) continue;
    const b = rc(buyers), fee = r1(v * ru(.75, 1.15));
    S.offers.push({ pid: p.id, club: b, fee, exp: S.md + 2 });
    msg("Transfer offer", `${C(b).name} have bid ${money(fee)} for ${p.name}. Respond in Transfers > Offers.`, "transfer");
  }
}
function offerToClubs(p) {
  const v = value(p); const bids = [];
  for (const [k, c] of Object.entries(S.clubs)) {
    if (k === p.club || c.balance < v * .6 || c.rep < p.ovr - 12) continue;
    if (rnd() < .45) bids.push({ pid: p.id, club: k, fee: r1(v * ru(.65, 1.05)), exp: S.md + 2 });
  }
  bids.sort((a, b) => b.fee - a.fee);
  const top = bids.slice(0, 3);
  top.forEach(b => { if (!S.offers.some(o => o.pid === p.id && o.club === b.club)) S.offers.push(b); });
  return top;
}
function respondCounter(o, ask) {
  const lim = Math.max(o.fee * 1.15, value(P(o.pid)) * ru(1, 1.3));
  if (ask <= lim && C(o.club).balance >= ask) { o.fee = r1(ask); return true; }
  return false;
}
function acceptOffer(o) {
  const p = P(o.pid);
  completeTransfer(p, o.club, o.fee, Math.max(p.wage, wageDemand(p, o.club, expectedRole(p, o.club), 4)), ri(3, 5));
  S.offers = S.offers.filter(x => x.pid !== p.id);
}
function scoutP(p) {
  const err = Math.max(0, Math.floor((20 - staffR("Chief Scout")) / 3));
  p.scouted = clamp(p.pot + ri(-err, err), p.ovr, 99); S.scout--; return p.scouted;
}
function knownPot(p) { return (S.mgr.club && p.club === S.mgr.club) ? String(p.pot) : p.scouted ? `~${p.scouted}` : "??"; }
function renew(p, wage, years, role) {
  p.wage = wage; p.ce = S.year + 1 + years - (S.phase === "preseason" ? 1 : 0); p.promise = role; p.listed = false;
  p.morale = clamp(p.morale + 8, 0, 100); addXp("Negotiation", 2); addXp("Man-Management", 2);
}

// ---------------------------------------------------------------- staff
function refreshStaffC() {
  const c = [];
  STAFF_ROLES.forEach(r => { for (let i = 0; i < 3; i++) c.push(mkStaff(randName(), r, ri(5, 16))); });
  const ret = S.retiredPool.map(P).filter(Boolean).sort((a, b) => (isFormer(b.id) - isFormer(a.id)) || b.peak - a.peak);
  ret.slice(0, 8).forEach(p => {
    const f = isFormer(p.id);
    c.push(mkStaff(p.name, rc(STAFF_ROLES), clamp(Math.floor((p.peak - 60) / 2.2) + ri(0, 3) + (f ? 2 : 0), 5, 19), f));
  });
  S.staffC = c;
}

// ---------------------------------------------------------------- AI managers & job offers
function aiSackings() {
  if (S.phase !== "season" || S.md < 8) return;
  for (const k of plClubs()) {
    const c = C(k);
    if (k === S.mgr.club || !c.mgr) continue;
    if (c.conf < 15 && rnd() < .5) {
      news(`${c.name} have sacked ${c.mgr}.`, c.lg); c.mgr = null; c.vac = S.md;
      if ((!S.mgr.club || S.mgr.rep >= c.rep - 12) && rnd() < interviewChance(k) * .8) offerJob(k);
    }
  }
}
function safetyNet() {
  if (S.mgr.club) { S.unemployedMds = 0; return; }
  S.unemployedMds++;
  if (S.unemployedMds >= 8 && !S.jobOffers.length && S.phase === "season") {
    const vac = vacancies(); let k;
    if (vac.length) k = vac.reduce((a, b) => C(b).rep < C(a).rep ? b : a);
    else {
      const st = plClubs().filter(x => C(x).mgr).sort((a, b) => C(a).conf - C(b).conf).slice(0, 6);
      k = st.reduce((a, b) => C(b).rep < C(a).rep ? b : a);
      news(`${C(k).name} have sacked ${C(k).mgr}.`); C(k).mgr = null; C(k).vac = S.md;
    }
    offerJob(k); S.unemployedMds = 0;
  }
}
function unsolicited() {
  for (const k of vacancies()) {
    const c = C(k), mine = myClub();
    if (mine && c.rep <= mine.rep) continue;
    if (S.mgr.rep + S.mgr.badge >= c.rep - 8 && rnd() < .12) offerJob(k);
  }
}

// ---------------------------------------------------------------- season end
function retire(p, quiet) {
  if (p.loan) returnLoan(p, true);
  if (p.club) { const c = C(p.club); c.players = c.players.filter(x => x !== p.id); if (c.lineup && c.lineup.includes(p.id)) c.lineup = null; }
  S.fa = S.fa.filter(x => x !== p.id);
  p.club = null; p.retired = true;
  if (p.peak >= 77) S.retiredPool.push(p.id);
  if (!quiet && p.peak >= 80) news(`${p.name} announces retirement at ${p.age}.`);
}
/* A player's league numbers alone, without the cups. */
function lgS(p) { const s = p.season, x = p.cx; return x ? Object.assign({}, s, { apps: s.apps - x[0], goals: s.goals - x[1], assists: s.assists - x[2], rsum: s.rsum - x[3] }) : s; }
function endLeague(l, sm) {
  const L = LEAGUES[l], m = S.mgr, table = sortedTable(l), n = table.length, champ = table[0][0];
  const out = { lg: l, table: table.map(([k, v]) => [k, Object.assign({}, v, { form: [] })]), champion: champ };
  C(champ).titles.push(`${L.name} ${seasonLabel(S.year)}`);
  const pl = Object.values(S.players).filter(p => !p.retired && p.club && S.lg[l].table[p.club]);
  const by = f => pl.reduce((a, b) => f(b) > f(a) ? b : a);
  const ts = by(p => lgS(p).goals * 1000 - lgS(p).apps), ta = by(p => lgS(p).assists * 1000 - lgS(p).apps);
  const elig = pl.filter(p => lgS(p).apps >= 20);
  const best = a => a.length ? a.reduce((x, y) => avgR(y) > avgR(x) ? y : x) : null;
  const poty = best(elig) || ts, yp = best(elig.filter(p => p.age <= 21));
  out.awards = {
    "Golden Boot": [ts.name, C(ts.club).name, `${lgS(ts).goals} goals`],
    "Playmaker": [ta.name, C(ta.club).name, `${lgS(ta).assists} assists`],
    "Player of the Season": [poty.name, C(poty.club).name, `${avgR(poty).toFixed(2)} avg`],
  };
  if (yp) out.awards["Young Player"] = [yp.name, C(yp.club).name, `${avgR(yp).toFixed(2)} avg`];
  let bk = null, bv = -99;
  table.forEach(([k], i) => { const v = C(k).expRank - (i + 1); if (v > bv) { bk = k; bv = v; } });
  out.awards["Manager of the Season"] = [bk === m.club ? m.name : (C(bk).mgr || "Caretaker"), C(bk).name, bv > 0 ? `${bv} places above expectations` : "met expectations"];
  if (m.club && C(m.club).lg === l) {
    const pos = positionOf(m.club), c = myClub(), diff = c.target - pos, row = rowOf(m.club);
    const rec = { year: seasonLabel(S.year), club: c.name, lg: l, pos, target: c.target, w: row.w, d: row.d, l: row.l, gf: row.gf, ga: row.ga, pts: row.pts, honours: [] };
    if (pos === 1) { rec.honours.push(`${L.name} champions`); m.trophies.push(`${L.name} ${seasonLabel(S.year)} (${c.name})`); }
    for (const x of Object.values(S.cups)) if (x.champion === m.club) rec.honours.push(`${cupName(x.id)} winners`);
    if (bk === m.club) { rec.honours.push("Manager of the Season"); m.awards.push(`Manager of the Season ${seasonLabel(S.year)}`); }
    m.career.push(rec);
    let rg = diff + (pos === 1 ? 10 : 0) + (pos <= 4 ? 3 : 0);
    const level = c.rep + (c.target - pos) * 1.5 + (pos === 1 ? 8 : 0);
    rg = r1(rg + (level - (m.rep + rg)) * .25);
    m.rep = clamp(m.rep + rg, 1, 99); m.conf = clamp(m.conf + diff * 4, 0, 100);
    const pts = givePoints(2 + (pos === 1 ? 1 : 0) + (diff > 0 ? 1 : 0));
    sm.user = { pos, target: c.target, rep: rg, pts, club: c.name, key: c.key, lg: l };
    if (pos > n - L.down) sm.user.relegated = true; else if (m.conf < 20 && !S.sandbox) sm.user.sacked = true;
  }
  const releg = table.slice(-L.down).map(r => r[0]);
  const q = {}; const pool = Object.keys(S.clubs).filter(k => C(k).tier === 2 && C(k).lg === l); pool.forEach(k => q[k] = strength(k) + ru(0, 6));
  const promoted = pool.sort((a, b) => q[b] - q[a]).slice(0, L.down);
  out.relegated = releg; out.promoted = promoted; out.euro = table.slice(0, L.euro).map(r => r[0]);
  table.forEach(([k], i) => {
    const c = C(k), old = c.rep, down = releg.includes(k);
    if (i === 0) c.rep += 2; else if (i < 4) c.rep += 1; else if (!down && i > c.expRank + 3) c.rep -= 1;
    c.rep = clamp(c.rep, 40, 99);
    if (!down) c.balance = c.balance * .5 + 15 * Math.exp(.045 * (c.rep - 60)) + (n + 1 - (i + 1)) * 1.5;
    c.baseWb = Math.floor(c.baseWb * Math.exp(.03 * (c.rep - old)));
    c.wb = Math.floor(Math.max(wageBill(k) * 1.05, c.baseWb * (1 + (c.target - (i + 1)) * .01)));
    if (k !== m.club && c.mgr && (i + 1) > c.target + 3 && rnd() < .6) {
      news(`${c.name} part company with ${c.mgr} after a disappointing season.`, l); c.mgr = null; c.vac = 0;
    }
  });
  return out;
}
function endSeason() {
  const sm = { year: S.year, user: null, lgs: {} }, m = S.mgr;
  sm.mine = myLg();
  for (const l of Object.keys(LEAGUES)) sm.lgs[l] = endLeague(l, sm);
  const promoted = [];
  for (const l of Object.keys(LEAGUES)) {
    const o = sm.lgs[l];
    if (m.club && o.relegated.includes(m.club)) {
      const nm = myClub().name; leaveClub(true);
      msg("Relegated and dismissed", `Following relegation, ${nm} have parted company with you.`, "board"); sm.user.dismissed = true;
    }
    o.relegated.forEach(k => { C(k).tier = 2; C(k).rep = clamp(C(k).rep - 5, 40, 99); });
    o.promoted.forEach(k => { const c = C(k); c.tier = 1; c.balance += 25; if (!c.mgr) c.mgr = rc(MGRPOOL); promoted.push(k); });
  }
  if (sm.user && sm.user.sacked && m.club) {
    const nm = myClub().name; leaveClub(true);
    msg("Sacked", `The ${nm} board were disappointed with the season and have dismissed you.`, "board"); sm.user.dismissed = true;
  }
  sm.cups = Object.values(S.cups).filter(x => x.champion).map(x => [x.id, x.champion, C(x.champion).name]); clearLow();
  const mineSm = sm.lgs[sm.mine];
  Object.values(S.clubs).filter(c => c.tier > 1).forEach(c => { c.balance = c.balance * .6 + (c.tier === 2 ? 10 : 18); if (!c.mgr) c.mgr = rc(MGRPOOL); });
  const retFormer = [];
  for (const p of Object.values(S.players)) {
    if (p.retired) continue;
    if (p.season.apps || p.club) {
      p.log.push({ year: seasonLabel(S.year), club: p.club ? C(p.club).name : "Free agent", apps: p.season.apps, goals: p.season.goals, assists: p.season.assists, avg: r1(avgR(p) * 10) / 10, ovr: p.ovr });
      p.log = p.log.slice(p.ovr >= 76 || p.cr || p.club === m.club || isFormer(p.id) ? -8 : -2);
    }
    if (p.loan) p.loan.fin = [p.season.apps - p.loan.a0, p.season.goals];
    for (const k of Object.keys(p.career)) p.career[k] += p.season[k];
    p.season = newStats(); p.form = []; p.cx = null;
  }
  develop(true);
  for (const p of Object.values(S.players)) {
    if (p.retired) continue;
    p.age++;
    if (p.age >= 31 && !(p.cr && p.cr.growth === "Manual")) bump(p, -ri(0, p.age < 34 ? 2 : 3));
    let rp = 0;
    if (p.age >= 34) rp = .12 + (p.age - 34) * .2 + (p.ovr < 72 ? .15 : 0);
    if (p.age >= 41 || (!p.club && p.age >= 33 && p.ovr < 66)) rp = 1;
    if (p.cr && p.age < 42) rp = p.cr.noRetire || p.age < 38 ? 0 : rp;
    if (rnd() < rp) { retire(p); if (isFormer(p.id)) retFormer.push(p.name); }
    Object.assign(p, { fitness: 100, injury: 0, susp: 0, yc: 0 });
    p.morale = clamp(p.morale + (65 - p.morale) * .5, 0, 100);
  }
  sm.retiredFormer = retFormer; endLoans(true);
  const leaving = [], nxt = S.year + 1;
  for (const [k, c] of Object.entries(S.clubs)) {
    if (c.tier === 3) { c.players.forEach(id => { if (P(id).ce <= nxt) P(id).ce = nxt + ri(1, 3); }); continue; }
    for (const id of c.players.slice()) {
      const p = P(id); if (p.loan || p.ce > nxt) continue;
      if (k === m.club) { leaving.push(p.name); c.players = c.players.filter(x => x !== id); p.club = null; p.promise = null; p.u21 = false; S.fa.push(id); continue; }
      const ovrs = squad(k).map(x => x.ovr).sort((a, b) => a - b); const med = ovrs[Math.floor(ovrs.length / 2)];
      if (p.age < 34 && p.ovr >= med - 6 && rnd() < .85) { p.ce = nxt + ri(2, 4); p.wage = Math.max(p.wage, baseWage(p.ovr)); }
      else { c.players = c.players.filter(x => x !== id); p.club = null; S.fa.push(id); }
    }
  }
  sm.leftFree = leaving;
  for (const [k, c] of Object.entries(S.clubs)) {
    if (c.tier === 3) continue;
    if (k === m.club) {
      if (S.intake && S.intake.club === k && S.intake.year === S.year) sm.youth = S.intake.all;
      const grown = squad(k).filter(p => p.u21 && p.age > 21); grown.forEach(p => p.u21 = false);
      if (grown.length) msg("Too old for the U21s", grown.map(p => `${p.name} (${pos0(p)}, ${p.age}) OVR ${p.ovr}`).join("\n") + "\nThey are now in your first-team squad. Play them, loan them or sell them.", "squad");
    } else { genYouth(c, null, Math.floor(c.rep / 10) - 6); genYouth(c, null, Math.floor(c.rep / 10) - 6); }
    while (squad(k).filter(x => !x.u21 && !x.loan).length > (k === m.club ? 36 : 32)) {
      const w = squad(k).filter(x => !x.cr && !x.u21 && !x.loan).reduce((a, b) => (b.ovr + b.pot * .3) < (a.ovr + a.pot * .3) ? b : a);
      c.players = c.players.filter(x => x !== w.id); w.club = null; S.fa.push(w.id);
    }
    topUp(c);
  }
  for (const p of Object.values(S.players)) if (p.trial) delete S.players[p.id];
  if (S.intake) S.intake.ids = []; S.u21 = newU21(); for (const p of Object.values(S.players)) if (p.yu) p.yu = null;
  if (m.club) fillU21(m.club);
  S.fa = S.fa.filter(id => !P(id).retired);
  if (S.fa.length > 100) {
    S.fa.sort((a, b) => P(b).ovr - P(a).ovr);
    S.fa.slice(100).forEach(id => { if (!P(id).cr) retire(P(id), true); }); S.fa = S.fa.filter(id => !P(id).retired);
  }
  for (const c of Object.values(S.clubs)) for (const f of Object.keys(c.fam)) c.fam[f] = f === c.tactic.f ? Math.max(.7, c.fam[f] * .9) : Math.max(.4, c.fam[f] * .9);
  S.history.push({ year: seasonLabel(S.year), champs: Object.keys(LEAGUES).map(l => [l, C(sm.lgs[l].champion).name]), cups: sm.cups.map(x => [x[0], x[2]]), boot: mineSm.awards["Golden Boot"], user: sm.user });
  // prune retired players nobody will look at again (keeps saves small)
  const keep = new Set([...S.retiredPool.slice(-80), ...S.mgr.former, ...Object.keys(S.mgr.pstats).map(Number)]);
  S.retiredPool = S.retiredPool.slice(-80);
  for (const p of Object.values(S.players)) if (p.retired && !keep.has(p.id)) delete S.players[p.id];
  S.mgr.former = S.mgr.former.filter(id => S.players[id]);
  m.age++;
  if (m.club && m.ce && m.ce <= S.year + 1) { m.ce = S.year + 3; msg("Contract extended", "The board has extended your contract by two more years.", "board"); }
  S.year++; S.md = 1; S.phase = "preseason"; S.offers = [];
  for (const k of vacancies()) {
    const c = C(k), mine = myClub();
    if ((!mine || c.rep > mine.rep) && rnd() < interviewChance(k) * (mine ? .45 : .6)) offerJob(k);
  }
  S.jobOffers.forEach(k => C(k).vac = 1);
  fillVacancies(false); aiRebuild(); aiLoans(); newSeasonSetup(false);
  { const q = {}, w = {}; for (const l of Object.keys(LEAGUES)) q[l] = sm.lgs[l].table.map(x => x[0]); for (const [id, k] of sm.cups) w[id] = k; drawCups(q, w); }
  if (m.club) {
    const c = myClub();
    msg("New season", `Welcome to ${seasonLabel(S.year)}.\nBoard objective: ${targetText(c.target)}.\nTransfer budget ${money(c.balance)}, wage budget £${c.wb}k/wk.${m.points ? `\nYou have ${m.points} manager skill point${m.points > 1 ? "s" : ""} to spend (Manager profile).` : ""}`, "board");
  } else if (!S.jobOffers.length) {
    const k = promoted.reduce((a, b) => C(b).rep < C(a).rep ? b : a), c = C(k);
    news(`${c.mgr} leaves ${c.name} for a job abroad.`); c.mgr = null; c.vac = 1; S.jobOffers.push(k);
    msg("Job offer!", `Newly promoted ${c.name} want to take a gamble on you as manager. Open the Job centre to respond.`, "job");
  }
  return sm;
}
function spendPoint(skill) {
  const m = S.mgr;
  if (m.points <= 0 || m.skills[skill] >= SKILL_MAX) return false;
  m.skills[skill]++; m.points--; return true;
}

// ---------------------------------------------------------------- coaching badges
function startCourse() {
  const m = S.mgr, b = BADGES[m.badge + 1];
  if (!b || m.course > 0 || m.earnings < b[2]) return false;
  m.earnings -= b[2]; m.course = b[1]; return true;
}
function course() {
  const m = S.mgr; if (!(m.course > 0) || --m.course > 0) return;
  m.course = 0; m.badge++; const gp = givePoints(2); m.rep = clamp(m.rep + 1.5, 1, 99);
  msg("Badge earned", `You have passed the ${BADGES[m.badge][0]} course${gp ? `: ${gp} skill point${gp > 1 ? "s" : ""} and more respect from boards` : ". Boards respect you more"}.`, "manager");
}

// ---------------------------------------------------------------- created players
const GROWTH = { Realistic: 1, Fast: 2, Superstar: 4, Manual: 0 };
const upCost = v => v >= 95 ? 4 : v >= 90 ? 3 : v >= 82 ? 2 : 1;
function earnXp(p, rt, mins, ctrl, g, a) {
  const c = p.cr; const x = Math.round((mins / 90 * 18 + Math.max(0, rt - 6) * 9 + g * 12 + a * 8) * (ctrl ? 1.5 : 1) * GROWTH[c.growth]);
  c.xp += x; c.last = x;
  while (c.xp >= 60) { c.xp -= 60; c.pts++; }
  if (c.auto) autoSpend(p);
}
function autoSpend(p) {
  const c = p.cr, w = POS_W[p.positions[0]];
  for (let n = 0; n < 200 && c.pts > 0; n++) {
    const f = (c.focus != null && c.focus >= 0 && p.a[c.focus] < 99 && rnd() < .5) ? c.focus : w.map((x, i) => [x * (100 - p.a[i]) * rnd(), i]).sort((x, y) => y[0] - x[0])[0][1];
    if (!spendAttr(p, f)) break;
  }
}
function spendAttr(p, i) {
  const c = p.cr, cost = upCost(p.a[i]);
  if (c.pts < cost || p.a[i] >= 99) return false;
  c.pts -= cost; setAttr(p, i, p.a[i] + 1); return true;
}
/* Set one attribute and let the overall follow. */
function setAttr(p, i, v) {
  const was = rawOvr(p); p.a[i] = clamp(Math.round(v), 1, 99);
  p.of = (p.of || 0) + rawOvr(p) - was; const n = Math.trunc(p.of); p.of -= n;
  p.ovr = clamp(p.ovr + n, 1, 99); p.pot = Math.max(p.pot, p.ovr); p.peak = Math.max(p.peak, p.ovr);
}
function createPlayer(d, k) {
  const c = C(k), p = mkPlayer(d.name, d.positions.slice(), d.age, 50, d.pot, k, d.a.slice());
  p.ovr = calcOvr(p); p.peak = p.ovr; p.pot = Math.max(d.pot, p.ovr);
  Object.assign(p, { ft: d.ft, wf: d.wf, sm: d.sm, ht: d.ht, nat: d.nat, num: d.num, look: d.look, tr: d.tr, pers: d.pers || "Determined", morale: 85 });
  p.cr = { xp: 0, pts: 0, growth: d.growth, auto: d.auto, focus: d.focus, last: 0, noRetire: true };
  p.wage = Math.max(1, Math.round(baseWage(p.ovr) * .5)); p.ce = S.year + 5; p.promise = null;
  c.players.push(p.id); c.wb += p.wage; c.lineup = null;
  news(`${c.name} unveil ${p.name}.`, c.lg);
  return p;
}
/* Shirt numbers: stable, sensible and unique within a squad. */
function shirtNumbers(k) {
  const sq = squad(k), used = new Set(sq.filter(p => p.num).map(p => p.num)), pref = { GK: [1, 13, 31], CB: [4, 5, 15], LB: [3, 21], RB: [2, 22], DM: [6, 16, 28], CM: [8, 14, 18], AM: [10, 20, 25], LW: [11, 17, 27], RW: [7, 19, 23], ST: [9, 12, 29] };
  sq.filter(p => !p.num).sort((a, b) => b.ovr - a.ovr).forEach(p => {
    let n = pref[pos0(p)].find(x => !used.has(x)); if (!n) { n = 24; while (used.has(n)) n++; }
    p.num = n; used.add(n);
  });
}

// ---------------------------------------------------------------- loans
/* p.loan = { from, md, yr, w: share of wages the borrower pays, opt: price to buy or 0, rec: can be recalled, role, a0 and md0: apps and matchday at the start } */
const LOANLEN = [["jan", "Until January"], ["end", "Rest of the season"], ["two", "Until the end of next season"]];
const NEED = { GK: 1, DEF: 4, MID: 3, ATT: 3 };
/* Where he would stand at a club, ignoring age. */
function loanRole(p, k) {
  if (C(k).tier === 3) return p.ovr >= C(k).rep - 3 ? "Regular Starter" : p.ovr >= C(k).rep - 8 ? "Rotation" : "Squad Player";
  const b = C(k).players.filter(id => { const x = P(id); return x.id !== p.id && !x.u21 && GROUP[pos0(x)] === GROUP[pos0(p)] && x.ovr > p.ovr; }).length, n = NEED[GROUP[pos0(p)]];
  return b < n ? "Regular Starter" : b < n + 2 ? "Rotation" : "Squad Player";
}
function startLoan(p, to, o) {
  const from = p.club, a = C(from), b = C(to);
  a.players = a.players.filter(x => x !== p.id); if (a.lineup && a.lineup.includes(p.id)) a.lineup = null; if (a.bench) a.bench = a.bench.filter(x => x !== p.id);
  b.players.push(p.id); a.balance += o.fee || 0; b.balance -= o.fee || 0;
  p.loan = { from, yr: o.len === "two" ? S.year + 1 : S.year, md: o.len === "jan" ? 19 : 99, w: o.w, opt: o.opt || 0, rec: o.rec ? 1 : 0, role: o.role, a0: p.season.apps, md0: S.phase === "season" ? S.md : 1 };
  Object.assign(p, { club: to, u21: false, ll: false, listed: false, num: 0, susp: b.tier === 1 ? p.susp : 0, promise: to === S.mgr.club ? o.role : null });
  (S.loans = S.loans || []).push(p.id); S.offers = S.offers.filter(x => x.pid !== p.id); S.shortlist = S.shortlist.filter(x => x !== p.id);
  if (!o.quiet) news(`TRANSFER: ${p.name} joins ${b.name} on loan from ${a.name}.`, b.lg);
}
function returnLoan(p, quiet) {
  const L = p.loan, b = C(p.club), a = C(L.from), mc = S.mgr.club; if (!L) return;
  b.players = b.players.filter(x => x !== p.id); if (b.lineup && b.lineup.includes(p.id)) b.lineup = null; if (b.bench) b.bench = b.bench.filter(x => x !== p.id);
  if (!a.players.includes(p.id)) a.players.push(p.id);
  const host = b.name, [ap, gl] = L.fin || [p.season.apps - L.a0, p.season.goals]; p.loan = null; p.club = L.from; p.num = 0; p.promise = null; S.loans = (S.loans || []).filter(x => x !== p.id);
  if (quiet) return; if (L.from === mc) msg("Back from loan", `${p.name} is back from ${host}: ${ap} apps${gl ? `, ${gl} goals` : ""}. OVR ${p.ovr}, POT ${p.pot}.`, "squad"); else if (b.key === mc) msg("Loan over", `${p.name} has gone back to ${a.name}.`, "squad");
}
/* Season end (or January for the short ones). Clubs may take up an option to buy your player. */
function endLoans(season) {
  for (const id of (S.loans || []).slice()) {
    const p = P(id); if (!p || !p.loan) { S.loans = S.loans.filter(x => x !== id); continue; }
    const L = p.loan; if (season ? L.yr > S.year : !(L.md <= S.md && L.yr <= S.year)) { if (season) { L.a0 = 0; L.md0 = 1; } continue; }
    const h = p.club, hc = C(h);
    if (season && L.opt && h !== S.mgr.club && hc.balance >= L.opt && loanRole(p, h) !== "Squad Player" && value(p) > L.opt * .75 && rnd() < .7) {
      const mine = L.from === S.mgr.club; completeTransfer(p, h, L.opt, Math.max(p.wage, baseWage(p.ovr)), ri(3, 4), null, false); p.ce = S.year + 4;
      if (mine) msg("Option taken up", `${hc.name} have used their option to buy ${p.name} for ${money(L.opt)}.`, "transfer"); continue;
    }
    returnLoan(p);
  }
}
/* Clubs that would borrow your player, best first. */
function loanSuitors(p) {
  const out = [], v = value(p);
  for (const [k, c] of Object.entries(S.clubs)) {
    if (k === p.club || c.players.length > 31) continue; const role = loanRole(p, k); if (role === "Squad Player" || c.rep > p.ovr + 24) continue;
    if (rnd() > (c.tier === 3 ? .15 : role === "Regular Starter" ? .5 : .25)) continue;
    const w = clamp(Math.round((6 + Math.max(0, c.rep - 52) * 1.7) / Math.max(1, p.wage) * 10) / 10, .2, 1);
    out.push({ club: k, role, w, fee: v > 4 ? r1(Math.min(v * ru(.02, .06), Math.max(0, c.balance * .3))) : 0, opt: rnd() < .4 && p.age > 18 ? r1(v * ru(1.05, 1.4)) : 0, s: c.rep + (role === "Regular Starter" ? 9 : 0) + (c.tier === 1 ? 5 : 0) + (c.lg === myLg() ? 7 : 0) + rnd() * 12 });
  }
  let far = 0; return out.sort((a, b) => b.s - a.s).filter(o => C(o.club).tier < 3 || ++far <= 2).slice(0, 5);
}
/* The borrower's answer to your terms. */
function loanOutTerms(o, t) {
  const c = C(o.club).name; let s = .25 + rnd() * .2;
  s -= Math.max(0, t.w - o.w) * 2; s -= Math.max(0, t.fee - o.fee) / Math.max(.5, o.fee + .5) * .6; if (t.rec) s -= .06; if (o.opt && !t.opt) s -= .12; if (t.opt) s -= Math.max(0, t.opt / Math.max(.1, o.opt || t.opt) - 1) * .5; if (t.len === "two") s -= .05; if (t.w < o.w) s += .1;
  return s >= .1 ? ["accept"] : s > -.25 ? ["counter", { w: o.w, fee: o.fee }] : ["reject", `${c} walk away. Those terms are too steep for a loan.`];
}
/* Would his club lend him out? Returns [yes, reason]. */
function canBorrow(p) {
  const mc = S.mgr.club; if (!mc || !p.club || p.club === mc || p.retired || p.cr) return [false, ""];
  if (p.loan) return [false, "He is already out on loan."]; const c = C(p.club); if (c.players.length <= 18) return [false, `${c.name} have too few players to lend anyone.`];
  const role = loanRole(p, p.club); if (!p.ll && !p.listed && (role === "Regular Starter" || (role === "Rotation" && (p.age > 23 || p.ovr >= 82)))) return [false, `${c.name} need him in their own team.`];
  if (interest(p, mc)[0] < -14) return [false, `${p.name} does not want to join you.`]; return [true, role];
}
function borrowTerms(p) { const v = value(p), young = p.age <= 22; return { w: young ? .6 : .9, fee: v > 3 ? r1(v * (young ? .03 : .06)) : 0, opt: r1(askingPrice(p) * 1.05) }; }
function borrowAnswer(p, t) {
  const n = borrowTerms(p), role = loanRole(p, S.mgr.club); let s = .22 + rnd() * .15 + (S.mgr.skills.Negotiation - 10) * .012;
  if (p.age <= 23) s += { "Regular Starter": .15, "Rotation": .03, "Squad Player": -.25 }[t.role]; if (p.age <= 23 && ROLES.indexOf(t.role) + 1 < ROLES.indexOf(role)) s -= .1;
  s += (t.w - n.w) * .8 + (t.fee - n.fee) / Math.max(1, n.fee + 1) * .4; if (t.opt) s -= p.pot >= 86 && p.age <= 21 ? .5 : .08 + Math.max(0, n.opt / t.opt - 1) * 1.2;
  if (s >= .15) return ["accept"]; if (t.opt && s + .5 >= .15 && p.pot >= 86 && p.age <= 21) return ["low", `${C(p.club).name} will lend him, but not with an option to buy.`];
  return s > -.2 ? ["low", `${C(p.club).name} want more: about ${Math.round(n.w * 100)}% of his wages${n.fee ? `, a ${money(n.fee)} fee` : ""}${p.age <= 23 ? " and real playing time" : ""}.`] : ["reject", `${C(p.club).name} turn the loan down.`];
}
const loansIn = () => (S.loans || []).map(P).filter(p => p && p.loan && p.club === S.mgr.club), loansOut = () => (S.loans || []).map(P).filter(p => p && p.loan && p.loan.from === S.mgr.club);
/* Players other clubs would lend you, best first. */
function loanMarket(pos, max) {
  const out = []; for (const [k, c] of Object.entries(S.clubs)) {
    if (k === S.mgr.club || c.players.length <= 18) continue;
    for (const id of c.players) { const p = P(id); if (p.loan || p.cr || p.age > 33 || (pos && !p.positions.includes(pos)) || p.ovr < 60 || (max && p.age > max)) continue; if (canBorrow(p)[0]) out.push(p); }
  }
  return out.sort((a, b) => b.ovr - a.ovr).slice(0, 60);
}
/* Clubs outside the simulated leagues still give a loanee matches; everyone reports back now and then. */
function loanDay(md) {
  for (const id of S.loans || []) {
    const p = P(id); if (!p || !p.loan) continue; const c = C(p.club); if (c.tier === 1) continue;
    if (p.injury) { p.injury--; continue; } p.fitness = 92; if (rnd() < .008) { p.injury = ri(1, 5); p.injName = "knock"; continue; }
    const go = rnd(), st = p.loan.role === "Regular Starter" ? .82 : .45; if (go > st + .14) continue; const s = p.season, start = go < st, ed = clamp((p.ovr - c.rep + 6) / 40, -.3, .5);
    s.apps++; if (start) s.starts++; const g = rnd() < { ST: .36, LW: .22, RW: .22, AM: .2, CM: .09, DM: .04, CB: .04, LB: .03, RB: .03, GK: 0 }[pos0(p)] * (1 + ed) * (start ? 1 : .35) ? 1 : 0, a = rnd() < { ST: .12, LW: .2, RW: .2, AM: .22, CM: .13, DM: .06, CB: .02, LB: .1, RB: .1, GK: 0 }[pos0(p)] * (start ? 1 : .35) ? 1 : 0;
    s.goals += g; s.assists += a; const rt = clamp(gauss(6.6 + ed * .8, .45) + g * .9 + a * .5, 4.5, 9.8); s.rsum += rt; p.form = p.form.concat([Math.round(rt * 10) / 10]).slice(-5);
  }
  if (md === 19) endLoans(false);
  if (S.mgr.club && md % 6 === 0) { const l = loansOut(); if (l.length) msg("Loan report", l.map(p => { const n = p.season.apps - p.loan.a0; return `${p.name} at ${C(p.club).name}: ${n} apps${p.season.goals ? `, ${p.season.goals} goals` : ""}${n ? `, average ${avgR(p).toFixed(1)}` : ""}. OVR ${p.ovr}.${n < (md - p.loan.md0) * .3 ? " He is not playing enough." : ""}`; }).join("\n"), "squad"); }
}
function aiLoanBids() {
  const l = squad(S.mgr.club).filter(p => !p.loan && !p.cr && (p.ll || (p.age <= 21 && p.ovr >= 58 && loanRole(p, S.mgr.club) === "Squad Player")));
  for (const p of l) { if (S.offers.some(o => o.pid === p.id) || rnd() > (p.ll ? .7 : .08)) continue; const o = loanSuitors(p)[0]; if (!o) continue; S.offers.push(Object.assign({ pid: p.id, loan: 1, exp: S.md + 3 }, o)); msg("Loan offer", `${C(o.club).name} want ${p.name} on loan as a ${o.role.toLowerCase()} and would pay ${Math.round(o.w * 100)}% of his wages. Answer in Transfers > Offers.`, "transfer"); }
}
/* Other clubs lend out their own youngsters each summer. */
function aiLoans() {
  const ks = Object.keys(S.clubs).filter(k => C(k).tier < 3 && k !== S.mgr.club);
  for (const k of ks) { const c = C(k); if (c.tier !== 1 || c.players.length < 25) continue; let n = 0;
    for (const p of squad(k).filter(p => p.age <= 21 && !p.loan && !p.cr && loanRole(p, k) === "Squad Player").sort((a, b) => b.pot - a.pot)) { if (n >= 2 || c.players.length < 24) break; const to = shuffle(ks.slice()).find(x => x !== k && C(x).rep < c.rep - 4 && C(x).players.length < 28 && loanRole(p, x) !== "Squad Player"); if (!to) continue; startLoan(p, to, { len: "end", w: .7, role: loanRole(p, to), quiet: 1 }); n++; } }
}

// ---------------------------------------------------------------- U21 squad and youth intake
const newU21 = () => ({ w: 0, d: 0, l: 0, gf: 0, ga: 0, log: [] });
const u21s = () => S.mgr.club ? squad(S.mgr.club).filter(p => p.u21) : [];
const firstTeam = k => squad(k).filter(p => !p.u21);
const canU21 = p => p.age <= 21 && !p.loan;
/* On taking over: the youngest fringe players form the U21s, and academy players make up the numbers. */
function setupU21(k) {
  const c = C(k), sq = squad(k).sort((a, b) => b.ovr - a.ovr); let left = sq.length; const top = strength(k);
  sq.forEach((p, i) => { p.u21 = false; });
  for (const p of sq.slice().reverse()) { if (left <= 21) break; if (p.age <= 21 && p.ovr <= top - 9 && !p.loan && !p.cr && sq.indexOf(p) >= 18 && (pos0(p) !== "GK" || sq.filter(x => pos0(x) === "GK" && !x.u21).length > 2)) { p.u21 = true; left--; } }
  S.u21 = newU21(); fillU21(k);
}
function fillU21(k) {
  const c = C(k), need = { GK: 2, DEF: 5, MID: 5, ATT: 4 }, ps = { GK: ["GK"], DEF: ["CB", "LB", "RB", "CB"], MID: ["DM", "CM", "AM"], ATT: ["ST", "LW", "RW"] };
  for (const g of Object.keys(need)) for (let n = squad(k).filter(p => p.u21 && GROUP[pos0(p)] === g).length; n < need[g]; n++) { const p = genYouth(c, rc(ps[g]), -3); p.age = ri(16, 19); p.u21 = true; c.wb += p.wage; }
}
const pois = l => { let k = 0, p = 1; const e = Math.exp(-l); do { k++; p *= rnd(); } while (p > e); return k - 1; };
function u21Day() {
  const all = u21s(), inj = all.filter(p => p.injury); if (!S.u21) S.u21 = newU21();
  const el = all.filter(avail).sort((a, b) => b.ovr + rnd() * 5 - a.ovr - rnd() * 5), gk = el.find(p => pos0(p) === "GK"), xi = el.filter(p => pos0(p) !== "GK").slice(0, 10); if (gk) xi.push(gk);
  if (xi.length < 9) return; const mine = sum(xi.map(p => p.ovr)) / xi.length, c = myClub(), opp = rc(lgClubs(c.lg).concat(Object.keys(S.clubs).filter(k => C(k).tier === 2 && C(k).lg === c.lg)).filter(k => k !== c.key)), them = 46 + C(opp).rep * .17 + ru(-2, 2), d = clamp((mine - them) / 13, -.8, .8);
  const gf = Math.min(9, pois(clamp(1.45 * Math.exp(d), .25, 5))), ga = Math.min(9, pois(clamp(1.45 * Math.exp(-d), .25, 5))), u = S.u21; u.gf += gf; u.ga += ga; u[gf > ga ? "w" : gf < ga ? "l" : "d"]++;
  const at = xi.filter(p => pos0(p) !== "GK"), wt = p => ({ ST: 6, LW: 3.5, RW: 3.5, AM: 3, CM: 1.6, DM: .8, CB: .6, LB: .5, RB: .5 }[pos0(p)] || .5) * Math.exp((p.ovr - mine) / 9), pk = () => { let t = sum(at.map(wt)) * rnd(); return at.find(p => (t -= wt(p)) <= 0) || at[0]; };
  const sc = {}, as = {}; for (let i = 0; i < gf; i++) { const s = pk(); sc[s.id] = (sc[s.id] || 0) + 1; const a = pk(); if (a !== s) as[a.id] = (as[a.id] || 0) + 1; }
  let best = null; for (const p of xi) { const y = p.yu = p.yu || [0, 0, 0, 0], g = sc[p.id] || 0, a = as[p.id] || 0, rt = clamp(gauss(6.5 + (p.ovr - mine) / 14, .4) + g * .9 + a * .5 + (gf > ga ? .25 : gf < ga ? -.25 : 0), 4.5, 10); y[0]++; y[1] += g; y[2] += a; y[3] = Math.round((y[3] + rt) * 10) / 10; if (!best || rt > best[1]) best = [p.name, rt]; }
  u.log.unshift([S.md, short(C(opp)), gf, ga, Object.keys(sc).map(id => P(id).name.split(" ").slice(-1)[0] + (sc[id] > 1 ? ` ${sc[id]}` : "")).join(", "), best[0]]); u.log = u.log.slice(0, 8);
  void inj;
}
/* Once a season, from matchday 24: a new group of trialists. You choose who gets a contract. */
function youthIntake() {
  const c = myClub(); if (!c || (S.intake && S.intake.year === S.year && S.intake.club === c.key)) return;
  const q = staffR("Youth Coach") + Math.floor(S.mgr.skills["Youth Development"] / 2), n = 6 + Math.floor(staffR("Youth Coach") / 5), ids = [];
  const gk = rnd() < .8; for (let i = 0; i < n; i++) { const p = genYouth(c, i === 0 && gk ? "GK" : null, q - 17); p.age = ri(15, 17); c.players = c.players.filter(x => x !== p.id); p.club = null; p.trial = 1; ids.push(p.id); }
  S.intake = { year: S.year, club: c.key, ids, all: ids.map(P).map(p => [p.name, pos0(p), p.ovr, p.pot]) };
  const top = ids.map(P).sort((a, b) => b.pot - a.pot)[0];
  msg("Youth intake", `${n} academy players are ready for their first contract. Your coaches like ${top.name} (${pos0(top)}, ${top.age}) best. Open Squad > U21 to sign the ones you want before the season ends.`, "squad");
}
function trialists() { return S.intake && S.intake.club === S.mgr.club ? S.intake.ids.map(P).filter(p => p && p.trial) : []; }
function signTrial(p) { const c = myClub(); p.trial = 0; p.club = c.key; p.u21 = true; p.ce = S.year + 4; p.joined = S.year; c.players.push(p.id); c.wb += p.wage; }
/* How the coaches see him: a range, tighter with a better youth coach. */
function potBand(p) { const e = Math.max(1, Math.round((22 - staffR("Youth Coach")) / 2.6)); return `${Math.max(p.ovr, p.pot - e - p.id % 2)} to ${Math.min(99, p.pot + e - 1 + p.id % 2)}`; }
/* Takes the current season back to its first day with fresh fixtures and cup draws. Every squad stays exactly as it is now, signings and youngsters included. */
function restartSeason() {
  const m = S.mgr, year = seasonLabel(S.year), old = S.cups || {}, full = c => c && c.table && c.teams.length === 36, paid = k => full(old[k]) && old[k].teams.includes(m.club) ? COMPS[k].entry : 0, back = paid("UCL") + paid("UEL");
  clearLow(); for (const p of Object.values(S.players)) if (p.trial) delete S.players[p.id];
  m.twdl = m.twdl.map((x, i) => Math.max(0, x - m.swdl[i]));
  for (const [id, ps] of Object.entries(m.pstats)) { const p = P(+id); if (!p || p.retired) continue; for (const [i, k] of ["apps", "goals", "assists"].entries()) ps[i] -= Math.min(ps[i], p.season[k]); if (!ps[0]) delete m.pstats[id]; }
  for (const p of Object.values(S.players)) {
    if (p.retired) continue; p.season = newStats(); p.form = []; p.cx = null; p.yu = null;
    Object.assign(p, { fitness: 100, injury: 0, susp: 0, yc: 0, morale: Math.max(p.morale, 65) }); if (p.loan) { p.loan.a0 = 0; p.loan.md0 = 1; p.loan.fin = null; }
  }
  for (const c of Object.values(S.clubs)) { c.titles = c.titles.filter(t => !t.includes(year)); if (c.vac) c.vac = 1; } m.trophies = m.trophies.filter(t => !t.includes(year));
  Object.assign(S, { md: 1, phase: "preseason", cupDue: false, offers: [], jobOffers: [], inbox: [], news: [], intake: null, warned: false, sackedFlag: false, unemployedMds: 0, u21: newU21() });
  newSeasonSetup(false); m.conf = Math.max(60, m.conf);
  if (back && m.club) myClub().balance -= back; // the entry fee is paid again by the new draw
  if (S.year === START) drawCups(null);
  else if (full(old.UCL) && full(old.UEL)) { // same clubs as before, new draw
    S.cups = {}; S.cups.UCL = mkEuro("UCL", old.UCL.teams); S.cups.UEL = mkEuro("UEL", old.UEL.teams); for (const l of Object.keys(LEAGUES)) S.cups[l] = mkDom(l); cupWelcome();
  } else { // last season's final tables are not kept: champions and your own finish are known, the rest go by reputation
    const h = S.history[S.history.length - 1], q = {}; for (const l of Object.keys(LEAGUES)) {
      const r = lgClubs(l).sort((a, b) => C(b).rep - C(a).rep), put = (k, i) => { const j = r.indexOf(k); if (j >= 0) { r.splice(j, 1); r.splice(i, 0, k); } }, ch = h && h.champs.find(x => x[0] === l);
      if (ch) put(r.find(k => C(k).name === ch[1]), 0); if (h && h.user && h.user.pos && m.club && C(m.club).lg === l && h.user.club === C(m.club).name) put(m.club, Math.min(r.length, h.user.pos) - 1); q[l] = r;
    } drawCups(q);
  }
  if (m.club) { const c = myClub(); msg("Season restarted", `${year} starts again from matchday 1.\nBoard objective: ${targetText(c.target)}.\nTransfer budget ${money(c.balance)}. The summer window is open until matchday 3.`, "board"); }
}
/* Brings older saves up to date. */
function migrate() {
  S.v3 = 1; S.loans = S.loans || []; realData();
  const old = p => { let h = 0; for (const c of p.name) h = (h * 31 + c.charCodeAt(0)) >>> 0; const r = n => { h = (h * 1103515245 + 12345) >>> 0; return (h >>> 8) % n; }; return [1 + r(6), 1 + r(p.age > 31 ? 4 : 11), r(5), [0, 0, 1, 1, 2, 3][r(6)]].join(); };
  for (const p of Object.values(S.players)) { const d = p.real && realOf(p); if (d) { if (!p.ed) p.ht = d[1]; if (p.look && [p.look.skin, p.look.hair, p.look.hc, p.look.beard].join() === old(p)) delete p.look; } }
  if (S.mgr.club && !S.u21) setupU21(S.mgr.club); if (!S.v4) migrateCups(); S.mgr.points = Math.min(S.mgr.points, skillRoom());
}

// ---------------------------------------------------------------- compact saves
const PF = ["id", "name", "positions", "age", "ovr", "pot", "peak", "club", "wage", "ce", "a", "ft", "wf", "sm", "ht", "nat", "morale", "fitness", "injury", "injName", "susp", "yc", "pers", "promise", "listed", "retired", "scouted", "joined", "academy", "num", "real"];
const PX = ["look", "tr", "cr", "of", "ed", "lk", "u21", "loan", "ll", "yu", "trial", "cx"];
const SF = ["apps", "starts", "goals", "assists", "rsum", "motm", "yel", "red", "cs"];
function packState(s) {
  const o = Object.assign({}, s), ps = [];
  const st = x => x.apps || x.yel || x.red ? SF.map(k => k === "rsum" ? Math.round(x[k] * 10) / 10 : x[k]) : 0;
  for (const p of Object.values(s.players)) {
    const r = PF.map(k => { const v = p[k]; return k === "morale" || k === "fitness" ? Math.round(v) : v === undefined || v === null || v === false || v === "" ? 0 : v === true ? 1 : v; });
    r.push(st(p.season), st(p.career), p.form.length ? p.form : 0, p.log.length ? p.log.map(l => [l.year, l.club, l.apps, l.goals, l.assists, l.avg, l.ovr]) : 0);
    const x = {}; for (const k of PX) if (p[k] != null && p[k] !== false && p[k] !== 0) x[k] = p[k];
    r.push(Object.keys(x).length ? x : 0); ps.push(r);
  }
  delete o.players; o.pk = ps; return JSON.stringify(o).replace(/[^\x00-\xff]/g, c => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0")); // one byte per character keeps Safari happy
}
function unpackState(t) {
  const o = typeof t === "string" ? JSON.parse(t) : t; if (!o.pk) return o;
  const un = r => { const x = newStats(); if (r) SF.forEach((k, i) => x[k] = r[i]); return x; }, n = PF.length;
  o.players = {};
  for (const r of o.pk) {
    const p = {}; PF.forEach((k, i) => p[k] = r[i]);
    for (const k of ["listed", "retired", "academy"]) p[k] = !!p[k];
    for (const k of ["club", "promise", "scouted"]) p[k] = p[k] || null;
    for (const k of ["injName", "nat"]) p[k] = p[k] || "";
    p.season = un(r[n]); p.career = un(r[n + 1]); p.form = r[n + 2] || [];
    p.log = (r[n + 3] || []).map(l => ({ year: l[0], club: l[1], apps: l[2], goals: l[3], assists: l[4], avg: l[5], ovr: l[6] }));
    if (r[n + 4]) Object.assign(p, r[n + 4]);
    o.players[p.id] = p;
  }
  delete o.pk; return o;
}
if (typeof module !== "undefined") module.exports = { get S() { return S; }, set S(v) { S = v; } };
