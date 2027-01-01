/* Gaffer 27 - playable match simulation (no DOM, no graphics).
   Pitch: x runs -52.5..52.5 (length), z runs -34..34 (width), y is up. Metres and seconds.
   The user's team always attacks towards +x. */
"use strict";
const HL = 52.5, HW = 34, GW = 3.66, GH = 2.44, BOX = 16.5, BOXW = 20.15;
const DIFFS = [["Amateur", -3.5], ["Semi-pro", -2], ["Professional", -.6], ["World class", 1], ["Legend", 2.4]];
const hyp = Math.hypot;
const lerp = (a, b, t) => a + (b - a) * t;
const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };

/* ---- the ball ----
   In the air: gravity, quadratic air drag, sideways swerve (spin) and backspin or dip (lift), both fading with speed.
   On the grass: rolling resistance that grows with speed. Bounces lose height, pace and spin. */
const GRAV = 9.81, DRAG = .0105, BR = .11;
const rollDec = v => .75 + .15 * v + .012 * v * v;
function ballStep(b, dt, air) {
  const hv = hyp(b.vx, b.vz);
  if (air || b.y > .015 || b.vy > .35) {
    const dg = DRAG * hyp(hv, b.vy), q = Math.min(1.3, hv / 22), ux = hv > .3 ? b.vx / hv : 0, uz = hv > .3 ? b.vz / hv : 0, m = (b.spin || 0) * q;
    b.vx += (-dg * b.vx - uz * m) * dt; b.vz += (-dg * b.vz + ux * m) * dt; b.vy += (-GRAV - dg * b.vy + (b.lift || 0) * q) * dt;
  } else if (hv > 0) { const k = Math.max(0, hv - rollDec(hv) * dt) / hv; b.vx *= k; b.vz *= k; b.spin *= Math.exp(-3 * dt); }
  b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
  if (!air && b.y < 0) { b.y = 0; if (b.vy < -1) { b.vy *= -.57; b.vx *= .8; b.vz *= .8; b.spin *= .5; b.lift = 0; } else b.vy = 0; }
}
/* Pace a ground ball needs to travel L metres and still arrive at speed ve. */
function rollSpeed(L, ve) { let v = ve; for (let x = 0; x < L; x += .5) v += rollDec(v) / Math.max(v, 2) * .5; return v; }
/* Launch velocity that brings the ball to a point after T seconds, drag and swerve included. */
function launch(b, tx, ty, tz, T) {
  let vx = (tx - b.x) / T, vz = (tz - b.z) / T, vy = (ty - b.y) / T + GRAV * T / 2; const n = Math.max(6, Math.round(T * 40)), h = T / n;
  for (let i = 0; i < 5; i++) { const c = { x: b.x, y: b.y, z: b.z, vx, vy, vz, spin: b.spin, lift: b.lift }; for (let k = 0; k < n; k++) ballStep(c, h, true); vx += (tx - c.x) / T; vy += (ty - c.y) / T; vz += (tz - c.z) / T; }
  b.vx = vx; b.vy = vy; b.vz = vz;
}

/* Anchor for every slot of a formation: ax -1..1 towards the opponent, az -1..1 across (left is negative). */
function anchors(f, off) {
  const rows = FORMS[f].slice().reverse(), out = [], n = rows.length;
  rows.forEach((r, i) => r.forEach((s, j) => {
    let ax = i === 0 ? -1.6 : lerp(-1, 1, (i - 1) / (n - 2)), az = r.length === 1 ? 0 : lerp(-1, 1, j / (r.length - 1));
    if (r.length === 2) az *= .36; else if (r.length === 3 && !/[LR]/.test(s)) az *= .52; else if (r.length === 3) az *= .92;
    if (s === "LB" || s === "RB") ax += .1;
    if (s === "CB" && r.length === 5) ax -= .06;
    const o = off && off[out.length]; if (o) { ax = clamp(ax + o[0], -1.2, 1.35); az = clamp(az + o[1], -1.05, 1.05); }
    out.push({ slot: s, ax, az });
  }));
  return out;
}

class MatchSim {
  constructor(m, o) {
    this.m = m; this.us = o.userSide == null ? -1 : o.userSide; this.mode = o.mode || "watch"; this.lock = o.lock || null;
    this.k = o.diff || 0; this.hk = this.us >= 0 ? Math.max(0, this.k) : 0; this.long = Math.max(0, Math.log2((o.halfSecs || 120) / 120)); { const u = this.us >= 0 ? strength(m.sides[this.us].key) - strength(m.sides[1 - this.us].key) : 0; this.close = Math.max(0, u) * Math.min(.9, this.hk * .4); } this.halfSecs = o.halfSecs || 120; this.offs = o.offside !== false; this.autoSubs = !!o.autoSubs;
    this.dir = this.us === 1 ? [-1, 1] : [1, -1];
    this.t = 0; this.clock = 0; this.half = 1; this.phase = "dead"; this.log = []; this.cut = 0; this.shake = 0;
    this.ball = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, own: null, last: null, tried: new Set(), shot: null, off: null, spin: 0, lift: 0, hc: 0 };
    this.inp = { x: 0, z: 0, sprint: false, press: false, q: [] };
    this.uc = null; this.poss = 0; this.passer = null; this.stat = [0, 1].map(() => ({ pass: 0, comp: 0, tack: 0, saves: 0, fouls: 0, corners: 0, poss: 0 }));
    this.ctrlT = {}; this.so = null; this.subMin = [60, 70, 80];
    this.boost = [0, 0]; this.ag = [[], []];
    m.sides.forEach((s, i) => { this.build(i); });
    this.kick = rnd() < .5 ? 0 : 1; this.restart("kickoff", this.kick, 0, 0, .1);
  }
  /* Top levels only: chasing a game of two goals or more, they throw everything at it. */
  get kq() { if (!this.hk) return this.k; const S2 = this.m.sides, lead = S2[this.us].goals - S2[1 - this.us].goals; return this.k + clamp(lead - 1, 0, 3) * .3 * Math.min(1, this.hk); }
  get perk() { return clamp(1 - this.hk * .42, 0, 1); } // the help your own man gets in duels, gone at the top level
  foe(a) { return this.us >= 0 && a.si !== this.us; }
  get all() { return this.ag[0].concat(this.ag[1]); }
  build(i) {
    const s = this.m.sides[i], c = C(s.key), an = anchors(s.tactic.f, i === this.us ? c.off : null), old = this.ag[i];
    this.ag[i] = s.on.map(([slot, id], k) => {
      if (!id) return null;
      const prev = old.find(a => a.id === id), a = prev || { id, x: 0, z: 0, vx: 0, vz: 0, f: this.dir[i] > 0 ? Math.PI / 2 : -Math.PI / 2, st: 1, ph: rnd() * 6, state: "run", t: 0, cd: 0, think: rnd() * .4, runT: 0, kt: 9, speed: 0, hold: 0 };
      this.stats(a, i, slot, k, an[k], c, s);
      if (!prev) { a.x = -this.dir[i] * 30 + ru(-2, 2); a.z = HW - 1; a.st = clamp(Math.max(P(id).fitness, s.fresh || 0, this.us >= 0 && i !== this.us ? Math.min(95, this.hk * 40) : 0) / 100, .4, 1); }
      return a;
    }).filter(Boolean);
  }
  stats(a, i, slot, k, an, c, s) {
    const p = P(a.id), fit = posFit(p.positions, slot), g = i === this.us || this.us < 0 ? 0 : this.k, tr = traitsOf(p);
    const q = x => clamp(76 + (x * (.75 + .25 * fit) - 76) * 1.3 + g * 2 + (g ? this.close * 1.3 : 0) + this.boost[i], 5, 99), d = dutyOf(c, k, slot);
    Object.assign(a, {
      si: i, k, slot, gk: slot === "GK", ax: an.ax + d[2], az: an.az * (1 + d[3]), duty: d, run: d[4], shy: d[5], tr,
      pac: q(p.a[0]) + (tr.includes("Rapid") ? 3 : 0), sho: q(p.a[1]) + (tr.includes("Clinical") ? 3 : 0), pas: q(p.a[2]) + (tr.includes("Playmaker") ? 3 : 0),
      dri: q(p.a[3]) + (tr.includes("Trickster") ? 4 : 0), def: q(p.a[4]) + (tr.includes("Ball winner") ? 4 : 0), phy: q(p.a[5]), sta: q(p.a[6]) + (tr.includes("Engine") ? 10 : 0),
      hea: q(p.a[7]) + (tr.includes("Aerial") ? 5 : 0), keep: slot === "GK" ? q(p.a[8] * (p.positions[0] === "GK" ? 1 : .6)) + (tr.includes("Shot stopper") ? 3 : 0) : 10, ht: p.ht || 180,
      skill: 0, call: 0,
    });
    a.ma = 74 + (a.ht - 180) * .75 + (a.phy - 72) * .4; // weight in kilos, for collisions
    a.top = 5.5 + (a.pac - 40) * .034; // jog-run speed; sprint adds 30%
  }
  sync() { // pick up substitutions, reds and tactical changes made in the engine
    for (let i = 0; i < 2; i++) {
      this.build(i);
    }
    const b = this.ball; if (b.own && !this.all.includes(b.own)) b.own = null;
    if (this.taker && !this.all.includes(this.taker)) { const sp = this.taker.spot; this.taker = this.nearest(this.taker.si, b.x, b.z, true); this.taker.spot = sp; b.own = this.phase === "set" ? this.taker : b.own; }
    if (this.uc && !this.all.includes(this.uc)) this.uc = null;
    if (this.mode === "one" && this.lock && !this.ag[this.us].some(a => a.id === this.lock)) { this.mode = "watch"; this.say("Your player has left the pitch", "info"); }
  }
  say(text, kind, si) { this.log.push({ text, kind: kind || "info", si, min: this.min() }); }
  min() { return Math.min(this.half === 1 ? 45 : 90, Math.floor(this.clock) + 1); }
  R(a, d) { const r = this.m.sides[a.si].ratings; r[a.id] = clamp((r[a.id] == null ? 6.5 : r[a.id]) + d, 3, 10); }
  nm(a) { return P(a.id).name; }
  opp(i) { return this.ag[1 - i]; }
  nearest(i, x, z, nogk, skip) { let b = null, bd = 1e9; for (const a of this.ag[i]) { if ((nogk && a.gk) || a === skip) continue; const d = hyp(a.x - x, a.z - z); if (d < bd) { bd = d; b = a; } } return b; }
  gkOf(i) { return this.ag[i].find(a => a.gk) || null; }
  hands(a) { return a.gk && !a.feet && this.inBox(a.x, a.z, a.si); } // a keeper may not handle a pass from his own player
  inBox(x, z, i) { return x * this.dir[i] < -HL + BOX && Math.abs(z) < BOXW; } // penalty area team i defends

  // ------------------------------------------------------------ restarts
  restart(type, si, x, z, wait) {
    this.phase = "dead"; this.dt = wait == null ? 1.1 : wait; this.set = { type, si, x, z }; this.ball.shot = null; this.ball.off = null;
  }
  setup() {
    const { type, si, x, z } = this.set, b = this.ball; this.phase = "set"; this.setT = 0; this.live = true;
    // throw-ins, goal kicks and free kicks far from goal carry on without a cut: everyone runs into place
    const soft = !this.so && (type === "throw" || type === "goalkick" || (type === "fk" && hyp(this.dir[si] * HL - x, z) >= 32)), from = soft ? new Map(this.all.map(a => [a, [a.x, a.z, a.f, a.vx, a.vz, a.speed, a.state, a.t]])) : null; if (!soft) this.cut++;
    Object.assign(b, { x, y: 0, z, vx: 0, vy: 0, vz: 0, own: null, spin: 0, lift: 0, hc: 0 }); b.tried.clear(); this.poss = si; this.passer = null;
    for (const a of this.all) { a.state = "run"; a.vx = a.vz = a.speed = 0; a.skill = 0; a.call = 0; a.runT = 0; a.hold = 0; a.feet = false; const t = this.shape(a, type === "goalkick" ? 0 : x); a.x = t[0]; a.z = t[1]; }
    const d = this.dir[si]; let tk;
    if (type === "kickoff") {
      for (const a of this.all) { const dd = this.dir[a.si]; if (a.gk) { a.x = -dd * 48; a.z = 0; } else { a.x = -dd * lerp(33, 8, (clamp(a.ax, -1, 1.2) + 1) / 2.2); a.z = a.az * 25; if (a.si !== si && hyp(a.x, a.z) < 9.6) a.x = -dd * 10; } }
      tk = this.ag[si].filter(a => !a.gk).sort((p, q) => q.ax - p.ax)[0];
    } else if (type === "goalkick") tk = this.gkOf(si) || this.ag[si][0];
    else if (type === "corner" || type === "fk" || type === "pen") {
      const want = (C(this.m.sides[si].key).tk || {})[type === "corner" ? "ck" : type];
      tk = this.ag[si].find(a => a.id === want) || this.ag[si].filter(a => !a.gk).sort((p, q) => (type === "corner" ? q.pas - p.pas : q.sho + q.pas * .4 - p.sho - p.pas * .4))[0];
      if (type === "fk" && !want && x * d < 15) tk = this.nearest(si, x, z, true);
    } else tk = this.nearest(si, x, z, true);
    if (type === "corner") {
      const A = this.ag[si].filter(a => !a.gk && a !== tk).sort((p, q) => q.hea + q.ax * 10 - p.hea - p.ax * 10), D = this.opp(si).filter(a => !a.gk).sort((p, q) => q.hea - p.hea);
      const sp = [[5, -3], [7, 2.5], [9.5, -.5], [11, 5], [12, -6], [19, 0], [22, 9], [40, -8], [42, 8]];
      A.forEach((a, i) => { const s = sp[i] || [45, 0]; a.x = d * (HL - s[0]); a.z = s[1] + ru(-1, 1); });
      const dp = [[3.5, -3.4], [6, 2], [8.5, -.8], [10, 4.2], [11, -5], [2, 3], [16, 3], [20, -4], [24, 0], [40, 5]];
      D.forEach((a, i) => { const s = dp[i] || [30, 0]; a.x = d * (HL - s[0]); a.z = s[1] + ru(-.6, .6); });
    }
    if (type === "pen") for (const a of this.all) if (!a.gk && a !== tk) { a.x = d * (HL - 19 - rnd() * 5); a.z = ru(-14, 14); }
    if (type === "fk") {
      const dg = hyp(d * HL - x, z);
      if (dg < 32) { const ang = Math.atan2(-z, d * HL - x), w = this.opp(si).filter(a => !a.gk).sort((p, q) => hyp(p.x - x, p.z - z) - hyp(q.x - x, q.z - z)).slice(0, dg < 25 ? 4 : 2); w.forEach((a, i) => { const o = (i - (w.length - 1) / 2) * .62; a.x = x + Math.cos(ang) * 9.2 - Math.sin(ang) * o; a.z = z + Math.sin(ang) * 9.2 + Math.cos(ang) * o; a.hold = 9; }); }
    }
    for (let i = 0; i < 2; i++) { const g = this.gkOf(i); if (g && g !== tk) { g.x = -this.dir[i] * (type === "pen" ? HL - .3 : HL - 1.6); g.z = type === "pen" ? 0 : clamp(b.z * .08, -2, 2); } }
    const rad = type === "throw" ? 2.5 : 9.15;
    if (type !== "corner" && type !== "pen") for (const a of this.opp(si)) if (!a.gk && !a.hold) { const e = hyp(a.x - x, a.z - z); if (e < rad) { const u = e || 1; a.x = x + (a.x - x || -d) / u * rad; a.z = clamp(z + (a.z - z) / u * rad, -HW, HW); } }
    if (type === "kickoff") { const mate = this.nearest(si, 0, 0, true, tk); if (mate) { mate.x = -d * 1.5; mate.z = 5; } }
    const run = type === "pen" ? 1.6 : .6, ax = type === "corner" ? 0 : -d, az = type === "corner" ? Math.sign(z) * .7 : type === "throw" ? Math.sign(z) * .3 : 0;
    tk.x = x + ax * run; tk.z = z + az; if (type === "throw") tk.x = x;
    tk.f = Math.atan2(type === "corner" ? 0.001 : d, type === "corner" || type === "throw" ? -Math.sign(z) : 0);
    for (const a of this.all) if (a !== tk) a.f = Math.atan2(b.x - a.x, b.z - a.z);
    this.taker = tk; b.own = tk; tk.spot = [tk.x, tk.z, tk.f];
    if (soft) { this.live = false; for (const [a, v] of from) { a.x = v[0]; a.z = v[1]; a.f = v[2]; a.vx = v[3]; a.vz = v[4]; a.speed = v[5]; if (v[6] === "down" || v[6] === "slide" || v[6] === "dive" || v[6] === "fall") { a.state = v[6]; a.t = Math.min(v[7], .5); } } tk.state = "run"; }
    if (si === this.us && this.mode === "team") this.uc = tk; else if (this.mode === "team" && this.us >= 0) this.uc = this.nearest(this.us, b.x, b.z, true);
    else if (this.mode === "one") this.uc = this.ag[this.us].find(a => a.id === this.lock) || null;
    this.aiKick = type === "pen" ? 1.4 : type === "corner" || type === "fk" ? 1.1 : .55 + rnd() * .5;
  }
  userTakes() { return this.phase === "set" && this.live && this.taker && this.taker === this.uc && this.us >= 0; }

  // ------------------------------------------------------------ main step
  step(dt) {
    this.t += dt; const b = this.ball;
    if (this.phase === "half" || this.phase === "full" || this.phase === "sowait") return;
    if (this.phase === "dead" || this.phase === "goal") {
      this.dt -= dt; this.physics(dt, true);
      for (const a of this.all) this.coast(a, dt);
      if (this.dt <= 0) { if (this.so) return this.soNext(); if (this.endCheck()) return; this.setup(); }
      return;
    }
    if (this.phase === "set") {
      this.setT += dt; this.moveSet(dt);
      if (!this.live) {
        const k = this.taker, s = k.spot, L = hyp(s[0] - k.x, s[1] - k.z); b.x = this.set.x; b.z = this.set.z; b.y = 0;
        if (L < .35 || this.setT > 6) { this.live = true; this.setT = 0; k.vx = k.vz = 0; } else this.go(k, s[0], s[1], L > 3 ? 1.55 : .95, dt, false);
        this.inp.q.length = 0; return;
      }
      if (this.userTakes()) { this.userSet(); if (this.phase === "set" && this.setT > 12) this.aiSet(); }
      else if (this.setT > this.aiKick) this.aiSet();
      if (this.phase === "set" && this.taker) { b.x = this.set.x; b.z = this.set.z; b.y = this.set.type === "throw" ? 1.9 : 0; }
      this.inp.q.length = 0; return;
    }
    if (!this.so) {
      this.clock += dt * 45 / this.halfSecs; const st = this.stat[this.poss]; st.poss += dt; this.m.pacc[this.poss] += dt;
      this.m.minute = this.min();
      if (this.subMin.length && this.clock >= this.subMin[0]) { this.subMin.shift(); this.subsDue = true; }
      if (this.clock > this.half * 45 && this.endCheck()) return;
    }
    if (this.uc && this.us >= 0) this.ctrlT[this.uc.id] = (this.ctrlT[this.uc.id] || 0) + dt;
    if (this.uc && this.us >= 0 && this.mode === "team" && this.uc.state === "fall" && this.uc.t < 1.1 && !this.so) { const u = this.ag[this.us].filter(a => !a.gk && a.state === "run").sort((p, q) => this.defScore(p) - this.defScore(q))[0]; if (u) this.uc = u; } // while your man gets up, control moves to the next one
    this.control(dt);
    if (this.phase !== "play") return;
    this.offLine = [this.lastLine(0), this.lastLine(1)];
    this.assign();
    for (const a of this.all) this.act(a, dt);
    this.collide(dt); if (this.phase === "play") this.physics(dt); this.watchOff();
    if (this.so && this.phase === "play") { this.soT += dt; if (this.soT > 3.2 || (this.ball.own && this.ball.own.gk)) this.soEnd(false); }
  }
  endCheck() {
    if (this.so || this.clock < this.half * 45) return false;
    const b = this.ball, hot = this.phase === "play" && (Math.abs(b.x) > 30 || b.shot) && this.clock < this.half * 45 + 2.5;
    if (hot) return false;
    if (this.phase !== "play" && this.set && this.phase === "dead" && this.set.type === "pen") return false;
    this.phase = this.half === 1 ? "half" : "full"; this.say(this.half === 1 ? "Half-time" : "Full-time", "whistle"); return true;
  }
  secondHalf() { this.half = 2; this.clock = 45; this.restart("kickoff", 1 - this.kick, 0, 0, .05); }

  // ------------------------------------------------------------ user control
  control(dt) {
    if (this.us < 0 || this.mode === "watch") { this.uc = null; return; }
    const b = this.ball, I = this.inp;
    if (this.mode === "one") this.uc = this.ag[this.us].find(a => a.id === this.lock) || null;
    else {
      if (b.own && b.own.si === this.us && !b.own.gk) this.uc = b.own;
      else if (b.own && b.own.gk && b.own.si === this.us) this.uc = b.own;
      else if (!b.own && this.target && this.target.si === this.us && this.all.includes(this.target)) this.uc = this.target;
      else {
        this.swT = (this.swT || 0) - dt;
        const n = this.bestDef();
        if (!this.uc || this.uc.gk) { this.uc = n; this.swT = .8; }
        else if (this.swT <= 0 && n && n !== this.uc) { const d1 = hyp(this.uc.x - b.x, this.uc.z - b.z), d2 = hyp(n.x - b.x, n.z - b.z); if (d1 > d2 + 7 && !(I.press && d1 < 12)) { this.uc = n; this.swT = 1; } }
      }
    }
    const u = this.uc; this.next = null; if (!u) { I.q.length = 0; return; }
    if (this.mode === "team" && !(b.own && b.own.si === this.us)) { let bs = 1e9; for (const a of this.ag[this.us]) if (!a.gk && a !== u) { const v = this.defScore(a); if (v < bs) { bs = v; this.next = a; } } }
    const has = b.own === u;
    for (const e of I.q.splice(0)) {
      if (has) {
        const st = hyp(I.x, I.z) > .25 ? [I.x, I.z] : null;
        if (u.gk && (e.k === "shoot" || e.k === "lob" || e.k === "through")) { this.gkLong(u, null, st, e.k === "shoot" ? .35 + (e.p || 0) * .65 : (e.p || 0) * .45); break; }
        if (u.gk && e.k === "pass" && this.hands(u)) { this.gkThrow(u, this.aim(u, st, false), e.p); break; }
        if (e.k === "pass") this.pass(u, this.aim(u, st, false), "pass", e.p);
        else if (e.k === "through") this.pass(u, this.aim(u, st, true), "through", e.p);
        else if (e.k === "lob") this.pass(u, this.aim(u, st, false, true), "lob", e.p);
        else if (e.k === "shoot") this.shoot(u, st, e.p);
        else if (e.k === "skill") this.trick(u);
        break;
      }
      if (e.k === "switch" && this.mode === "team") { const c = this.next; if (c) { this.uc = c; this.swT = 2.2; this.target = null; } }
      else if (e.k === "slide") this.slide(u);
      else if (e.k === "tackle") this.tackle(u);
      else if (e.k === "call") { u.call = 2.5; }
      else if (["shoot", "pass", "through", "lob"].includes(e.k) && !b.own) { u.first = e; u.firstT = 1.1; }
    }
  }
  defScore(a) { const b = this.ball, d = this.dir[a.si]; return hyp(a.x - b.x - b.vx * .3, a.z - b.z - b.vz * .3) + (a.x * d > b.x * d ? 4 : 0); }
  bestDef() { return this.ag[this.us].filter(a => !a.gk).sort((p, q) => this.defScore(p) - this.defScore(q))[0] || null; }
  /* Who does a pass go to? Mostly the stick direction, then distance and openness. */
  aim(u, st, through, far) {
    const dx = st ? st[0] : Math.sin(u.f), dz = st ? st[1] : Math.cos(u.f), base = Math.atan2(dx, dz); let best = null, bs = -1e9;
    for (const a of this.ag[u.si]) {
      if (a === u) continue;
      const x = a.x - u.x, z = a.z - u.z, d = hyp(x, z); if (d < 2.5) continue;
      const an = Math.abs(angDiff(base, Math.atan2(x, z))); const op = this.open(a);
      let s = -an * 3.4 - Math.abs(d - (far ? 26 : through ? 18 : 13)) * (far ? .03 : .045) + Math.min(op, 6) * .1 - (a.gk ? 1.2 : 0);
      if (through) s += a.x * this.dir[u.si] > u.x * this.dir[u.si] ? .6 : -.8;
      if (an > 1.3) s -= 3;
      if (s > bs) { bs = s; best = a; }
    }
    return best;
  }
  trick(u) { if (u.skill > 0 || u.skCd > 0) return; u.skill = .55; u.skCd = 1.6 - u.dri * .008; u.trick = rnd() < .5 ? 1 : 2; }

  // ------------------------------------------------------------ helpers
  open(a) { let m = 99; for (const o of this.opp(a.si)) { const d = hyp(o.x - a.x, o.z - a.z); if (d < m) m = d; } return m; }
  lastLine(i) { // x (in team i's attacking direction) of the second-last defender facing team i
    const d = this.dir[i]; let a = -99, b = -99; for (const o of this.opp(i)) { const v = o.x * d; if (v > a) { b = a; a = v; } else if (v > b) b = v; } return b;
  }
  laneRisk(p, tx, tz, si, spd, nogk) { // 0 clear .. 1+ blocked
    let r = 0; const x = tx - p.x, z = tz - p.z, L = hyp(x, z) || 1, ux = x / L, uz = z / L;
    for (const o of this.opp(si)) { if (nogk && o.gk) continue; const ox = o.x - p.x, oz = o.z - p.z, al = ox * ux + oz * uz; if (al < .25 || al > L + 1) continue; const off = Math.abs(ox * uz - oz * ux), reach = .9 + al / (spd || 16) * 4.2; if (off < reach) r = Math.max(r, 1 - off / reach); }
    return r;
  }
  xg(a) { const d = this.dir[a.si], gx = d * HL - a.x, dist = hyp(gx, a.z), ang = Math.abs(Math.atan2(GW * 2 * Math.abs(gx), gx * gx + a.z * a.z - GW * GW)); let v = Math.exp(-dist / 9.5) * 1.25 * clamp(ang / .75, .1, 1.15); if (ang < 0) v = 0; return clamp(v, 0, .8); }
  pressure(a) { const d = this.open(a); return clamp(1 - (d - .8) / 3, 0, 1); }

  // ------------------------------------------------------------ kicks
  release(a) { const b = this.ball; b.own = null; b.last = a; b.tried = new Set([a]); b.kt = 0; a.kt = 0; a.think = .35; a.skill = 0; this.phase = "play"; this.taker = null; for (const x of this.all) x.hold = 0; b.spin = b.lift = 0; b.hc = 0; b.heavy = null; this.sfx = "kick"; }
  pass(a, t, type, pw) {
    const b = this.ball; if (b.own !== a) return; const d = this.dir[a.si], set = this.phase === "set" ? this.set.type : null;
    let tx, tz;
    if (t) {
      const L = hyp(t.x - a.x, t.z - a.z), ve = 6.2 + (pw || 0) * 4, tt = type === "lob" ? clamp(L / 15.5, .8, 2.3) : L * 2 / (rollSpeed(L, ve) + ve);
      if (type === "through") { const go = clamp(5 + L * .28 + (pw || 0) * 7, 5, 15); tx = t.x + d * go; tz = t.z * .9 + t.vz * .5; if (d * tx > HL - 5) tx = d * (HL - 5); t.runT = 2; t.runZ = tz; }
      else { tx = t.x + clamp(t.vx * tt * .8, -7, 7); tz = t.z + clamp(t.vz * tt * .8, -7, 7); }
    } else { const L = 14 + (pw || 0) * 12; tx = a.x + Math.sin(a.f) * L; tz = a.z + Math.cos(a.f) * L; }
    tx = clamp(tx, -HL + .5, HL - .5); tz = clamp(tz, -HW + .7, HW - .7);
    const x = tx - b.x, z = tz - b.z, L = hyp(x, z) || 1, pr = set ? 0 : this.pressure(a), g = a.si !== this.us && this.us >= 0 ? -this.k * .07 : 0;
    const err = gauss(0, (.012 + (100 - a.pas) * .0016) * (1 + pr * .9 + g) * (type === "lob" ? 1.25 : 1)), an = Math.atan2(x, z) + err;
    this.markOff(a); this.release(a); a.big = type === "lob" || set === "goalkick"; a.f = Math.atan2(x, z);
    const ex = b.x + Math.sin(an) * L, ez = b.z + Math.cos(an) * L;
    if (set === "throw") { b.y = 1.9; launch(b, ex, L > 12 ? 1.2 : .3, ez, clamp(L / 13, .5, 1.3)); }
    else if (type === "lob") { b.y = .15; b.lift = 1.4; const box = ex * d > 36 && Math.abs(ez) < 14; launch(b, ex, box ? 1.55 : .2, ez, clamp(L / (box ? 17 : 15.5), .8, 2.3)); }
    else { const v = clamp(rollSpeed(L, type === "through" ? 4.6 + (pw || 0) * 1.5 : 6.2 + (pw || 0) * 4) + gauss(0, .35), 6, 27); b.vx = Math.sin(an) * v; b.vz = Math.cos(an) * v; b.vy = v > 19 ? .9 : 0; }
    for (const o of this.opp(a.si)) { const e = hyp(o.x - a.x, o.z - a.z); if (e < 2.4 && Math.abs(angDiff(an, Math.atan2(o.x - a.x, o.z - a.z))) * e > .55) b.tried.add(o); } // the passer plays it past a man beside him
    this.target = t || null; b.kind = type; this.passer = a; this.stat[a.si].pass++; if (set) b.off = set === "throw" || set === "corner" || set === "goalkick" ? null : b.off;
  }
  /* Offside is judged the moment a team-mate plays the ball: beyond the second-last defender, the ball and halfway. Level is onside. */
  markOff(a) {
    const b = this.ball, d = this.dir[a.si]; b.off = null; if (!this.offs || this.so) return;
    const line = Math.max(this.lastLine(a.si), b.x * d, 0), m = this.ag[a.si].filter(o => o !== a && o.x * d > line + .12);
    if (m.length) b.off = new Map(m.map(o => [o, { line: line * d, x: o.x, z: o.z }]));
  }
  /* The flag also goes up when an offside man goes for the ball without touching it, unless an onside team-mate gets there first. */
  watchOff() {
    const b = this.ball; if (!b.off || b.own || b.kt < .12 || this.phase !== "play") return;
    for (const a of b.off.keys()) {
      const L = hyp(a.x - b.x, a.z - b.z); if (L > 1.9 || b.y > 2.6 || (this.target !== a && this.chase[a.si] !== a)) continue;
      if (this.ag[a.si].some(o => o !== a && !b.off.has(o) && hyp(o.x - b.x, o.z - b.z) < L)) continue; this.isOff(a); return;
    }
  }
  shoot(a, st, pw) {
    const b = this.ball; if (b.own !== a) return; const d = this.dir[a.si], set = this.phase === "set" ? this.set.type : null, gk = this.gkOf(1 - a.si); pw = pw == null ? .5 : clamp(pw, 0, 1);
    const dist = hyp(d * HL - b.x, b.z); let az, ay = .25 + pw * pw * 2.2;
    if (st) az = clamp(st[1] * 3.3, -3.25, 3.25); else az = (gk && gk.z > .2 ? -1 : gk && gk.z < -.2 ? 1 : rnd() < .5 ? 1 : -1) * ru(2, 3);
    if (set === "fk") ay = Math.max(ay, 1.2);
    const pr = set ? 0 : this.pressure(a), g = this.foe(a) ? -this.k * .08 : this.hk * .13, far = a.tr.includes("Long shots") && dist > 20 ? .7 : 1, db = set && a.tr.includes("Dead ball") ? .65 : 1;
    const q = (1.75 - a.sho * .0115) * (1 + pr * .55 + g) * far * db * (set === "pen" ? .42 : 1), body = Math.abs(angDiff(a.f, Math.atan2(d * HL - a.x, az - a.z)));
    const ez = gauss(0, (.42 + dist * .075) * q * (1 + body * .22)), ey = gauss(0, (.2 + dist * .036) * q * (1 + Math.max(0, pw - .82) * 4));
    const tz = az + ez, ty = Math.max(.1, ay + Math.abs(ey) * (rnd() < .68 ? 1 : -1)), v = clamp(20 + pw * 11 + (a.sho - 70) * .08 + (a.phy - 70) * .03, 17, 34);
    const x = d * HL - b.x, z = tz - b.z, L = hyp(x, z), T = L / (v * .93);
    if (set === "pen") b.off = null; else this.markOff(a); this.release(a); a.big = true; a.f = Math.atan2(x, z);
    b.y = Math.max(b.y, .15); if (Math.abs(b.z) > 3 && dist > 13) b.spin = -Math.sign(z) * d * ru(0, 5.5) * (a.sho / 85); b.lift = pw > .6 && dist > 18 ? -ru(0, 2.5) : 0; launch(b, d * HL, ty, tz, T); b.kind = "shot"; b.shot = { a, si: a.si, t: 0, tz, ty, dist };
    this.m.sides[a.si].shots++; this.target = null; this.sfx = "shot";
    for (const o of this.opp(a.si)) if (o.gk) { o.react = Math.max(.04, .3 - o.keep * .0024 + gauss(0, .03) - (this.foe(o) ? this.hk * .025 : 0)); o.guess = set === "pen" ? (rnd() < .5 + (o.keep - 75) * .006 ? Math.sign(tz) * 2.3 : [-2.3, 0, 2.3][ri(0, 2)]) : null; }
  }
  header(a, atGoal, tx, tz, clear) {
    const b = this.ball, d = this.dir[a.si]; b.last = a; b.tried = new Set([a]); b.kt = 0; a.kt = 0; a.state = "jump"; a.t = .5; this.sfx = "kick"; this.markOff(a);
    if (atGoal) { const dist = hyp(d * HL - b.x, b.z), q = 1.9 - a.hea * .012, z = ru(-2.8, 2.8) + gauss(0, .25 + dist * .1 * q), y = Math.max(.2, 1.1 + gauss(0, .3 + dist * .07 * q)), v = 13 + a.hea * .05, T = hyp(d * HL - b.x, z - b.z) / v; b.spin = b.lift = 0; launch(b, d * HL, y, z, T); b.kind = "shot"; b.shot = { a, si: a.si, t: 0, tz: z, ty: y, dist, head: 1 }; this.m.sides[a.si].shots++; this.target = null; for (const o of this.opp(a.si)) if (o.gk) { o.react = .24 - o.keep * .001; o.guess = null; } }
    else { // a clearance goes high and long, a pass is nodded down to the man's feet
      const L = hyp(tx - b.x, tz - b.z) || 1, er = (1.35 - a.hea * .009) * L * .16, far = clear === true; b.spin = b.lift = 0; b.hc = (b.hc || 0) + 1;
      launch(b, tx + gauss(0, er), far ? .3 : .1, tz + gauss(0, er), far ? clamp(L / 13, 1, 1.7) : clamp(L / 12, .42, .95)); b.kind = "head"; b.shot = null; this.target = null; this.passer = a; }
  }

  // ------------------------------------------------------------ challenges
  beat(o, a, base, behind) {
    const g = this.foe(o) ? this.kq * .06 : this.foe(a) ? -this.kq * .05 : 0;
    return clamp(base + (o.def - a.dri) * .0085 + (o.phy - a.phy) * .003 - (behind ? .16 : 0) - (a.skill > 0 ? .3 : 0) - (a === this.uc && this.us >= 0 ? .12 * this.perk : 0) + (o === this.uc && this.us >= 0 ? .08 * this.perk : 0) + g, .06, .9);
  }
  tackle(o) {
    const b = this.ball, a = b.own; if (o.cd > 0 || o.state !== "run") return; o.kt = .1; o.big = false;
    if (!a || a.si === o.si) { o.cd = .25; return; }
    const d = hyp(o.x - b.x, o.z - b.z); if (d > 1.65) { o.cd = .35; return; }
    if (this.hands(a)) return;
    const behind = Math.abs(angDiff(a.f, Math.atan2(a.x - o.x, a.z - o.z))) < .9; o.cd = .75;
    if (rnd() < this.beat(o, a, .42, behind)) this.win(o, a, .68);
    else { const L = hyp(a.x - o.x, a.z - o.z) || 1; this.knock(a, (a.x - o.x) / L, (a.z - o.z) / L, .5 + rnd() * .5, o); this.knock(o, a.vx * .06, a.vz * .06, 1); o.stum = Math.max(o.stum || 0, .4); o.vx *= .55; o.vz *= .55; if (rnd() < (behind ? .2 : .07)) this.foul(o, a, behind ? .28 : .1); }
  }
  win(o, a, clean) {
    const b = this.ball; this.stat[o.si].tack++; this.R(o, .06); this.R(a, -.03); a.cd = .5; a.think = .5; this.sfx = "kick"; b.last = o; b.shot = null; this.passer = null; b.off = null; this.target = null;
    const dx = a.x - o.x, dz = a.z - o.z, L = hyp(dx, dz) || 1, nx = dx / L, nz = dz / L, rv = Math.max(0, (o.vx - a.vx) * nx + (o.vz - a.vz) * nz), sl = o.state === "slide";
    if (b.own === a) b.own = null; if (sl && rnd() < .62) { this.knock(a, nx, nz, .8, o); this.fall(a, nx, nz); } else this.knock(a, nx, nz, .7 + rv * .32 + Math.max(0, o.phy - a.phy) * .03 + rnd() * .7, o); if (!sl) this.knock(o, -nx, -nz, .5 + rv * .15); this.sfx = "tackle"; this.divot(b.x, b.z, o.vx, o.vz, sl ? 8 : 4);
    if (rnd() < clean) { b.own = o; o.think = .3; o.got = this.t; o.wait = 1.2; o.feet = false; b.hc = 0; this.poss = o.si; }
    else { b.own = null; b.kt = 0; b.tried = new Set([a]); const t = Math.atan2(o.vx, o.vz) + gauss(0, .7), v = ru(4, 8); this.markOff(o); b.vx = Math.sin(t) * v; b.vz = Math.cos(t) * v; b.vy = 1; b.kind = "loose"; }
  }
  slide(o) { if (o.state !== "run" || o.cd > 0) return; o.state = "slide"; o.t = .75; o.cd = 1.3; o.hit = false; const b = this.ball, dx = b.x + b.vx * .15 - o.x, dz = b.z + b.vz * .15 - o.z, L = hyp(dx, dz) || 1; if (L < 6) o.f = Math.atan2(dx, dz); const v = Math.max(8, o.speed * 1.15); o.vx = Math.sin(o.f) * v; o.vz = Math.cos(o.f) * v; }
  slideHit(o) {
    const b = this.ball, a = b.own; if (o.hit) return;
    const db = hyp(o.x + Math.sin(o.f) * .7 - b.x, o.z + Math.cos(o.f) * .7 - b.z);
    if (!a) { if (db < 1 && b.y < .8) { o.hit = true; b.last = o; b.vx = Math.sin(o.f) * 9 + ru(-2, 2); b.vz = Math.cos(o.f) * 9 + ru(-2, 2); b.vy = 1.5; b.kt = 0; b.tried = new Set([o]); b.kind = "loose"; if (b.shot) this.R(o, .1); b.shot = null; this.target = null; b.off = null; } return; }
    if (a.si === o.si || this.hands(a)) return;
    const da = hyp(o.x + Math.sin(o.f) * .5 - a.x, o.z + Math.cos(o.f) * .5 - a.z); if (db > 1.15 && da > .95) return;
    o.hit = true; const behind = Math.abs(angDiff(a.f, o.f)) < .8;
    if (db <= 1.15 && rnd() < this.beat(o, a, .66, behind)) this.win(o, a, .25);
    else if (da < 1.4 && rnd() < (behind ? .85 : .55)) this.foul(o, a, behind ? .55 : .3, behind ? .06 : .015);
  }
  foul(o, a, yel, red) {
    const b = this.ball, side = this.m.sides[o.si], n = P(o.id).name; this.stat[o.si].fouls++; { const L = hyp(a.x - o.x, a.z - o.z) || 1; if (a.state === "run") a.vx += (a.x - o.x) / L * 1.2, a.vz += (a.z - o.z) / L * 1.2; this.fall(a, (a.x - o.x) / L, (a.z - o.z) / L); this.bump = 3; } this.R(o, -.08); this.sfx = "whistle";
    const pen = this.inBox(b.x, b.z, o.si);
    let txt = `Foul by ${n}`;
    if (rnd() < (red || 0)) { txt = `Red card! ${n} is sent off`; this.red(o, 3); this.say(txt, "red", o.si); }
    else if (rnd() < yel) {
      if (side.yel.includes(o.id)) { txt = `Second yellow! ${n} is off`; this.red(o, 1); this.say(txt, "red", o.si); }
      else { side.yel.push(o.id); this.R(o, -.2); ev(this.m, "yellow", o.si, `Yellow card: ${n}.`); this.say(`Yellow card for ${n}`, "yellow", o.si); }
    } else this.say(pen ? "Penalty!" : txt, pen ? "pen" : "foul", o.si);
    if (rnd() < .025 && !this.so) this.hurt(a);
    if (pen) { if (rnd() < 1) this.restart("pen", a.si, this.dir[a.si] * (HL - 11), 0, 1.8); }
    else this.restart("fk", a.si, clamp(b.x, -HL + 1, HL - 1), clamp(b.z, -HW + 1, HW - 1), 1.3);
  }
  red(o, n) { const s = this.m.sides[o.si], p = P(o.id); p.season.red++; p.susp = Math.max(p.susp, n); s.reds++; this.R(o, -1.5); this.m.minute = this.min(); ev(this.m, "red", o.si, `${p.name} is sent off.`); removeP(this.m, s, o.id); this.ag[o.si] = this.ag[o.si].filter(x => x !== o); if (this.uc === o) this.uc = null; if (o.id === this.lock && this.mode === "one") this.mode = "watch"; }
  hurt(a) {
    const s = this.m.sides[a.si], p = P(a.id), idx = s.on.findIndex(x => x[1] === a.id); if (idx < 0) return; const [nmI, w] = rc(INJ.slice(0, 6)); this.m.minute = this.min();
    p.injury = Math.max(1, w + ri(-1, 2)); p.injName = nmI; ev(this.m, "injury", a.si, `${p.name} is injured (${nmI}).`); this.say(`${p.name} is injured and can't continue`, "injury", a.si);
    removeP(this.m, s, a.id); if (s.subs < 5) { const sb = bestBench(s, a.slot); if (sb) { substitute(this.m, a.si, null, sb); this.say(`${P(sb).name} comes on`, "sub", a.si); } }
    this.sync();
  }

  // ------------------------------------------------------------ team shape
  shape(a, bx) {
    const b = this.ball, d = this.dir[a.si], t = this.m.sides[a.si].tactic, pos = this.poss === a.si, bp = (bx == null ? b.x : bx) * d;
    if (a.gk) {
      const gx = -d * HL, dx = b.x - gx, L = hyp(dx, b.z) || 1; let out = clamp(L * .085, .7, a.duty[2] ? 11 : 6); if (L < 13 && b.own && b.own.si !== a.si) out = clamp(L * .38, 1.2, 4.5);
      return [gx + dx / L * out, clamp(b.z / L * out, -GW, GW)];
    }
    const gk0 = pos && t.t < 1 && ((b.own && b.own.gk && b.own.si === a.si) || (this.set && this.set.type === "goalkick" && this.set.si === a.si && this.phase !== "play"));
    if (gk0 && /B$|DM/.test(a.slot)) { // the back line opens up so the keeper has short options
      const q = a.slot === "CB" ? [Math.abs(a.az) < .15 ? 19 : 12.5, Math.abs(a.az) < .15 ? 0 : Math.sign(a.az) * 15] : a.slot === "DM" ? [29, a.az * 14] : [a.ax > -.4 ? 33 : 24, Math.sign(a.az) * 28];
      return [(-HL + q[0]) * d, q[1]];
    }
    const c = bp * (pos ? .62 : .56) + (pos ? 9.5 : -7) + t.m * 2.2 + (t.l || 0) * 3.2, len = pos ? 24.5 : 17.5;
    let x = c + a.ax * len; x = Math.max(x, -HL + (pos ? 9 : 6.5)); if (a.ax > .3 && !pos) x = Math.max(x, bp - 26 + a.ax * 8);
    const w = pos ? 27 + t.w * 4 : 19 + t.w * 1.5; let z = a.az * w + b.z * (pos ? .14 : .32);
    return [clamp(x, -HL + 2, HL - 4) * d, clamp(z, -HW + 1.5, HW - 1.5)];
  }
  /* Decide who presses, who covers and who chases loose balls. */
  assign() {
    const b = this.ball, own = b.own; this.press = [null, null]; this.cover = [null, null]; this.chase = [null, null];
    for (let i = 0; i < 2; i++) {
      const A = this.ag[i].filter(a => !a.gk && a.state === "run");
      if (own && own.si !== i) {
        const d = this.dir[i], s = A.map(a => [a, hyp(a.x - b.x, a.z - b.z) + (a.x * d > b.x * d + 1 ? 3.5 : 0) - (a.slot === "DM" ? .6 : 0)]).sort((p, q) => p[1] - q[1]);
        this.press[i] = s[0] && s[0][0]; this.cover[i] = s[1] && s[1][0];
      } else if (!own) {
        let best = null, bt = 1e9; for (const a of this.ag[i]) { if (a.gk && !(this.inBox(b.x + b.vx * .6, b.z + b.vz * .6, i))) continue; if (b.last && b.last.si !== i && b.kt < .32 && b.kind !== "loose") continue; if (a.state !== "run") continue; const t = this.reach(a); if (t < bt) { bt = t; best = a; } }
        this.chase[i] = this.target && this.target.si === i && this.all.includes(this.target) && this.reach(this.target) < bt + .7 ? this.target : best;
      }
    }
  }
  /* Where the free ball will be over the next three seconds, in steps of a tenth. */
  track() {
    const b = this.ball; if (this.pathT === this.t && this.path) return this.path; const c = { x: b.x, y: b.y, z: b.z, vx: b.vx, vy: b.vy, vz: b.vz, spin: b.spin, lift: b.lift }, out = [[c.x, c.y, c.z]];
    for (let i = 0; i < 32; i++) { for (let k = 0; k < 3; k++) ballStep(c, 1 / 30); out.push([c.x, c.y, c.z]); } this.pathT = this.t; return this.path = out;
  }
  reach(a) { // time for a to meet the ball at a height he can play it
    const p = this.track(), hi = a.gk ? 2.5 : 1.9; for (let i = 1; i < p.length; i++) if (p[i][1] < hi && hyp(a.x - p[i][0], a.z - p[i][2]) < .7 + a.top * 1.2 * i * .1) return i * .1; const e = p[p.length - 1]; return 3.3 + hyp(a.x - e[0], a.z - e[2]) * .1;
  }
  meet(a) { const p = this.track(), e = p[Math.min(p.length - 1, Math.round(this.reach(a) * 10))]; return [clamp(e[0], -HL - 1, HL + 1), clamp(e[2], -HW - 1, HW + 1)]; }

  // ------------------------------------------------------------ one agent, one step
  coast(a, dt) {
    this.sway(a, dt); if (a.state !== "run") { a.t -= dt; if (a.state !== "cele" && a.t <= 0) this.rise(a); else if (a.t <= 0) a.state = "run"; }
    if (this.phase === "goal" && this.cele && a.si === this.cele.si && !a.gk) {
      const s = this.cele.a; if (a === s) { const tx = this.dir[a.si] * (HL - 5), tz = Math.sign(a.z || 1) * (HW - 5); if (hyp(tx - a.x, tz - a.z) > 3 && this.dt > 1.9) { this.go(a, tx, tz, .9, dt); return; } a.state = "cele"; a.t = .2; a.f = 0; }
      else if (hyp(s.x - a.x, s.z - a.z) > 2.4) { this.go(a, s.x, s.z, .95, dt); return; } else { a.state = "cele"; a.t = .2; a.f = Math.atan2(s.x - a.x, s.z - a.z); }
    }
    if (a.state === "run") { a.eye = null; this.drive(a, a.vx * .8, a.vz * .8, dt, false); return; } const k = Math.exp(-2.6 * dt); a.vx *= k; a.vz *= k; a.x += a.vx * dt; a.z += a.vz * dt; a.speed = hyp(a.vx, a.vz); a.kt += dt;
  }
  moveSet(dt) {
    for (const a of this.all) {
      this.sway(a, dt); a.eye = Math.atan2(this.set.x - a.x, this.set.z - a.z); if (a.state !== "run") { a.t -= dt; a.kt += dt; this.rise(a); continue; }
      if (a === this.taker) { if (!this.live) continue; const k = 1 - Math.exp(-10 * dt); a.kt += dt; a.x += (a.spot[0] - a.x) * k; a.z += (a.spot[1] - a.z) * k; if (a !== this.uc) a.f += angDiff(a.f, a.spot[2]) * k; a.vx = a.vz = a.speed = 0; continue; }
      if (this.set.type === "corner" || this.set.type === "pen" || this.set.type === "kickoff" || a.hold) { a.speed = 0; continue; }
      if (a === this.uc && hyp(this.inp.x, this.inp.z) > .2) { this.go(a, a.x + this.inp.x * 5, a.z + this.inp.z * 5, .8, dt); continue; }
      const t = this.shape(a), R = this.set.type === "throw" ? 3 : 9.3; if (a.si !== this.set.si && hyp(t[0] - this.set.x, t[1] - this.set.z) < R) { const e = hyp(a.x - this.set.x, a.z - this.set.z) || 1; if (e < R - .2 && !a.gk) this.go(a, this.set.x + (a.x - this.set.x) / e * R, clamp(this.set.z + (a.z - this.set.z) / e * R, -HW, HW), .8, dt); else this.halt(a, dt); continue; }
      const L = hyp(t[0] - a.x, t[1] - a.z); if (L > 1.2) this.go(a, t[0], t[1], L > 8 ? .95 : .6, dt); else this.halt(a, dt);
    }
  }
  /* Boots grip the turf only so well: a man needs a few strides to reach top speed, digs in to stop and slows to turn. */
  drive(a, wx, wz, dt, me) {
    const sh = this.foe(a) ? 1 + this.hk * .09 : 1, s = hyp(a.vx, a.vz), K = me ? 13 : 9 * sh, ax = (wx - a.vx) * K, az = (wz - a.vz) * K, pc = .82 + a.pac * .0024; let hx, hz;
    if (s > .5) { hx = a.vx / s; hz = a.vz / s; } else { const l = hyp(ax, az) || 1; hx = ax / l; hz = az / l; }
    const stum = a.stum > 0 ? .45 : 1, fast = clamp(s / (a.top * 1.35), 0, 1); let al = ax * hx + az * hz, la = ax * -hz + az * hx;
    al = clamp(al, -(me ? 19 : 13 * sh) * stum, (me ? 14 : 10.5 * sh) * pc * stum * (1 - .72 * fast)); const lm = (me ? 18 : 12.5 * sh) * stum * (.9 + a.dri * .0014); la = clamp(la, -lm, lm);
    a.vx += (hx * al - hz * la) * dt; a.vz += (hz * al + hx * la) * dt; a.x = clamp(a.x + a.vx * dt, -HL - 3, HL + 3); a.z = clamp(a.z + a.vz * dt, -HW - 3, HW + 3); a.speed = hyp(a.vx, a.vz); a.kt += dt;
    // square up to the ball at low speed, otherwise face the way he runs
    let f = null, w = 11; if (a.speed > .5) f = Math.atan2(a.vx, a.vz); if (a.eye != null && a.speed < 3.3 && this.ball.own !== a) { const q = a.eye; if (f == null || a.speed < 2.6 || Math.abs(angDiff(q, f)) < 2.2) { f = q; w = 7; } }
    if (f != null) { const t = angDiff(a.f, f) * (1 - Math.exp((me ? -16 : -w) * dt)), lim = 11 * dt; a.f += clamp(t, -lim, lim); }
  }
  halt(a, dt) { this.drive(a, 0, 0, dt, a === this.uc && this.us >= 0); }
  go(a, tx, tz, eff, dt, stop) { // steer towards a point; eff 0..1 jog, >1 sprint
    const dx = tx - a.x, dz = tz - a.z, L = hyp(dx, dz), me = a === this.uc && this.us >= 0; let v = a.top * (eff > 1 ? 1 + (eff - 1) * (.35 + a.st * .65) : eff) * (.86 + .14 * a.st) * (a.stum > 0 ? .72 : 1);
    if (stop !== false) { v = Math.min(v, Math.sqrt(13 * L), L * 3.2); if (L < (a.speed < .4 ? .8 : .25) && eff < 1.15) v = 0; }
    const ux = L > .01 ? dx / L : 0, uz = L > .01 ? dz / L : 0; this.drive(a, ux * v, uz * v, dt, me);
    if (eff > 1.05) a.st = Math.max(.25, a.st - dt * 45 / this.halfSecs * .0125 * (me ? .6 : 1) * (1.7 - a.sta * .009)); else a.st = Math.min(1, a.st + dt * 45 / this.halfSecs * .0009);
  }

  // ------------------------------------------------------------ body contact
  /* A blow of dv metres per second. The body tips and rights itself; past what his strength and balance can take, he stumbles or goes over. */
  knock(a, nx, nz, dv, o) {
    a.vx += nx * dv; a.vz += nz * dv; a.hx = (a.hx || 0) + nx * dv * 1.5; a.hz = (a.hz || 0) + nz * dv * 1.5; if (a.state !== "run") return 0;
    const pw = dv * (1.72 - a.phy * .009) * (a.speed > 6 ? 1.15 : 1); if (o && dv > 1.1) { this.sfx = this.sfx || "thud"; this.bump = Math.max(this.bump || 0, dv); }
    if (pw > 4.4 && !a.gk) { this.fall(a, nx, nz); return 2; } if (pw > 1.25) { a.stum = Math.max(a.stum || 0, .22 + pw * .1); return 1; } return 0;
  }
  /* Off his feet: he keeps his momentum, tumbles, slides and has to get up again. */
  fall(a, nx, nz) {
    const b = this.ball; if (a.state === "fall") return; const s = hyp(a.vx, a.vz), wx = nx * 2.2 + a.vx * .55, wz = nz * 2.2 + a.vz * .55; a.state = "fall"; a.t = 1.3; a.dv = Math.atan2(wx, wz); a.dy = s > 5 ? (rnd() < .5 ? 1 : -1) : 0; a.skill = 0; a.stum = 0; this.divot(a.x, a.z, a.vx, a.vz, 7);
    if (b.own === a) { b.own = null; b.last = a; b.off = null; b.kt = 0; b.tried = new Set([a]); b.kind = "loose"; b.shot = null; this.target = null; this.passer = null; b.vx = a.vx * .7 + ru(-1.5, 1.5); b.vz = a.vz * .7 + ru(-1.5, 1.5); b.vy = .6; }
  }
  divot(x, z, vx, vz, n) { (this.divots = this.divots || []).push([x, z, vx, vz, n]); if (this.divots.length > 8) this.divots.shift(); }
  sway(a, dt) { // the spring that brings a jolted body upright again
    if (!a.hx && !a.hz && !a.bx && !a.bz) return; a.bx = a.bx || 0; a.bz = a.bz || 0; a.hx = (a.hx || 0) + (-95 * a.bx - 9.5 * (a.hx || 0)) * dt; a.hz = (a.hz || 0) + (-95 * a.bz - 9.5 * (a.hz || 0)) * dt; a.bx = clamp(a.bx + a.hx * dt, -.7, .7); a.bz = clamp(a.bz + a.hz * dt, -.7, .7);
    if (Math.abs(a.bx) + Math.abs(a.bz) + Math.abs(a.hx) + Math.abs(a.hz) < .004) a.bx = a.bz = a.hx = a.hz = 0;
  }
  /* Nobody runs through anybody. Bodies meet with their weight and speed, share the momentum and shove each other off line. */
  collide(dt) {
    const A = this.all, b = this.ball, play = this.phase === "play" && !this.so;
    for (const a of A) { this.sway(a, dt); if (a.stum > 0) a.stum -= dt; }
    for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) {
      const p = A[i], q = A[j]; let x = q.x - p.x, z = q.z - p.z; if (x > 1 || x < -1 || z > 1 || z < -1) continue; const low = p.state !== "run" && p.state !== "jump" || q.state !== "run" && q.state !== "jump", R = low ? .5 : .66; let L = hyp(x, z); if (L >= R) continue; if (L < .01) { x = .01; L = .01; }
      const nx = x / L, nz = z / L, mp = p.ma, mq = q.ma, M = mp + mq, over = (R - L) * (low ? .15 : .5), fp = p.gk && b.own === p ? 0 : mq / M, fq = q.gk && b.own === q ? 0 : mp / M;
      p.x -= nx * over * fp; p.z -= nz * over * fp; q.x += nx * over * fq; q.z += nz * over * fq; if (low || !play) continue;
      const vn = (q.vx - p.vx) * nx + (q.vz - p.vz) * nz; if (vn > -.35) continue; const duel = b.own === p || b.own === q || (!b.own && this.chase && (this.chase[p.si] === p || this.chase[q.si] === q)), J = -(duel ? 1.12 : .5) * vn; // away from the ball men check their stride
      if (p.si === q.si) { p.vx -= nx * J * fp * .6; p.vz -= nz * J * fp * .6; q.vx += nx * J * fq * .6; q.vz += nz * J * fq * .6; continue; }
      const own = b.own, first = this.t - (p.hitT && p.hitT.get(q) || -9) > .5; if (first) (p.hitT = p.hitT || new WeakMap()).set(q, this.t); const dp = J * fp, dq = J * fq, k = first ? 1 : .25;
      const e1 = this.knock(p, -nx, -nz, dp * k, q), e2 = this.knock(q, nx, nz, dq * k, p); if (!first) continue;
      // a barge on the man with the ball can jolt it loose; from behind it is a free kick
      for (const [v, o, e, hit] of [[p, q, e1, dp], [q, p, e2, dq]]) if (own === v && !v.gk) {
        const back = Math.abs(angDiff(v.f, Math.atan2(v.x - o.x, v.z - o.z))) < .75, fast = o.vx * (v.x - o.x) + o.vz * (v.z - o.z) > 0; if (e === 2 && back && fast && rnd() < .7) { this.foul(o, v, .12); return; }
        if (e === 1 && hit > 1.7 && rnd() < .16 + (o.phy - v.phy) * .006 - (v === this.uc && this.us >= 0 ? .08 : 0)) this.loose(v);
      }
    }
  }
  rise(a) { if (a.t > 0) return; a.state = a.state === "slide" || a.state === "dive" || a.state === "fall" ? "down" : "run"; if (a.state === "down") a.t = .45; a.speed = hyp(a.vx, a.vz); }
  act(a, dt) {
    const b = this.ball; a.cd -= dt; a.eye = null; a.skCd = (a.skCd || 0) - dt; if (a.skill > 0) a.skill -= dt; if (a.call > 0) a.call -= dt; if (a.thr > 0) a.thr -= dt; if (a.firstT > 0) a.firstT -= dt; else a.first = null; a.runT -= dt;
    if (a.state !== "run") {
      a.t -= dt; a.kt += dt;
      if (a.state === "slide") { if (rnd() < dt * 22) this.divot(a.x + Math.sin(a.f) * .7, a.z + Math.cos(a.f) * .7, a.vx, a.vz, 2); a.vx *= Math.exp(-1.7 * dt); a.vz *= Math.exp(-1.7 * dt); a.x += a.vx * dt; a.z += a.vz * dt; if (a.t > .15) this.slideHit(a); }
      else if (a.state === "dive") { a.x += a.vx * dt; a.z += a.vz * dt; a.vz *= Math.exp(-2.4 * dt); }
      else { const k = Math.exp(-(a.state === "fall" ? 2.4 : a.state === "jump" ? .8 : 5) * dt); a.vx *= k; a.vz *= k; a.x += a.vx * dt; a.z += a.vz * dt; }
      this.rise(a);
      return;
    }
    if (this.so && a !== this.soT0 && !a.gk) { a.speed = 0; return; }
    const mine = a === this.uc && this.us >= 0, I = this.inp, mag = Math.min(1, hyp(I.x, I.z));
    if (b.own === a) {
      if (mine) {
        if (a.gk) { a.think -= dt; if (mag > .2) this.go(a, a.x + I.x * 4, a.z + I.z * 4, .7, dt, false); else this.halt(a, dt); if (this.t - a.got > 5) this.aiBall(a, dt, true); this.dribble(a, dt); return; }
        if (mag > .15) this.go(a, a.x + I.x / mag * 6, a.z + I.z / mag * 6, (I.sprint ? 1.27 : .55 + mag * .4) * (.9 + a.dri * .0009) * (a.skill > 0 ? 1.12 : 1), dt, false);
        else this.halt(a, dt);
      } else this.aiBall(a, dt);
      if (b.own === a) this.dribble(a, dt); return;
    }
    if (mine && !a.gk) {
      const ch = this.chase[a.si] === a || this.target === a;
      // a pass is on its way to you: he goes to meet it by himself, the stick only sets up the next move
      if (this.target === a && !b.own) { const t = this.meet(a), L = hyp(t[0] - a.x, t[1] - a.z); this.go(a, t[0], t[1], this.reach(a) > L / a.top + .35 ? .9 : 1.25, dt); return; }
      if (I.press && b.own && b.own.si !== a.si) { const o = b.own, L = hyp(b.x - a.x, b.z - a.z); this.go(a, b.x + o.vx * Math.min(.5, L * .06), b.z + o.vz * Math.min(.5, L * .06), 1.27, dt, false); if (L < 1.45 && a.cd <= 0) this.tackle(a); return; }
      if (I.press && !b.own) { const t = this.meet(a); this.go(a, t[0], t[1], 1.27, dt, false); return; }
      if (mag > .15) { let tx = a.x + I.x / mag * 6, tz = a.z + I.z / mag * 6; if (ch && !b.own) { const t = this.meet(a), L = hyp(t[0] - a.x, t[1] - a.z) || 1; if (L < 9) { tx = lerp(tx, a.x + (t[0] - a.x) / L * 6, L < 4 ? .75 : .55); tz = lerp(tz, a.z + (t[1] - a.z) / L * 6, L < 4 ? .75 : .55); } } this.go(a, tx, tz, I.sprint ? 1.3 : .55 + mag * .45, dt, false); return; }
      if (ch && !b.own) { const t = this.meet(a); this.go(a, t[0], t[1], 1.15, dt); return; }
      if (this.mode === "one") { a.eye = Math.atan2(b.x - a.x, b.z - a.z); this.halt(a, dt); return; }
    }
    if (a.gk) return this.keeper(a, dt);
    this.offBall(a, dt);
  }
  dribble(a, dt) {
    // the ball is knocked on and caught up with, further ahead at a sprint and for clumsier players
    const b = this.ball, sp = a.speed > a.top * 1.05, per = sp ? 3.3 : 1.6, held = this.hands(a); a.dd = ((a.dd || 0) + a.speed * dt) % 1000;
    const f = (a.dd % per) / per, amp = a.speed < 1.2 ? 0 : sp ? .62 + (90 - a.dri) * .008 : .26, off = held ? .42 : .5 + amp * Math.sin(Math.PI * Math.pow(f, .65)) + Math.min(a.speed, 9) * .02;
    if (held && Math.abs(a.x) < HL - BOX + .8) a.x = Math.sign(a.x) * (HL - BOX + .8);
    const tw = a.skill > 0 ? Math.sin(a.skill * 16) * .55 : 0, tx = a.x + Math.sin(a.f) * off + Math.cos(a.f) * tw, tz = a.z + Math.cos(a.f) * off - Math.sin(a.f) * tw, k = 1 - Math.exp(-18 * dt);
    b.x += (tx - b.x) * k; b.z += (tz - b.z) * k; b.y = held ? lerp(b.y, 1.05, k) : Math.max(0, b.y - dt * 6); b.vx = a.vx; b.vz = a.vz; b.vy = 0;
    if (Math.abs(b.z) > HW || Math.abs(b.x) > HL) { b.last = a; b.own = null; this.out(); }
  }

  // ------------------------------------------------------------ AI on the ball
  aiBall(a, dt, force) {
    const b = this.ball, d = this.dir[a.si], t = this.m.sides[a.si].tactic, opp = this.opp(a.si), kk = a.si !== this.us && this.us >= 0 ? this.k : 0; a.think -= dt;
    if (a.gk) return this.gkBall(a, dt, force);
    if (this.t - (a.got || 0) < .12 && !force) { this.go(a, a.x + d * 3, a.z, .6, dt, false); return; }
    if (a.think <= 0 || force) {
      a.think = ru(.2, .42) - kk * .03; const pr = this.pressure(a), X = this.xg(a); let best = null, bs = -9;
      // shoot
      if (!a.gk) { const ln = this.laneRisk(a, d * HL, a.z * .1, a.si, 40, true), dg = hyp(d * HL - a.x, a.z); let s = .3 + Math.max(0, kk) * .05 + X * (8 + Math.max(0, kk) * 1.2) * (1 - ln * .45) + a.shy * .3 + (a.sho - 75) * .006 + t.m * .03 - (dg > 29 ? 1.6 : dg > 25 ? .3 : 0) + gauss(0, .1); if (dg < 9 && Math.abs(a.z) < 7) s += .5; if (s > bs) { bs = s; best = ["shoot"]; } }
      // pass
      for (const m of this.ag[a.si]) {
        if (m === a) continue; const L = hyp(m.x - a.x, m.z - a.z); if (L < 4 || L > 44) continue;
        const fw = (m.x - a.x) * d, op = this.open(m), offs = this.offs && m.x * d > Math.max(this.offLine[a.si], a.x * d, 0) + .2, lob = L > 24, rk = this.laneRisk(a, m.x + m.vx * .5, m.z + m.vz * .5, a.si, lob ? 60 : 5 + .5 * L);
        let s = .06 + Math.min(op, 7) * .055 - (this.t - a.got < .7 ? (1 - pr) * .16 : 0) + fw * (.013 + t.t * .003 + t.m * .0015) - rk * (lob ? .6 : 1.9) - (lob ? .12 : 0) - Math.abs(L - 14) * .008 + this.xg(m) * 3 + (fw < 0 ? fw * .012 : 0) + pr * .22 - (offs ? 2 : 0) - (m.gk ? .5 : 0) + gauss(0, .1); if (m.call > 0) s += .7;
        if (this.wasFrom === m) s -= .06; if (a.gk && fw < 12 && op < 5) s -= .5; if (L > 30) s -= .15;
        if (s > bs) { bs = s; best = ["pass", m, lob ? "lob" : "pass"]; }
        if (!m.gk && m.ax > -.2 && fw > -2 && !offs) { const sp = this.offLine[a.si] - m.x * d, room = HL - Math.max(m.x * d, this.offLine[a.si]); if (sp < 7 && room > 13) { const tx = m.x + d * 10, r2 = this.laneRisk(a, tx, m.z, a.si, 15); const s2 = s + .16 + m.run * .25 + (m.pac - 75) * .006 - r2 * .9 + (m.runT > 0 ? .3 : 0); if (s2 > bs) { bs = s2; best = ["pass", m, "through"]; } } }
      }
      // cross
      if (Math.abs(a.z) > 15 && a.x * d > 30) { const inn = this.ag[a.si].filter(m => m !== a && !m.gk && m.x * d > 34 && Math.abs(m.z) < 11); if (inn.length) { const m = inn.sort((p, q) => q.hea + this.open(q) * 3 - p.hea - this.open(p) * 3)[0], s = .5 + inn.length * .1 + t.w * .08 + (a.pas - 75) * .006 + gauss(0, .1); if (s > bs) { bs = s; best = ["pass", m, "lob"]; } } }
      // carry
      if (!a.gk) { let ahead = 12; for (const o of opp) { const x = (o.x - a.x) * d, z = Math.abs(o.z - a.z); if (x > -.5 && x < 12 && z < 2 + x * .45) ahead = Math.min(ahead, x); } const s = .32 + ahead * .045 + (a.x * d > 15 ? .06 : 0) + (a.dri - 76) * .007 - pr * .28 - Math.max(0, this.t - a.got - 2) * .1 + gauss(0, .08); if (s > bs) { bs = s; best = ["carry"]; if (pr > .5 && a.dri > 76 && rnd() < .35) this.trick(a); } }
      if (force && best && best[0] === "carry") best = ["pass", this.aim(a, null), "lob"];
      if (best) {
        if (best[0] === "shoot") { const g = this.gkOf(1 - a.si); this.shoot(a, [0, clamp((g && g.z > 0 ? -1 : 1) * ru(.5, .95), -1, 1)], ru(.3, .75)); return; }
        if (best[0] === "pass") { this.pass(a, best[1], best[2], 0); return; }
      }
    }
    let gx = d * (HL - 6), gz = a.z * .35; if (Math.abs(a.az) > .7 && a.x * d < 34 && a.duty[3] > -.2) gz = a.z; let dx = gx - a.x, dz = gz - a.z; const L = hyp(dx, dz) || 1; dx /= L; dz /= L; let near = 99;
    for (const o of opp) { const x = a.x - o.x, z = a.z - o.z, e = hyp(x, z); if (e < near) near = e; if (e < 5.5) { const w = (5.5 - e) / 5.5 * 1.1; dx += x / e * w * .5; dz += z / e * w; } }
    if (Math.abs(a.z) > HW - 3) dz -= Math.sign(a.z) * .8; if (a.x * d > HL - 5) dx -= d * 1.2;
    this.go(a, a.x + dx * 5, a.z + dz * 5, (near > 5 ? 1.24 : 1.04) * (.9 + a.dri * .0009), dt, false);
  }

  // ------------------------------------------------------------ AI off the ball
  offBall(a, dt) {
    const b = this.ball, i = a.si, d = this.dir[i], tac = this.m.sides[i].tactic, own = b.own, hk = this.foe(a) ? this.hk : 0, kk = this.foe(a) ? this.kq : this.us >= 0 ? -this.hk * .9 : 0; // at the top levels team-mates do not win the ball for you
    if (!own && this.chase[i] === a) { const t = this.meet(a); this.go(a, t[0], t[1], this.target === a && this.reach(a) > hyp(t[0] - a.x, t[1] - a.z) / a.top + .3 ? .85 : 1.25, dt); return; }
    let [tx, tz] = this.shape(a); if (hyp(a.x - b.x, a.z - b.z) < 32) a.eye = Math.atan2(b.x - a.x, b.z - a.z);
    if (own && own.si !== i) {
      const L = hyp(a.x - b.x, a.z - b.z), goal = -d * HL, bd = b.x * d;
      const zone = (tac.p > 0 ? 50 : tac.p < 0 ? -6 : 16) + hk * 9;
      const human = this.us === i && this.mode === "team" && this.uc && this.uc !== a && hyp(this.uc.x - b.x, this.uc.z - b.z) < 3.5;
      if (this.press[i] === a && (bd < zone || L < 6 || (this.us === i && this.mode === "team" && bd < zone + 12)) && !human && !this.hands(own)) {
        const gx = goal - b.x, gz = -b.z, G = hyp(gx, gz) || 1, jk = L < 5 && a.cd > 0 ? 1.7 : .35;
        this.go(a, b.x + gx / G * jk + own.vx * .22, b.z + gz / G * jk + own.vz * .22, L > 3 ? 1.24 : 1.08, dt, false);
        if (L < 1.5 && a.cd <= 0) { if (rnd() < Math.max(1.5, 4.6 + kk * 1.5 + tac.p) * dt) this.tackle(a); } else if (L < 3 && L > 1.6 && bd < -10 && rnd() < .1 * dt) this.slide(a);
        return;
      }
      if (hk && this.cover[i] === a && L < 4 + hk * 1.6 && !this.hands(own) && bd < zone) { // the second man steps in as well
        this.go(a, b.x + own.vx * .25, b.z + own.vz * .25, 1.2, dt, false); if (L < 1.5 && a.cd <= 0 && rnd() < (2 + kk) * dt) this.tackle(a); return;
      }
      if (this.cover[i] === a && L < 22) { const gx = goal - b.x, gz = -b.z, G = hyp(gx, gz) || 1, q = Math.min(6, G * .4); this.go(a, lerp(tx, b.x + gx / G * q, .75), lerp(tz, b.z + gz / G * q, .75), L > 9 ? 1.2 : 1, dt); return; }
      // mark the most dangerous man nearby
      let m = null, md = 11; for (const o of this.opp(i)) { if (o === own || o.gk) continue; const e = hyp(o.x - tx, o.z - tz); if (e < md) { md = e; m = o; } }
      if (m && (a.ax < .55)) { const gx = goal - m.x, gz = -m.z, G = hyp(gx, gz) || 1, danger = clamp((-m.x * d + 6) / 46 + hk * .07, .1, .62 + hk * .1); tx = lerp(tx, m.x + gx / G * 1.6, danger); tz = lerp(tz, m.z + gz / G * 1.6, danger); }
      const far = hyp(tx - a.x, tz - a.z); this.go(a, tx, tz, far > 9 ? 1.2 : far > 3 ? .95 : .6, dt); return;
    }
    if (own && own.si === i) {
      const line = this.offLine[i], prog = own.x * d;
      if (a.runT <= 0 && a.ax > -.3 && !this.so) { const p = (.12 + a.run * .5 + tac.m * .03 + (a.ax > .6 ? .06 : 0)) * dt; if (rnd() < p && prog > -18 && Math.abs(line - a.x * d) < 12) { a.runT = ru(1.2, 2.1); a.runZ = a.z * .75 + ru(-3, 3); } }
      if (a.runT > 0 && this.offs && a.x * d > Math.max(line, prog) + .9) a.runT = 0; // gone too early: check back into line
      if (a.runT > 0) { this.go(a, clamp(a.x + d * 9, -HL + 3, HL - 3), a.runZ == null ? a.z : a.runZ, 1.27, dt, false); return; }
      if (a.ax > .2 && prog > 26) { tx = d * Math.max(tx * d, HL - 13 + (a.ax - 1) * 9); tz = Math.abs(a.az) > .7 && Math.sign(a.az) === Math.sign(own.z) ? tz : tz * .5 + (a.az >= 0 ? 2 : -2); }
      if (this.offs && tx * d > line - .4 && tx * d > prog) tx = d * Math.max(prog, line - .5);
      let e = hyp(a.x - own.x, a.z - own.z); if (e < 6 && e > .1) { tx += (a.x - own.x) / e * 4; tz += (a.z - own.z) / e * 4; }
      const m = this.open(a); if (m < 3) { const o = this.nearest(1 - i, a.x, a.z); const q = hyp(a.x - o.x, a.z - o.z) || 1; tx += (a.x - o.x) / q * 2.5; tz += (a.z - o.z) / q * 2.5; }
      const far = hyp(tx - a.x, tz - a.z); this.go(a, tx, tz, far > 11 ? 1.12 : far > 3 ? .92 : .5, dt); return;
    }
    const far = hyp(tx - a.x, tz - a.z); this.go(a, tx, tz, far > 8 ? 1.05 : .8, dt);
  }

  // ------------------------------------------------------------ goalkeepers
  /* Choose how to play out: a safe man nearby, or a longer ball when nobody is free or the team plays direct. */
  gkPick(a, hands) {
    const d = this.dir[a.si], T = this.m.sides[a.si].tactic, near = this.phase === "play" ? this.open(a) : 9; let best = null, bs = -9;
    for (const m of this.ag[a.si]) {
      if (m === a) continue; const L = hyp(m.x - a.x, m.z - a.z); if (L < 6 || L > (hands ? 33 : 36)) continue; const op = this.open(m), fw = (m.x - a.x) * d, rk = this.laneRisk(a, m.x + m.vx * .6, m.z + m.vz * .6, a.si, hands ? 14 : L > 24 ? 60 : 5 + .5 * L);
      const s = .22 + Math.min(op, 9) * .065 - rk * 1.1 - Math.abs(L - (T.t > 0 ? 25 : T.t < 0 ? 14 : 18)) * .012 + fw * .004 + (m.pas - 72) * .004 - (op < 3.5 ? .5 : 0) + (m.call > 0 ? .6 : 0) + gauss(0, .08); if (s > bs) { bs = s; best = m; }
    }
    const long = [.12, .3, .58][T.t + 1] + gauss(0, .1) + (!hands && near < 4.5 ? .35 : 0);
    return best && bs > long ? ["short", best, bs] : ["long", null, bs];
  }
  gkBall(a, dt, force) {
    const d = this.dir[a.si], hands = this.hands(a), held = this.t - a.got, near = this.open(a), W = a.wait || 1.2;
    if (hands && held < 2.6) this.go(a, -d * (HL - 13), a.z * .92, .42, dt); else if (!hands && near > 9 && held < 1.6) this.go(a, a.x + d * 3, a.z * .95, .4, dt, false); else { this.halt(a, dt); a.f += angDiff(a.f, Math.atan2(d, 0)) * dt * 6; }
    if (!force && held < (hands ? W : near < 6 ? .12 : W * .6)) return; if (!force && (a.think -= dt) > 0) return; a.think = .25;
    const [k, m, sc] = this.gkPick(a, hands); if (!force && hands && held < 4 && (k === "long" || sc < .4) && this.m.sides[a.si].tactic.t < 1) return; // hold it a moment and let team-mates get free
    if (k === "long") this.gkLong(a); else if (hands) this.gkThrow(a, m, 0); else this.pass(a, m, hyp(m.x - a.x, m.z - a.z) > 25 ? "lob" : "pass", 0);
  }
  /* Rolled out to a man close by, thrown overarm to one further away: it lands short of him and runs on. */
  gkThrow(a, t, pw) {
    const b = this.ball; if (b.own !== a) return; if (!t) return this.gkLong(a); const L0 = hyp(t.x - a.x, t.z - a.z), tt = L0 / 12, tx = clamp(t.x + clamp(t.vx * tt * .7, -5, 5), -HL + 1, HL - 1), tz = clamp(t.z + clamp(t.vz * tt * .7, -5, 5), -HW + 1, HW - 1), L = Math.min(38, hyp(tx - b.x, tz - b.z)) || 1, an = Math.atan2(tx - b.x, tz - b.z) + gauss(0, .015 + (100 - a.pas) * .0006);
    this.markOff(a); this.release(a); a.kt = 9; a.thr = .32; a.f = an; this.sfx = null;
    if (L < 13) { b.y = .1; const v = rollSpeed(L, 4.4 + (pw || 0) * 3); b.vx = Math.sin(an) * v; b.vz = Math.cos(an) * v; b.vy = 0; } else { b.y = 1.8; const q = L * .72; launch(b, b.x + Math.sin(an) * q, 0, b.z + Math.cos(an) * q, q / (14.5 + (pw || 0) * 4)); }
    this.target = t; b.kind = "throwout"; this.passer = a; this.stat[a.si].pass++;
  }
  /* A measured kick towards the halfway line, aimed at a man, not a hoof the length of the pitch. */
  gkLong(a, t, st, pw) {
    const b = this.ball; if (b.own !== a) return; const d = this.dir[a.si]; let want = pw == null ? ru(36, 46) : lerp(22, 54, clamp(pw, 0, 1)), an;
    if (st) { an = Math.atan2(st[0], st[1]); t = this.ag[a.si].filter(m => m !== a).sort((p, q) => { const f = m => Math.abs(angDiff(an, Math.atan2(m.x - a.x, m.z - a.z))) * 20 + Math.abs(hyp(m.x - a.x, m.z - a.z) - want) * .4; return f(p) - f(q); })[0]; }
    if (!t) t = this.ag[a.si].filter(m => m !== a && !m.gk).sort((p, q) => { const f = m => m.hea * .05 + Math.min(this.open(m), 6) * .5 - Math.abs(hyp(m.x - a.x, m.z - a.z) - want) * .12; return f(q) - f(p); })[0];
    const D = t ? hyp(t.x - a.x, t.z - a.z) : want; if (t && Math.abs(angDiff(an == null ? Math.atan2(t.x - a.x, t.z - a.z) : an, Math.atan2(t.x - a.x, t.z - a.z))) < .5) { an = Math.atan2(t.x + t.vx * 1.2 - b.x, t.z + t.vz * 1.2 - b.z); want = clamp(D, want - 9, want + 9); } if (an == null) an = Math.atan2(d, 0);
    an += gauss(0, .02 + (100 - a.pas) * .001); const L = clamp(want + gauss(0, 1.8), 16, 56), set = this.phase === "set"; this.markOff(a); this.release(a); a.big = true; a.f = an;
    b.y = set ? .1 : .6; b.lift = 1.8; launch(b, clamp(b.x + Math.sin(an) * L, -HL + 3, HL - 3), .3, clamp(b.z + Math.cos(an) * L, -HW + 2, HW - 2), clamp(L / 18.5, 1.1, 2.8)); this.target = t || null; b.kind = "lob"; this.passer = a; this.stat[a.si].pass++; if (set) b.off = null;
  }
  keeper(a, dt) {
    const b = this.ball, d = this.dir[a.si], gx = -d * HL, sh = b.shot;
    if (sh && sh.si !== a.si && !b.own) {
      a.react -= dt; if (a.react > 0) { a.speed *= .7; return; }
      let T = -1, zc = 0, yc = 0; const pt = this.track(); for (let i = 1; i < pt.length; i++) if ((pt[i - 1][0] - a.x) * (pt[i][0] - a.x) <= 0) { const f = (a.x - pt[i - 1][0]) / ((pt[i][0] - pt[i - 1][0]) || 1e-6); T = (i - 1 + f) * .1; zc = lerp(pt[i - 1][2], pt[i][2], f); yc = lerp(pt[i - 1][1], pt[i][1], f); break; }
      if (T > 0 && T < 1.6) {
        const z = a.guess != null ? a.guess : zc, dz = clamp(z, -GW - .7, GW + .7) - a.z;
        if (Math.abs(dz) > .85 && T < .62) { a.state = "dive"; a.t = .7; const v = clamp(Math.abs(dz) / Math.max(T, .12), 2, 3.6 + a.keep * .035 + (this.foe(a) ? this.hk * .35 : 0)); a.vz = Math.sign(dz) * v; a.vx = 0; a.dv = Math.sign(dz); a.dy = clamp(yc, 0, 2.3); a.f = Math.atan2(d, 0); }
        else { a.vz = clamp(dz / Math.max(T, .1), -3.8, 3.8); a.z += a.vz * dt; a.speed = Math.abs(a.vz); a.ph += a.speed * dt * 1.9; }
      } return;
    }
    if (!b.own && this.target === a && b.last && b.last.si === a.si) { const t = this.meet(a); this.go(a, t[0], t[1], 1.1, dt); return; }
    if (!b.own && this.chase[a.si] === a) { const t = this.meet(a), o = this.chase[1 - a.si]; if (this.inBox(t[0], t[1], a.si) && (!o || this.reach(a) < this.reach(o) + .15)) { this.go(a, t[0], t[1], 1.25, dt); return; } }
    const o = b.own; if (o && o.si !== a.si && hyp(gx - o.x, o.z) < 15 && Math.abs(o.z) < 12) { const alone = !this.ag[a.si].some(q => !q.gk && hyp(q.x - o.x, q.z - o.z) < 2.6 && q.x * d < o.x * d); if (alone) { this.go(a, lerp(a.x, b.x, .8), b.z * .85, 1.05, dt); if (hyp(a.x - b.x, a.z - b.z) < 1.7 && a.cd <= 0) { a.cd = .8; a.state = "dive"; a.t = .5; a.dv = Math.sign(b.z - a.z) || 1; a.dy = 0; a.vx = 0; a.vz = a.dv * 2; if (rnd() < clamp(.42 + (a.keep - o.dri) * .009, .15, .8)) { this.stat[a.si].saves++; this.R(a, .2); this.win(a, o, .7); } else if (rnd() < .08) this.foul(a, o, .4, .05); } return; } }
    const t = this.shape(a); this.go(a, t[0], t[1], .95, dt); if (a.speed < 1) a.f += angDiff(a.f, Math.atan2(b.x - a.x, b.z - a.z)) * Math.min(1, dt * 8);
  }
  trySave(a) { a.feet = false;
    const b = this.ball, sh = b.shot, dz = Math.abs(b.z - a.z), v = hyp(b.vx, b.vz); if (b.y > 2.65) return false;
    const reach = (a.state === "dive" ? 1.95 : 1.05) + (a.ht - 185) * .006; if (dz > reach) return false;
    const p = clamp((this.set && this.set.type === "pen" && a.guess != null ? .74 : .76) - dz / reach * .42 - Math.max(0, v - 18) * .017 - Math.max(0, b.y - 1.5) * .12 + (a.keep - 78) * .009 - (sh.dist < 11 ? .1 : 0) + this.long * .05 + (this.foe(a) ? this.hk && this.kq * .05 : -this.hk * .025), .08, .985); b.tried.add(a);
    if (rnd() > p) { b.vx *= .9; b.vy += .4; return false; }
    this.stat[a.si].saves++; this.R(a, sh.dist < 14 ? .2 : .13); this.m.sides[sh.si].onT++; this.R(sh.a, .06); this.sfx = "save"; this.shake = .2;
    if (this.so) { this.soEnd(false, "save"); return true; }
    if ((v < 21 && dz < .7) || rnd() < .28) { b.shot = null; b.own = a; b.last = a; a.got = this.t; a.think = 0; a.wait = ru(1.3, 2.2); a.feet = false; b.hc = 0; this.poss = a.si; this.passer = null; b.off = null; this.say(`Held by ${this.nm(a)}`, "save", a.si); }
    else { b.shot = null; b.last = a; b.kt = 0; b.tried = new Set([a]); const s = Math.sign(b.z - a.z) || 1; b.vx *= -.18 - rnd() * .15; b.vz = s * ru(4, 9); b.vy = ru(1, 3.5); const out = -this.dir[a.si];
      if (b.y > 1.7 && rnd() < .6) { b.vx = out * ru(5, 8); b.vy = ru(5, 6.5); b.vz = s * ru(1, 4); } // tipped over the bar
      else if (Math.abs(b.z) > 1.1 && Math.sign(b.z) === s && rnd() < .8) { b.vx = out * ru(1.5, 3.5); b.vz = s * ru(9, 13); } // pushed round the post
      b.spin = b.lift = 0; b.kind = "loose"; this.say(`Save! ${this.nm(a)}`, "save", a.si); }
    return true;
  }

  // ------------------------------------------------------------ ball
  physics(dt, dead) {
    const b = this.ball; if (b.own) return; b.kt = (b.kt || 0) + dt; if (b.shot) b.shot.t += dt;
    const n = Math.abs(b.x) > HL - 3 ? Math.max(1, Math.ceil(hyp(b.vx, b.vz, b.vy) * dt / .12)) : 1; // finer steps near the goal frame
    for (let i = 0; i < n; i++) if (this.fly(dt / n, dead)) return;
    if (!dead) this.touch();
  }
  fly(dt, dead) { // returns true when play has stopped
    const b = this.ball, ox = b.x, oz = b.z, LX = HL + BR; ballStep(b, dt);
    if (Math.abs(Math.abs(b.x) - HL) < .4 && Math.abs(b.z) < GW + .4 && b.y < GH + .4 && this.phase !== "goal" && this.frame()) { if (this.so && this.phase === "play") { this.soEnd(false, "post"); return true; } }
    if (this.phase === "goal" || (dead && Math.abs(b.x) > HL)) { // the net gives and drops the ball
      if (Math.abs(b.x) > HL + 1.7) { b.x = Math.sign(b.x) * (HL + 1.7); b.vx *= -.08; b.vz *= .4; b.vy *= .5; }
      if (this.phase === "goal" && Math.abs(b.x) > HL) { if (Math.abs(b.z) > GW - .1) { b.z = Math.sign(b.z) * (GW - .1); b.vz *= -.1; b.vx *= .5; } if (b.y > GH - .15) { b.y = GH - .15; b.vy = Math.min(0, b.vy) * .1; } }
    }
    if (dead) return false;
    if (Math.abs(b.x) > LX && Math.abs(ox) <= LX) { if (Math.abs(b.z) < GW && b.y < GH) this.goal(); else this.out(); return true; }
    if (Math.abs(b.z) > HW + BR || Math.abs(b.x) > LX) { void oz; this.out(); return true; }
    return false;
  }
  /* Posts and crossbar are round: where the ball strikes them decides where it goes. */
  frame() {
    const b = this.ball, r = .06 + BR, e = Math.sign(b.x) * HL; let hit = false;
    const hitOn = (nx, ny, nz, pen) => { const vn = b.vx * nx + b.vy * ny + b.vz * nz; b.x += nx * pen; b.y = Math.max(0, b.y + ny * pen); b.z += nz * pen; if (vn < 0) { const k = -1.62 * vn; b.vx += nx * k; b.vy += ny * k; b.vz += nz * k; if (vn < -3) hit = true; } };
    if (b.y < GH + .1) for (const s of [-1, 1]) { const x = b.x - e, z = b.z - s * GW, L = hyp(x, z); if (L < r && L > 0) hitOn(x / L, 0, z / L, r - L); }
    if (Math.abs(b.z) < GW + .1) { const x = b.x - e, y = b.y + BR - GH - .06, L = hyp(x, y); if (L < r && L > 0) hitOn(x / L, y / L, 0, r - L); }
    if (hit) { b.spin = b.lift = 0; if (b.shot) this.say("Off the woodwork!", "post", b.shot.si); this.shake = .3; this.sfx = "post"; b.shot = null; b.kt = 0; b.kind = "loose"; b.tried = new Set(); this.target = null; }
    return hit;
  }
  top(a) { return 2.12 + (a.ht - 180) * .009 + (a.hea - 75) * .005 + (a.gk ? .55 : 0); } // highest ball he can play
  touch() {
    const b = this.ball, v = hyp(b.vx, b.vz); let c = [];
    for (const a of this.all) { if (a.state === "down" || a.state === "fall" || a.state === "slide" || b.tried.has(a)) { if (!(b.tried.has(a) && b.kt > (b.heavy === a ? .25 : .5) && a.state === "run" && v < 9)) continue; } const L = hyp(a.x - b.x, a.z - b.z); if (b.shot && a.gk && a.si !== b.shot.si) { if (Math.abs(a.x - b.x) < Math.max(.5, v * .018)) { if (this.trySave(a)) return; } continue; } if (this.so) continue; const r = a.gk && this.inBox(b.x, b.z, a.si) ? 1.35 : .92; if (L < r) c.push([L, a]); }
    if (!c.length) return; c.sort((p, q) => p[0] - q[0]);
    if (b.y > .95) return this.aerial();
    for (const [, a] of c) {
      if (this.isOff(a)) return;
      const mate = b.last && a.si === b.last.si, sh = b.shot; let p;
      if (sh) { if (a.si === sh.si) { if (rnd() < .5) { b.tried.add(a); continue; } p = 0; } else p = .5 + (a.def - 70) * .004; b.tried.add(a); if (rnd() < p) { b.shot = null; b.last = a; b.kt = 0; b.spin = b.lift = 0; if (rnd() < .5) { b.vx *= .5; b.vz = (Math.sign(b.z) || 1) * ru(5, 10); b.vy = ru(2, 5); } else { b.vx *= -.25 + rnd() * .5; b.vz = b.vz * .3 + ru(-5, 5); b.vy = ru(1, 4); } // blocked, often deflected behind for a corner
        b.kind = "loose"; this.R(a, .05); this.sfx = "kick"; } return; }
      const rv = hyp(b.vx - a.vx, b.vz - a.vz), me = a === this.uc && this.us >= 0;
      p = a.gk ? .985 : mate ? .995 - Math.max(0, rv - 15) * .02 + (a.dri - 75) * .003 : .52 + (a.def - 74) * .007 - Math.max(0, v - 7) * .03 - (this.target && c.some(q => q[1] === this.target) ? .22 : 0);
      if (a.first && me && mate) { const e = a.first; a.first = null; b.own = a; a.feet = a.gk; a.got = this.t; this.compl(a); const st = hyp(this.inp.x, this.inp.z) > .25 ? [this.inp.x, this.inp.z] : null; if (e.k === "shoot") this.shoot(a, st, e.p); else this.pass(a, this.aim(a, st, e.k === "through", e.k === "lob"), e.k, e.p || 0); return; }
      if (rnd() < p) {
        const heavy = a.gk ? 0 : (.03 + Math.max(0, rv - 8) * .022 + this.pressure(a) * .05 - (a.dri - 75) * .006) * (me ? 1 - .45 * this.perk : this.foe(a) ? 1 - Math.min(.5, this.hk * .2) : 1);
        if (rnd() < heavy) return this.loose(a); return this.take(a);
      }
      b.tried.add(a); b.vx = b.vx * .5 + ru(-1.5, 1.5); b.vz = b.vz * .5 + ru(-1.5, 1.5); b.last = a; b.kt = 0; return;
    }
  }
  /* A heavy first touch: the ball gets away from him by a metre or two and he has to go after it. */
  loose(a) {
    const b = this.ball, sp = ru(2, 3.4) + a.speed * .85, an = (a.speed > 1 ? a.f : Math.atan2(b.vx, b.vz)) + gauss(0, .35); this.compl(a); if (b.last && b.last.si !== a.si) this.passer = null;
    this.markOff(a); b.last = a; b.own = null; b.shot = null; b.kt = 0; b.tried = new Set([a]); b.heavy = a; b.kind = "loose"; b.vx = Math.sin(an) * sp; b.vz = Math.cos(an) * sp; b.vy = 0; b.y = Math.min(b.y, .3); b.spin = b.lift = 0; this.poss = a.si; this.target = null; this.sfx = "kick";
  }
  /* Balls above the waist. Free men chest it or let it drop. Only a challenge produces a header, and never one after another. */
  aerial() {
    const b = this.ball, near = this.all.filter(a => a.state === "run" && !b.tried.has(a) && b.y < this.top(a) && hyp(a.x - b.x, a.z - b.z) < 1.35 && !(a.gk && !this.inBox(b.x, b.z, a.si) && b.y > 1.6)); if (!near.length) return;
    const back = b.last && ["pass", "through", "lob"].includes(b.kind);
    const w = near.map(a => [a.hea + a.phy * .4 + (a.ht - 180) * 1.2 + (a.gk && this.inBox(b.x, b.z, a.si) && !(back && b.last.si === a.si) ? 45 : 0) + (a === this.uc ? 6 : 0) + (this.target === a ? 8 : 0) + gauss(0, 14), a]).sort((p, q) => q[0] - p[0])[0][1], d = this.dir[w.si];
    if (this.isOff(w)) return; const foe = this.opp(w.si).filter(o => o.state !== "down" && hyp(o.x - w.x, o.z - w.z) < 1.9), dg = hyp(d * HL - w.x, w.z), me = w === this.uc && this.us >= 0;
    if (w.gk && this.inBox(b.x, b.z, w.si) && !(back && b.last.si === w.si)) { // claim it, or punch when it is crowded
      if (foe.length > 1 && rnd() < .35 - (w.keep - 75) * .008) { near.forEach(a => b.tried.add(a)); this.header(w, false, w.x + d * ru(14, 20), w.z + (Math.sign(w.z) || 1) * ru(3, 10), true); b.kind = "loose"; return; }
      this.take(w); return;
    }
    const jump = () => near.forEach(a => { b.tried.add(a); if (a !== w && foe.includes(a)) { a.state = "jump"; a.t = .45; } });
    if (dg < 13 && Math.abs(w.z) < 10 && b.y > 1.1 && (!me || !w.first || w.first.k === "shoot")) { jump(); return this.header(w, true); }
    if (me && w.first && foe.length) { const st = hyp(this.inp.x, this.inp.z) > .25 ? [this.inp.x, this.inp.z] : null, t = this.aim(w, st, false); w.first = null; if (t) { jump(); this.compl(w); this.header(w, false, t.x + t.vx * .5, t.z + t.vz * .5); this.target = t; return; } }
    if (!foe.length) { if (b.y > 1.4) return; if (rnd() < .06 - (w.dri - 75) * .004) return this.loose(w); b.vx *= .2; b.vz *= .2; return this.take(w); } // let it come down, then take it on the chest
    jump(); this.compl(w); if (b.last && b.last.si !== w.si) this.passer = null;
    if (w.x * d < -20 && !(b.hc > 0 && rnd() < .5)) return this.header(w, false, w.x + d * ru(15, 24), clamp(w.z + (Math.sign(w.z) || 1) * ru(2, 10), -HW + 2, HW - 2), true);
    if (!b.hc) { // find a man in space, at least a proper pass away
      let m = null, bs = .1; for (const o of this.ag[w.si]) { if (o === w || o.gk) continue; const L = hyp(o.x - w.x, o.z - w.z); if (L < 5 || L > 17) continue; const s = Math.min(this.open(o), 6) * .12 - Math.abs(L - 9) * .04 + (o.x - w.x) * d * .012 + (w.hea - 75) * .008; if (s > bs) { bs = s; m = o; } }
      if (m) { this.header(w, false, m.x + m.vx * .5, m.z + m.vz * .5); this.target = m; return; }
    }
    // nowhere to go: he nods it down in front of himself and the scrap goes on along the ground
    w.state = "jump"; w.t = .35; w.kt = 0; b.last = w; b.kt = 0; b.heavy = w; b.hc = 2; b.kind = "loose"; b.shot = null; this.markOff(w); this.target = null; const an = Math.atan2(d, 0) + gauss(0, .9), q = ru(2, 4.5); b.vx = Math.sin(an) * q + w.vx * .5; b.vz = Math.cos(an) * q + w.vz * .5; b.vy = -2.5; b.spin = b.lift = 0; this.sfx = "kick";
  }
  isOff(a) {
    const b = this.ball, q = b.off && b.off.get(a); if (!q) return false;
    this.flag = { line: q.line, x: q.x, z: q.z, si: a.si, t: this.t }; this.offCount = (this.offCount || 0) + 1; this.say(`Offside: ${this.nm(a)}`, "offside", a.si); this.sfx = "whistle"; this.restart("fk", 1 - a.si, clamp(a.x, -HL + 2, HL - 2), a.z, 1.9); return true;
  }
  compl(a) { const p = this.passer; if (p && p.si === a.si && p !== a) { this.stat[a.si].comp++; this.R(p, .012); this.wasFrom = p; } else if (p && p.si !== a.si) { this.passer = null; this.R(p, -.02); this.wasFrom = null; } }
  take(a) { const b = this.ball; a.feet = a.gk && (b.last === a ? !!a.feet || ["throwout", "pass", "through", "lob"].includes(b.kind) : !!(b.last && b.last.si === a.si && ["pass", "through", "lob"].includes(b.kind))); a.wait = ru(1.1, 2.1); b.hc = 0; b.heavy = null; b.lift = 0; this.compl(a); if (b.last && b.last.si !== a.si) { this.R(a, .03); this.passer = null; } b.own = a; b.last = a; b.shot = null; b.off = null; b.vy = 0; b.spin = 0; a.got = this.t; a.think = ru(.12, .3); this.poss = a.si; this.target = null; a.runT = 0; a.first = null; }
  out() {
    const b = this.ball, sh = b.shot, si = b.last ? b.last.si : 0; if (this.phase !== "play") return; this.sfx = null;
    if (this.so) return this.soEnd(false, "miss");
    if (sh) { this.say(rc([`${this.nm(sh.a)} fires wide`, `Off target from ${this.nm(sh.a)}`, `${this.nm(sh.a)} can't find the target`]), "miss", sh.si); }
    if (Math.abs(b.z) > HW && Math.abs(b.x) < HL) return this.restart("throw", 1 - si, clamp(b.x, -HL + 1, HL - 1), Math.sign(b.z) * HW, .55);
    const end = Math.sign(b.x), def = this.dir[0] === -end ? 0 : 1; // team defending this end
    if (si === def) { this.stat[1 - def].corners++; this.say("Corner", "corner", 1 - def); this.restart("corner", 1 - def, end * (HL - .3), Math.sign(b.z || 1) * (HW - .3), 1); }
    else this.restart("goalkick", def, end * (HL - 5.5), Math.sign(b.z || 1) * 5, .9);
  }
  goal() {
    const b = this.ball, end = Math.sign(b.x), si = this.dir[0] === end ? 0 : 1, side = this.m.sides[si];
    if (this.so) return this.soEnd(true);
    let s = b.shot ? b.shot.a : b.last && b.last.si === si ? b.last : null; const og = !s; if (!s) s = this.passer && this.passer.si === si ? this.passer : this.ag[si].slice().sort((p, q) => q.ax - p.ax)[0];
    if (b.shot) side.onT++; const min = this.min(); this.m.minute = min; side.goals++; let as = this.wasFrom && !og && this.wasFrom.si === si && this.wasFrom !== s && this.passer && this.passer !== s ? this.passer : null;
    side.scorers.push([min, s.id, as ? as.id : null]); this.R(s, 1); if (as) this.R(as, .6); const g = this.gkOf(1 - si); if (g) this.R(g, -.25);
    ev(this.m, "goal", si, `GOAL! ${this.nm(s)} scores for ${short(C(side.key))}!${as ? ` Assist: ${this.nm(as)}.` : ""}`);
    this.say(`GOAL! ${this.nm(s)}`, "goal", si); this.lastGoal = { s, as, si, min, og }; this.cele = { si, a: s }; this.phase = "goal"; this.dt = 4.2; this.set = { type: "kickoff", si: 1 - si, x: 0, z: 0 }; b.shot = null; this.sfx = "goal"; this.shake = .5; this.poss = si; this.goalFlag = true;
  }

  // ------------------------------------------------------------ set pieces
  userSet() {
    const u = this.uc, I = this.inp, ty = this.set.type; const st = hyp(I.x, I.z) > .25 ? [I.x, I.z] : null; if (st && ty !== "pen") u.f = Math.atan2(I.x, I.z);
    for (const e of I.q.splice(0)) {
      if (ty === "pen" || (ty === "fk" && e.k === "shoot")) { if (ty === "pen" && !["shoot", "pass", "lob", "through"].includes(e.k)) continue; this.shoot(u, ty === "pen" ? [0, st ? clamp(I.z * 1.0, -1, 1) : 0] : st, e.p == null ? .4 : e.p); return; }
      if (ty === "goalkick" && u.gk && e.k !== "pass") { this.gkLong(u, null, st, e.k === "shoot" ? .35 + (e.p || 0) * .65 : (e.p || 0) * .45); return; }
      if (["pass", "through", "lob", "shoot"].includes(e.k)) { const k = ty === "corner" || (ty === "goalkick" && e.k === "shoot") ? "lob" : e.k === "shoot" ? "lob" : e.k; let t = this.aim(u, st, k === "through", k === "lob"); if (ty === "corner") t = this.corn(u, st); this.pass(u, t, ty === "corner" && e.k === "pass" ? "pass" : k, e.p); return; }
    }
  }
  corn(u, st) { const c = this.ag[u.si].filter(a => a !== u && !a.gk && Math.abs(a.x) > 38); if (!c.length) return this.aim(u, null); if (!st) return c.sort((p, q) => q.hea - p.hea)[0]; const n = clamp(-st[0] * 0 + st[1] * -Math.sign(u.z), -1, 1); return c.sort((p, q) => (q.z * -Math.sign(u.z) - p.z * -Math.sign(u.z)) * n)[0]; }
  aiSet() {
    if (this.set.type === "goalkick" && this.taker.gk) { const g = this.taker, [k, m] = this.gkPick(g, false); if (k === "long") this.gkLong(g); else this.pass(g, m, hyp(m.x - g.x, m.z - g.z) > 25 ? "lob" : "pass", 0); return; }
    const a = this.taker, { type, x } = this.set, d = this.dir[a.si];
    if (type === "pen") { this.shoot(a, [0, rc([-1, 1]) * ru(.55, .95)], ru(.3, .7)); return; }
    if (type === "corner") { this.pass(a, this.corn(a, null) && rnd() < .85 ? rc(this.ag[a.si].filter(m => m !== a && !m.gk && Math.abs(m.x) > 40).slice(0, 5)) || this.corn(a) : this.nearest(a.si, a.x, a.z, true, a), "lob", 0); return; }
    if (type === "fk" && hyp(d * HL - x, a.z) < 28) { this.shoot(a, [0, rc([-1, 1]) * ru(.6, .95)], ru(.4, .62)); return; }
    let best = null, bs = -99; for (const m of this.ag[a.si]) { if (m === a || m.gk) continue; const L = hyp(m.x - a.x, m.z - a.z); if (type === "throw" && L > 22) continue; const s = Math.min(this.open(m), 7) * .1 + (m.x - a.x) * d * .012 - Math.abs(L - (type === "goalkick" ? 24 : 12)) * .02 - this.laneRisk(a, m.x, m.z, a.si, 15) * .5 + (m.call > 0 ? .8 : 0) + rnd() * .2; if (s > bs) { bs = s; best = m; } }
    const L = best ? hyp(best.x - a.x, best.z - a.z) : 0; this.pass(a, best || this.nearest(a.si, a.x, a.z, true, a), L > 24 ? "lob" : "pass", 0);
  }

  // ------------------------------------------------------------ penalty shootout
  startShootout() { this.so = { s: [[], []], turn: rnd() < .5 ? 0 : 1, n: 0 }; this.half = 2; this.soOrder = this.ag.map(t => t.filter(a => !a.gk).sort((p, q) => q.sho - p.sho)); this.soSetup(); }
  soSetup() {
    const si = this.so.turn, d = this.dir[si]; this.set = { type: "pen", si, x: d * (HL - 11), z: 0 }; this.setup(); const o = this.soOrder[si], tk = o[this.so.s[si].length % o.length];
    for (const a of this.all) if (!a.gk) { a.x = ru(-2, 2); a.z = (a.si ? 1 : -1) * (3 + a.k * .9); a.f = Math.atan2(d, 0); }
    for (const g of this.all.filter(a => a.gk && a.si === si)) { g.x = d * (HL - 14); g.z = 24; }
    tk.x = d * (HL - 11) - d * 1.6; tk.z = 0; tk.spot = [tk.x, tk.z, tk.f]; this.taker = tk; this.ball.own = tk; this.soT0 = tk; this.soT = 0; this.soDone = false;
    if (si === this.us && this.mode !== "watch") this.uc = this.mode === "one" && tk.id !== this.lock ? null : tk; else this.uc = null;
  }
  soEnd(ok, how) { if (this.soDone) return; this.soDone = true; const s = this.so, a = this.soT0; s.s[s.turn].push(ok ? 1 : 0); this.say(ok ? `${this.nm(a)} scores` : how === "save" ? `Saved! ${this.nm(a)} is denied` : `${this.nm(a)} misses`, ok ? "goal" : "miss", s.turn); this.sfx = ok ? "goal" : "save"; this.phase = "dead"; this.dt = 1.9; this.ball.shot = null; this.ball.own = null; }
  soNext() {
    const s = this.so, A = s.s[0], B = s.s[1], a = sum(A), b = sum(B), la = 5 - A.length, lb = 5 - B.length; let done = false;
    if (A.length <= 5 && B.length <= 5 && (a > b + Math.max(0, lb) || b > a + Math.max(0, la))) done = true; if (A.length >= 5 && A.length === B.length && a !== b) done = true;
    if (done) { this.m.pens = [a, b]; this.phase = "full"; this.so.done = true; return; }
    s.turn = 1 - s.turn; this.soSetup();
  }
  /* Copy what the engine needs once the match is over. */
  finish() { this.m.minute = 90; this.m.ctrl = {}; for (const [id, t] of Object.entries(this.ctrlT)) this.m.ctrl[id] = t; const t = this.m.pacc[0] + this.m.pacc[1]; if (!t) this.m.pacc = [1, 1]; for (const i of [0, 1]) for (const a of this.ag[i]) P(a.id).fitness = clamp(P(a.id).fitness, 30, 100); return finishMatch(this.m); }
}
