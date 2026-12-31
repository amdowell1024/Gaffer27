/* Gaffer 27 - plays a match on screen: stage, touch controls, camera, replays, sound, touchline menus. */
"use strict";
let threeLoad = null;
function loadThree() {
  if (window.THREE) return Promise.resolve();
  return threeLoad || (threeLoad = new Promise((ok, no) => { const s = document.createElement("script"); s.src = "three.min.js"; s.onload = () => window.THREE ? ok() : no(new Error("3D library missing")); s.onerror = () => { threeLoad = null; no(new Error("3D library did not load")); }; document.head.appendChild(s); }));
}

/* All sound is generated, nothing is downloaded. */
const Sound = {
  on: true, ctx: null,
  start() { try { if (!this.ctx) { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); const c = this.ctx, n = c.sampleRate * 3, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { l = l * .97 + (Math.random() * 2 - 1) * .03; d[i] = l * 6; } this.noise = b; this.master = c.createGain(); this.master.connect(c.destination); const s = c.createBufferSource(); s.buffer = b; s.loop = true; const f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 620; f.Q.value = .5; this.bed = c.createGain(); this.bed.gain.value = 0; s.connect(f); f.connect(this.bed); this.bed.connect(this.master); s.start(); } this.ctx.resume(); this.mute(!this.on); } catch (e) { this.ctx = null; } },
  mute(m) { if (this.ctx) this.master.gain.value = m ? 0 : .8; },
  crowd(v) { if (this.ctx) this.bed.gain.setTargetAtTime(v, this.ctx.currentTime, .5); },
  tone(f, t, d, g, type) { const c = this.ctx, o = c.createOscillator(), a = c.createGain(); o.type = type || "sine"; o.frequency.value = f; a.gain.setValueAtTime(0, c.currentTime + t); a.gain.linearRampToValueAtTime(g, c.currentTime + t + .01); a.gain.exponentialRampToValueAtTime(.001, c.currentTime + t + d); o.connect(a); a.connect(this.master); o.start(c.currentTime + t); o.stop(c.currentTime + t + d + .05); return o; },
  burst(f, d, g) { const c = this.ctx, s = c.createBufferSource(), a = c.createGain(), q = c.createBiquadFilter(); s.buffer = this.noise; q.type = "bandpass"; q.frequency.value = f; q.Q.value = .6; a.gain.setValueAtTime(.01, c.currentTime); a.gain.linearRampToValueAtTime(g, c.currentTime + .12); a.gain.exponentialRampToValueAtTime(.001, c.currentTime + d); s.connect(q); q.connect(a); a.connect(this.master); s.start(0, Math.random() * 2); s.stop(c.currentTime + d); },
  scuff(g) { const c = this.ctx, s = c.createBufferSource(), a = c.createGain(), q = c.createBiquadFilter(); s.buffer = this.noise; q.type = "highpass"; q.frequency.value = 900; a.gain.setValueAtTime(g * 5, c.currentTime); a.gain.exponentialRampToValueAtTime(.001, c.currentTime + .22); s.connect(q); q.connect(a); a.connect(this.master); s.start(0, Math.random() * 2); s.stop(c.currentTime + .25); },
  play(k) {
    if (!this.ctx || !this.on || !k) return;
    if (k === "kick" || k === "shot") { const o = this.tone(k === "shot" ? 150 : 120, 0, .1, k === "shot" ? .5 : .22, "triangle"); o.frequency.exponentialRampToValueAtTime(45, this.ctx.currentTime + .1); }
    else if (k === "thud" || k === "tackle") { const h = k === "tackle", o = this.tone(h ? 105 : 78, 0, h ? .16 : .12, h ? .6 : .32, "sine"); o.frequency.exponentialRampToValueAtTime(34, this.ctx.currentTime + .14); this.scuff(h ? .5 : .16); }
    else if (k === "whistle") { this.tone(2350, 0, .32, .1, "square"); this.tone(2420, 0, .32, .08, "square"); }
    else if (k === "goal") this.burst(720, 4.5, 1.5); else if (k === "save") { this.burst(560, 1.4, .8); this.tone(90, 0, .12, .3, "triangle"); } else if (k === "post") { this.tone(880, 0, .5, .25, "triangle"); this.burst(560, 1.2, .7); }
  },
};

const TIPS = `<div class="how"><div><b>Stick</b><span>Push it a little to jog, all the way to sprint. It stays where it is.</span></div><div><b>With the ball</b><span>A shoots, B passes, C plays it through. Hold for more power. Hold C for a lob or cross.</span></div><div><b>Without the ball</b><span>A slide tackles, B (hold) closes down and tackles, C switches player.</span></div><div><b>Aiming</b><span>Point the stick where the pass should go. For shots, up or down picks the corner, more power goes higher.</span></div><div><b>Your keeper</b><span>B rolls or throws it to a team-mate, C chips it, A kicks long: hold it for distance. A pass back to him must be played with his feet.</span></div><div><b>First time</b><span>Press while the pass is still coming and he hits it first time.</span></div><div><b>Skill move</b><span>Swipe on the grass on the right side while you have the ball.</span></div><div><b>Tactics</b><span>Tap the bar at the bottom to go more attacking or more careful.</span></div><div><b>Keep the screen still</b><span>Swipe down from the top right corner of your iPhone and turn on the rotation lock. The match stays sideways.</span></div></div>`;

function playMatch3D(m, o) {
  return loadThree().then(() => new Promise((done, fail) => {
    const us = o.si, E = h => String(h).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])), set = S.settings;
    const st = document.createElement("div"); st.id = "stage";
    const [H, A] = m.sides, kits = matchKits(H.key, A.key), hc = C(H.key), ac = C(A.key);
    st.innerHTML = `<canvas id="gl"></canvas><div id="fade"></div>
      <div class="hudt"><button id="pz" aria-label="Pause"><i></i><i></i></button><div class="scb"><i style="background:${kits[0].a}"></i><b>${E(clubCode(H.key))}</b><strong id="sc">0–0</strong><b>${E(clubCode(A.key))}</b><i style="background:${kits[1].a}"></i></div><span id="ck">00:00</span></div>
      <div id="tk" aria-live="polite"></div><div id="pin2" class="pin2"></div><div id="tag"><span></span></div>
      <div id="joy"><i></i></div>
      ${["c", "b", "a"].map(k => `<div class="ab3" id="k${k}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47"/></svg><b>${k.toUpperCase()}</b><span></span></div>`).join("")}
      <button id="ment"></button><div id="hint"></div><button id="skipR">Skip replay</button><div id="panel" hidden></div>`;
    document.body.appendChild(st); document.documentElement.classList.add("inmatch");
    const q = s => st.querySelector(s); let rot = 0, side = 90, R = null, sim, raf = 0, over = false, dpr = 1;
    /* The match is always drawn sideways. If the phone reports upright, the picture is turned to sit where it was, so nothing jumps. */
    const fit = () => {
      const w = innerWidth, h = innerHeight, ang = screen.orientation && screen.orientation.type ? (screen.orientation.type === "landscape-secondary" ? -90 : screen.orientation.type === "landscape-primary" ? 90 : 0) : +window.orientation || 0;
      if (w >= h && ang) side = typeof window.orientation === "number" && Math.abs(window.orientation) === 90 ? window.orientation : ang; rot = h > w ? side : 0;
      st.classList.toggle("rot", !!rot); st.classList.toggle("rotl", rot < 0); const W = rot ? h : w, K = rot ? w : h; st.style.width = W + "px"; st.style.height = K + "px"; st.style.transform = rot > 0 ? `translate(${w}px,0) rotate(90deg)` : rot < 0 ? `translate(0,${h}px) rotate(-90deg)` : "none"; st.style.setProperty("--u", clamp(K, 300, 560) / 100 + "px");
      if (R && (st.W !== W || st.H !== K || st.D !== dpr)) { st.D = dpr; R.setPixelRatio(dpr); R.setSize(W, K, false); cam.aspect = W / K; cam.updateProjectionMatrix(); } st.W = W; st.H = K; place();
    };
    let fitQ = 0; const refit = () => { cancelAnimationFrame(fitQ); fitQ = requestAnimationFrame(fit); };
    /* Controls sit at fixed spots, worked out once per screen size. */
    const pads = {}; const place = () => { const css = getComputedStyle(st), px = k => parseFloat(css.getPropertyValue(k)) || 0, jb = q("#joy"); void px; pads.joy = [jb.offsetLeft + jb.offsetWidth / 2, jb.offsetTop + jb.offsetHeight / 2, jb.offsetWidth / 2]; for (const k of "abc") { const e = q("#k" + k); pads[k] = [e.offsetLeft + e.offsetWidth / 2, e.offsetTop + e.offsetHeight / 2, e.offsetWidth / 2]; } };
    let gq = 3; const quality = () => { R.shadowMap.enabled = gq > 0; R.shadowMap.type = gq > 1 ? THREE.PCFShadowMap : THREE.BasicShadowMap; return Math.min(devicePixelRatio || 1, [1, 1.35, 1.7, 2][gq]); };
    let scene, cam, rig, ball, bs, ring, ring2, stad, trail, mud, offA, offB;
    try {
      R = new THREE.WebGLRenderer({ canvas: q("#gl"), antialias: true, powerPreference: "high-performance" }); scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(30, 2, .5, 400);
      gq = set.gq == null ? 3 : set.gq; dpr = quality(); R.toneMapping = THREE.NoToneMapping;
      const time = rc(["day", "day", "dusk", "night", "night"]), rain = rnd() < .16; stad = buildStadium(scene, time, kits, hc.stadium || hc.name, rain);
      rig = new Rig(scene, 23); ball = ballMesh(); ball.scale.setScalar(1.18); scene.add(ball); bs = new THREE.Mesh(new THREE.CircleGeometry(.17, 14).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .4, depthWrite: false })); scene.add(bs);
      const rm = (r1, r2, c, op) => { const x = new THREE.Mesh(new THREE.RingGeometry(r1, r2, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false })); x.renderOrder = 2; scene.add(x); return x; }; ring = rm(.62, .82, "#ffd21f", .95); ring2 = rm(.5, .62, "#ffffff", .75);
      mud = new Turf(scene); const ln = c => { const x = new THREE.Mesh(new THREE.PlaneGeometry(.16, HW * 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .9, depthWrite: false })); x.renderOrder = 3; x.visible = false; scene.add(x); return x; }; offA = ln("#38b6ff"); offB = ln("#ff5a1f"); // offside graphic: the defenders' line and the attacker's
      trail = new THREE.Line(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(14 * 3), 3)), new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: .5 })); trail.frustumCulled = false; scene.add(trail);
    } catch (e) { st.remove(); document.documentElement.classList.remove("inmatch"); if (R) R.dispose(); fail(e); return; }
    fit(); addEventListener("resize", refit); addEventListener("orientationchange", refit);
    try { const el = document.documentElement; if (screen.orientation && screen.orientation.lock && el.requestFullscreen && /Android/i.test(navigator.userAgent)) el.requestFullscreen().then(() => screen.orientation.lock("landscape")).catch(() => { }); } catch (e) { }
    q("#gl").addEventListener("webglcontextlost", e => { e.preventDefault(); if (!over) { paused = true; panel(`<h2>Graphics paused</h2><p>iOS reclaimed the graphics memory. The assistant can finish the match from here.</p>`, [["Finish the match", () => simRest()]]); } });

    sim = new MatchSim(m, { userSide: us, mode: o.mode, lock: o.lock, diff: o.mode === "watch" && us >= 0 ? [-1.6, -.8, 0, .8, 1.6][simLevel()] : DIFFS[set.diff][1], halfSecs: set.half * 60, offside: set.offside, autoSubs: set.autoSubs });
    if (o.boost) sim.boost[us] = o.boost, sim.sync();
    const slotOf = new Map(); let dressed = "";
    const dress = () => { const key = sim.all.map(a => a.id).join(); if (key === dressed) return; dressed = key; slotOf.clear(); for (let i = 0; i < 22; i++) if (rig.info[i]) rig.hide(i); let i = 0; for (let t = 0; t < 2; t++) { shirtNumbers(m.sides[t].key); const c = C(m.sides[t].key), cap = (c.tk && c.tk.cap && sim.ag[t].some(a => a.id === c.tk.cap)) ? c.tk.cap : (sim.ag[t].slice().sort((x, y) => P(y.id).age * .4 + P(y.id).ovr - P(x.id).age * .4 - P(x.id).ovr)[0] || {}).id; for (const a of sim.ag[t]) { const p = P(a.id); rig.dress(i, { look: lookOf(p), kit: kits[t], num: p.num, name: p.name.split(" ").slice(-1)[0], gk: a.gk, ht: p.ht || 181, cap: a.id === cap, left: p.ft === "L" }); slotOf.set(a, i++); } } const rk = ["#15181c", "#f4e04a", "#ff7ac0", "#7fe0d2"].sort((x, y) => Math.min(...kits.map(k => hexDist(k.a, y))) - Math.min(...kits.map(k => hexDist(k.a, x))))[0]; rig.dress(22, { look: { skin: 2, hair: 2, hc: 1, beard: 0, boots: 1, sl: 0, so: 0, band: 0, glove: 0, build: 0, cele: 0 }, kit: { a: rk, b: rk === "#15181c" ? "#f4f4f1" : "#15181c", s: "#15181c", gk: rk, pat: "plain" }, num: "", name: "", ht: 183 }); rig.vis(); };
    dress(); Sound.on = set.sound; Sound.start(); Sound.crowd(.16);

    // ---------------- input: one fixed stick, three fixed buttons
    const I = sim.inp, keys = {}, held = {}, touch = new Map(); let behind = false, stick = [0, 0], ctx = "", ours = false, oursT = 0;
    const knob = q("#joy i"), jb = q("#joy"), kb = { a: q("#ka"), b: q("#kb"), c: q("#kc") }, arc = {}; for (const k of "abc") arc[k] = kb[k].querySelector("circle");
    const toStage = (x, y) => rot > 0 ? [y, innerWidth - x] : rot < 0 ? [innerHeight - y, x] : [x, y];
    const LAB = { att: ["Shoot", "Pass", "Through"], def: ["Slide tackle", "Pressure", "Switch player"], one: ["Slide tackle", "Pressure", ""], call: ["", "Call for it", ""], gkh: ["Long kick", "Throw", "Chip"], gkf: ["Long kick", "Pass", "Chip"], set: ["Shoot", "Pass", "Lob"], corner: ["Cross", "Short", ""], pen: ["Shoot", "", ""], throw: ["", "Throw", "Long throw"], wait: ["", "", ""] }, KICK = ["att", "gkh", "gkf", "set", "corner", "pen", "throw"], MAXH = 640;
    /* What a button does is settled when the finger lands, so a change of possession can't turn a pass into a slide. */
    const down = k => {
      if (held[k] || paused || rep) return; const n = "abc".indexOf(k), lab = (LAB[ctx] || LAB.wait)[n]; kb[k].classList.add("dn"); if (navigator.vibrate) navigator.vibrate(8);
      const h = held[k] = { t: performance.now(), ctx, kick: null }; if (!lab) return;
      if (KICK.includes(ctx)) { h.kick = ctx === "corner" ? (k === "a" ? "lob" : "pass") : ctx === "throw" ? (k === "b" ? "pass" : "lob") : ctx === "set" && k === "c" ? "lob" : { a: "shoot", b: "pass", c: "through" }[k]; }
      else if (k === "a") I.q.push({ k: "slide" }); else if (k === "b") { if (ctx === "call") { I.q.push({ k: "call" }); toastT("You call for the ball"); } else I.press = true; } else if (k === "c") I.q.push({ k: "switch" });
    };
    const fire = k => { const h = held[k]; if (!h || !h.kick) return; const ms = performance.now() - h.t, p = clamp((ms - 90) / (MAXH - 90), 0, 1); let a = h.kick; h.kick = null; arc[k].style.strokeDashoffset = 296; if (a === "through" && ms > 260) a = "lob"; I.q.push({ k: a, p: a === "lob" && h.ctx === "att" ? clamp((ms - 260) / 380, 0, 1) : p }); };
    const up = k => { if (!held[k]) return; fire(k); delete held[k]; kb[k].classList.remove("dn"); arc[k].style.strokeDashoffset = 296; if (k === "b") I.press = false; };
    const drop = k => { if (held[k]) held[k].kick = null; up(k); };
    const joyMove = (x, y) => { const [cx, cy, r] = pads.joy, t = r * .62; let dx = x - cx, dy = y - cy; const L = Math.hypot(dx, dy) || 1, m = Math.min(1, L / t); dx /= L; dy /= L; stick = m < .16 ? [0, 0] : [dx * m, dy * m]; knob.style.transform = `translate(${dx * Math.min(L, t)}px,${dy * Math.min(L, t)}px)`; };
    const joyOff = () => { stick = [0, 0]; knob.style.transform = ""; jb.classList.remove("on"); };
    const tDown = (id, cx, cy) => {
      const [x, y] = toStage(cx, cy);
      if (x < st.W * .46) { for (const v of touch.values()) if (v.k === "joy") return; touch.set(id, { k: "joy" }); jb.classList.add("on"); joyMove(x, y); return; }
      let b = null, bd = 1e9; for (const k of "abc") { const [px, py, r] = pads[k], d = Math.hypot(x - px, y - py) / r; if (d < bd) { bd = d; b = k; } }
      if (bd < 1.75) { touch.set(id, { k: b }); down(b); } else touch.set(id, { k: "swipe", x, y });
    };
    const tMove = (id, cx, cy) => { const v = touch.get(id); if (!v) return; const [x, y] = toStage(cx, cy); if (v.k === "joy") joyMove(x, y); else if (v.k === "swipe" && !v.done && Math.hypot(x - v.x, y - v.y) > 34) { v.done = 1; I.q.push({ k: "skill" }); } };
    const tUp = (id, cancel) => { const v = touch.get(id); if (!v) return; touch.delete(id); if (v.k === "joy") joyOff(); else if (v.k !== "swipe") cancel ? drop(v.k) : up(v.k); };
    const letGo = () => { for (const id of [...touch.keys()]) tUp(id, true); for (const k of "abc") drop(k); for (const k in keys) delete keys[k]; joyOff(); };
    const ui = t => t.closest && t.closest("#panel,button"), each = (e, f) => { for (const t of e.changedTouches) f(t); };
    st.addEventListener("touchstart", e => { if (ui(e.target)) return; e.preventDefault(); each(e, t => tDown(t.identifier, t.clientX, t.clientY)); }, { passive: false });
    st.addEventListener("touchmove", e => { if (e.target.closest && e.target.closest("#panel")) return; e.preventDefault(); each(e, t => tMove(t.identifier, t.clientX, t.clientY)); }, { passive: false });
    st.addEventListener("touchend", e => { if (!ui(e.target)) e.preventDefault(); each(e, t => tUp(t.identifier)); }, { passive: false }); st.addEventListener("touchcancel", e => each(e, t => tUp(t.identifier, true)));
    const mm = e => tMove("m", e.clientX, e.clientY), mu = () => tUp("m"); st.addEventListener("mousedown", e => { if (!ui(e.target)) { e.preventDefault(); tDown("m", e.clientX, e.clientY); } }); addEventListener("mousemove", mm); addEventListener("mouseup", mu); addEventListener("blur", letGo);
    st.addEventListener("contextmenu", e => e.preventDefault()); for (const g of ["gesturestart", "gesturechange", "dblclick"]) st.addEventListener(g, e => e.preventDefault());
    const KB = { KeyK: "a", KeyJ: "b", KeyL: "c" }, kd = e => { if (e.repeat || paused) return; if (e.code === "Escape") return pause(); keys[e.code] = 1; if (e.code === "Space") { e.preventDefault(); I.q.push({ k: "skill" }); } if (KB[e.code]) { e.preventDefault(); down(KB[e.code]); } }, ku = e => { delete keys[e.code]; if (KB[e.code]) up(KB[e.code]); };
    addEventListener("keydown", kd); addEventListener("keyup", ku);
    const readStick = () => { let [x, y] = stick, kbd = false; if (keys.KeyA || keys.ArrowLeft) { x = -1; kbd = true; } if (keys.KeyD || keys.ArrowRight) { x = 1; kbd = true; } if (keys.KeyW || keys.ArrowUp) { y = -1; kbd = true; } if (keys.KeyS || keys.ArrowDown) { y = 1; kbd = true; } const L = Math.hypot(x, y); I.sprint = kbd ? !!keys.ShiftLeft : L > .9; if (L > 1) { x /= L; y /= L; } if (behind) { I.x = -y; I.z = x; } else { I.x = x; I.z = y; } };
    const context = () => {
      const b = sim.ball, u = sim.uc; if (sim.us < 0 || sim.mode === "watch") return "watch"; if (sim.phase === "goal" || (sim.so && sim.phase !== "set")) return "wait";
      if (sim.phase === "set") return sim.userTakes() ? ({ pen: "pen", throw: "throw", corner: "corner", goalkick: "gkf" }[sim.set.type] || "set") : sim.set.si === us ? (sim.live ? "wait" : "att") : "def"; if (!u) return "wait"; if (u.gk && b.own === u) return sim.hands(u) ? "gkh" : "gkf"; if (sim.phase === "set" && u.gk) return "gkf";
      const now = b.own ? b.own.si === us : sim.target ? sim.target.si === us : b.last ? b.last.si === us && b.kind !== "loose" : ours; if (now !== ours && (b.own || time - oursT > .3)) { ours = now; oursT = time; }
      if (sim.mode === "one") return b.own === u || (!b.own && sim.target === u) ? "att" : ours ? "call" : "one"; return ours ? "att" : "def";
    };
    const labels = () => { const c = context(); if (c === ctx) return; ctx = c; const L = LAB[c] || LAB.wait; "abc".split("").forEach((k, i) => { kb[k].lastChild.textContent = L[i]; kb[k].classList.toggle("off", !L[i]); }); st.classList.toggle("watch", c === "watch"); st.classList.toggle("def", c === "def" || c === "one"); hint.textContent = c === "pen" ? "Aim with the stick, hold A for height" : c === "corner" ? "Aim with the stick, then cross it" : c === "throw" ? "Throw-in" : c === "set" ? { fk: "Free kick", goalkick: "Goal kick", kickoff: "Kick-off: tap Pass" }[sim.set.type] || "" : ""; };

    // ---------------- hud
    const tk = q("#tk"), tag = q("#tag"), tagT = q("#tag span"), pin2 = q("#pin2"), hint = q("#hint"), mt = q("#ment"); let li = 0, tkT = 0, tagN = null;
    const toastT = (t, k) => { tk.textContent = t; tk.className = "on " + (k || ""); tkT = 2.6; };
    const mentL = () => { const s = m.sides[us]; if (!s || !o.user) { mt.style.display = "none"; return; } mt.textContent = MENT[s.tactic.m || 0]; mt.dataset.m = s.tactic.m || 0; };
    mt.addEventListener("pointerup", () => { const t = m.sides[us].tactic; t.m = (t.m || 0) >= 2 ? -2 : (t.m || 0) + 1; m.dirty = true; mentL(); }); mentL();
    const hud = () => {
      q("#sc").textContent = `${H.goals}–${A.goals}`; const cl = Math.min(sim.clock, sim.half * 45), p2 = x => String(x).padStart(2, "0"); q("#ck").textContent = sim.so ? `Pens ${sum(sim.so.s[0])}–${sum(sim.so.s[1])}` : `${p2(Math.floor(cl))}:${p2(Math.floor(cl % 1 * 60))}`;
    };
    const pv = new THREE.Vector3(), project = (x, y, z, el) => { const v = pv.set(x, y, z).project(cam); if (v.z > 1) { el.style.opacity = 0; return; } el.style.opacity = 1; el.style.transform = `translate(${(v.x + 1) / 2 * st.W}px,${(1 - v.y) / 2 * st.H}px) translate(-50%,-100%)`; };

    // ---------------- panels (rotate with the stage)
    const pn = q("#panel"); let paused = false;
    function panel(html, btns, wide) { pn.hidden = false; pn.innerHTML = `<div class="pbox${wide ? " wide" : ""}"><div class="pin">${html}</div><div class="pbt">${btns.map((b, i) => `<button data-i="${i}" class="${i === 0 ? "pri" : ""}">${E(b[0])}</button>`).join("")}</div></div>`; pn.querySelectorAll(".pbt button").forEach(b => b.onclick = () => btns[+b.dataset.i][1]()); }
    const closeP = () => { mentL(); pn.hidden = true; pn.innerHTML = ""; paused = false; last = 0; Sound.start(); };
    const stats = () => { const s = sim.stat, tot = m.pacc[0] + m.pacc[1] || 1, r = (l, a, b) => `<tr><td>${a}</td><th>${l}</th><td>${b}</td></tr>`; return `<table class="ms">${r("Possession", Math.round(m.pacc[0] / tot * 100) + "%", Math.round(m.pacc[1] / tot * 100) + "%")}${r("Shots", H.shots, A.shots)}${r("On target", H.onT, A.onT)}${r("Passes completed", s[0].comp, s[1].comp)}${r("Tackles won", s[0].tack, s[1].tack)}${r("Corners", s[0].corners, s[1].corners)}${r("Fouls", s[0].fouls, s[1].fouls)}</table>`; };
    const score = () => `<div class="big">${E(short(hc))} <b>${H.goals}–${A.goals}</b> ${E(short(ac))}</div>`, goals = () => { const f = s => s.scorers.map(([mn, id]) => `${E(P(id).name.split(" ").slice(-1)[0])} ${mn}'`).join(", "); return H.scorers.length + A.scorers.length ? `<p class="gs">${[f(H), f(A)].filter(Boolean).join(" · ")}</p>` : ""; };
    const T = () => us >= 0 && o.user;
    const pause = () => { if (over || !pn.hidden) return; letGo(); paused = true; Sound.crowd(.04); menu(); };
    const back = [["Back", () => half ? halfTime() : menu()]]; let half = false;
    const menu = () => panel(`<h2>Paused</h2>${score()}<div class="opt">${T() ? `<button data-p="sub">Substitutions (${m.sides[us].subs}/5)</button><button data-p="tac">Tactics</button>` : ""}<button data-p="how">How to play</button><button data-p="cam">Camera: ${E(set.cam)}</button><button data-p="snd">Sound: ${set.sound ? "on" : "off"}</button><button data-p="sim">Simulate the rest</button></div>`, [["Resume", closeP]], true) || wire();
    const wire = () => pn.querySelectorAll("[data-p]").forEach(b => b.onclick = () => ({ sub: subs, tac: tactics, how: () => panel(`<h2>How to play</h2>${TIPS}`, back, true), cam: () => { set.cam = { broadcast: "close", close: "high", high: "end to end", "end to end": "broadcast" }[set.cam] || "broadcast"; menu(); }, snd: () => { set.sound = Sound.on = !set.sound; Sound.mute(!set.sound); menu(); }, sim: () => panel(`<h2>Simulate the rest?</h2><p>The assistant plays out the remaining minutes and you go to full time.</p>`, [["Simulate", simRest], ["Cancel", () => half ? halfTime() : menu()]]) })[b.dataset.p]());
    let outSel = null;
    const subs = () => { const s = m.sides[us]; panel(`<h2>Substitutions ${s.subs}/5</h2><div class="cols"><div><h4>On the pitch</h4>${sim.ag[us].map(a => `<button class="pl ${outSel === a.id ? "on" : ""}" data-o="${a.id}"><i>${a.slot}</i><span>${E(P(a.id).name)}</span><em class="${a.st < .55 ? "lo" : ""}">${Math.round(a.st * 100)}%</em><b>${(s.ratings[a.id] || 6.5).toFixed(1)}</b></button>`).join("")}</div><div><h4>${outSel ? "Bring on" : "Pick who comes off first"}</h4>${s.bench.filter(b => avail(P(b))).map(b => `<button class="pl" data-n="${b}" ${outSel ? "" : "disabled"}><i>${pos0(P(b))}</i><span>${E(P(b).name)}</span><b>${P(b).ovr}</b></button>`).join("")}</div></div>`, back, true); pn.querySelectorAll("[data-o]").forEach(b => b.onclick = () => { outSel = +b.dataset.o; const y = pn.querySelector(".pin").scrollTop; subs(); pn.querySelector(".pin").scrollTop = y; }); pn.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { if (s.subs >= 5) return toastT("All five changes used"); m.minute = sim.min(); if (substitute(m, us, outSel, +b.dataset.n)) { toastT(`${P(+b.dataset.n).name} replaces ${P(outSel).name}`, "sub"); if (sim.lock === outSel && sim.mode === "one") sim.lock = +b.dataset.n; outSel = null; sim.sync(); dress(); } subs(); }); };
    const tactics = () => { const t = m.sides[us].tactic, sg = (l, k, d, v) => `<div class="tg"><label>${l}</label><div>${v.map(x => `<button data-t="${k}:${x}" class="${(t[k] || 0) === x ? "on" : ""}">${d[x]}</button>`).join("")}</div></div>`; panel(`<h2>Touchline instructions</h2>${sg("Mentality", "m", MENT, [-2, -1, 0, 1, 2])}${sg("Pressing", "p", PRESS, [-1, 0, 1])}${sg("Tempo", "t", TEMPO, [-1, 0, 1])}${sg("Width", "w", WIDTH, [-1, 0, 1])}${sg("Back line", "l", LINE, [-1, 0, 1])}<div class="tg"><label>Shape</label><div>${Object.keys(FORMS).map(f => `<button data-f="${f}" class="${t.f === f ? "on" : ""}">${f}</button>`).join("")}</div></div>`, back, true); pn.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { const [k, x] = b.dataset.t.split(":"); t[k] = +x; m.dirty = true; keep(tactics); }); pn.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { reshape(m.sides[us], b.dataset.f); m.dirty = true; sim.sync(); dress(); keep(tactics); }); };
    const keep = f => { const y = pn.querySelector(".pin").scrollTop; f(); pn.querySelector(".pin").scrollTop = y; };
    const halfTime = () => { half = true; paused = true; Sound.crowd(.05); panel(`<h2>Half-time</h2>${score()}${goals()}${stats()}<div class="opt">${T() ? `<button data-p="sub">Substitutions (${m.sides[us].subs}/5)</button><button data-p="tac">Tactics</button>${o.talked ? "" : `<button data-p="talk">Team talk</button>`}` : ""}<button data-p="sim">Simulate the rest</button></div>`, [["Second half", () => { half = false; sim.secondHalf(); closeP(); Sound.crowd(.16); }]], true); wire2(); };
    const wire2 = () => { wire(); const b = pn.querySelector('[data-p="talk"]'); if (b) b.onclick = () => { const s = m.sides[us], z = m.sides[1 - us], cx = s.goals > z.goals ? "winning" : s.goals < z.goals ? "losing" : "drawing"; panel(`<h2>Team talk</h2><p>You are ${cx}.</p><div class="opt">${["Calm: enjoy it", "Motivate: show what you can do", "Demand more", "Passionate: fight for the badge"].map((x, i) => `<button data-k="${i}">${x}</button>`).join("")}</div>`, back); pn.querySelectorAll("[data-k]").forEach(k => k.onclick = () => { const [v, re] = talkEffect(+k.dataset.k, cx); o.talked = true; sim.boost[us] = v * 1.5; s.talk = talkMult(v, S.mgr.skills.Motivation); sim.sync(); halfTime(); toastT(re); }); }; };
    const end = r => { if (over) return; over = true; cancelAnimationFrame(raf); Sound.crowd(0); removeEventListener("resize", refit); removeEventListener("orientationchange", refit); cancelAnimationFrame(fitQ); removeEventListener("blur", letGo); removeEventListener("mousemove", mm); removeEventListener("mouseup", mu); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); removeEventListener("keydown", kd); removeEventListener("keyup", ku); document.removeEventListener("visibilitychange", vis); try { rig.dispose(); scene.traverse(x => { if (x.geometry) x.geometry.dispose(); if (x.material) { if (x.material.map) x.material.map.dispose(); x.material.dispose(); } }); R.dispose(); R.forceContextLoss(); } catch (e) { } st.remove(); document.documentElement.classList.remove("inmatch"); done(r); };
    const simRest = () => { m.minute = sim.min(); if (!sim.so) playUntil(m, 90, us, true); sim.finish(); if (needPens(o.cup, H.goals, A.goals) && !m.pens) m.pens = simPens(); end({ m }); };
    const fullTime = () => {
      if (needPens(o.cup, H.goals, A.goals) && !m.pens) { paused = true; panel(`<h2>All square</h2>${score()}<p>${o.cup.k === "l2" ? "Level over the two legs. " : ""}It goes to penalties.</p>`, [["Take the shootout", () => { sim.startShootout(); closeP(); }]]); return; }
      paused = true; sim.finish(); Sound.crowd(.05); const best = Object.entries(m.sides[Math.max(0, us)].ratings).sort((x, y) => y[1] - x[1])[0];
      panel(`<h2>Full-time</h2>${score()}${m.pens ? `<p>${m.pens[0]}–${m.pens[1]} on penalties</p>` : ""}${goals()}${stats()}${best ? `<p>Your best player: <b>${E(P(+best[0]).name)}</b> (${best[1].toFixed(1)})</p>` : ""}`, [["Continue", () => end({ m })]], true);
    };
    const vis = () => { if (document.hidden) pause(); }; document.addEventListener("visibilitychange", vis); q("#pz").addEventListener("pointerup", pause);

    // ---------------- replay
    const ST = ["run", "slide", "down", "dive", "jump", "cele", "fall"], buf = []; let rep = null, snapN = 0;
    const snap = () => { if (snapN++ & 1) return; const F = new Float32Array(23 * 14 + 3); F.fill(-1); for (const a of sim.all) { const i = slotOf.get(a); if (i == null) continue; F.set([i, a.x, a.z, a.f, a.speed, ST.indexOf(a.state), a.t, a.kt, a.dv || 0, a.dy || 0, (a.big ? 1 : 0) + (holds(a) ? 2 : 0) + (a.gk ? 4 : 0), 0, a.bx || 0, a.bz || 0], i * 14); } F.set([22, ref.x, ref.z, ref.f, ref.speed, 0, 0, 9, 0, 0, 0, 0, 0, 0], 22 * 14); F.set([sim.ball.x, sim.ball.y, sim.ball.z], 23 * 14); buf.push(F); if (buf.length > 165) buf.shift(); };
    const holds = a => a.gk && sim.ball.own === a && sim.phase === "play" && sim.hands(a);
    const playFrame = () => { const n = rep.f.length - 1, i = Math.min(n - 1, Math.floor(rep.i)), t = clamp(rep.i - i, 0, 1), A = rep.f[i], B = rep.f[i + 1]; for (let k = 0; k < 23; k++) { const o = k * 14; if (A[o] < 0 || !rig.info[k]) continue; const far = Math.hypot(B[o + 1] - A[o + 1], B[o + 2] - A[o + 2]) > 2, L = q => far || B[o] < 0 ? A[o + q] : lerp(A[o + q], B[o + q], t); rig.pose(k, { x: L(1), z: L(2), f: far ? A[o + 3] : A[o + 3] + angDiff(A[o + 3], B[o + 3]) * t, y: 0, speed: L(4), state: ST[A[o + 5]], t: A[o + 6], kt: B[o + 7] < A[o + 7] ? A[o + 7] : L(7), dv: A[o + 8], dy: A[o + 9], bx: L(12), bz: L(13), big: A[o + 10] & 1, hold: A[o + 10] & 2, ready: A[o + 10] & 4 }, time); } const b = 23 * 14, far = Math.hypot(B[b] - A[b], B[b + 2] - A[b + 2]) > 3, w = q => far ? A[b + q] : lerp(A[b + q], B[b + q], t); return [w(0), w(1), w(2)]; };
    const startReplay = () => { if (buf.length < 40) return; letGo(); rep = { f: buf.slice(-135), i: 0, end: Math.sign(sim.ball.x) || 1 }; st.classList.add("rep"); tk.className = ""; }; const stopReplay = () => { rep = null; camera.cut = true; st.classList.remove("rep"); }; q("#skipR").addEventListener("pointerup", stopReplay);

    // ---------------- camera
    const cp = new THREE.Vector3(0, 22, 58), cl = new THREE.Vector3(); let fov = 30;
    const camera = dt => {
      const b = { x: B0[0], y: B0[1], z: B0[2], own: sim.ball.own, vx: sim.ball.vx }, se = sim.phase === "set" ? sim.set : null, d = us >= 0 ? 1 : 0; let x, y, z, lx, ly = 0, lz, f = 30, k = 3.2; behind = false;
      if (rep) { const F = B0; const tx = lerp(F[0], rep.end * HL, .35), tz = F[2] * .6; rep.l = rep.l ? [lerp(rep.l[0], tx, 1 - Math.exp(-5 * dt)), lerp(rep.l[1], tz, 1 - Math.exp(-5 * dt))] : [tx, tz]; cam.position.set(rep.end * (HL - 14), 3.1, 19); cam.lookAt(rep.l[0], .95, rep.l[1]); cam.fov = 34; cam.updateProjectionMatrix(); return; }
      const own = sim.userTakes() && se && (se.type === "pen" || (se.type === "fk" && d && HL - se.x < 32));
      if (own || (sim.so && us >= 0)) { const e = Math.sign(se ? se.x : sim.ball.x || 1), sx = se ? se.x : e * (HL - 11), sz = se ? se.z : 0; behind = own; x = sx - e * 9.5; z = sz * 1.06 + 2.6; y = 4.4; lx = e * HL; lz = sz * .1 + .3; ly = .5; f = 34; k = 9; }
      else {
        const lead = clamp((b.own ? b.own.vx : b.vx * .45) * .45, -4.5, 4.5), c = set.cam; const m0 = sim.uc && sim.mode === "one" ? sim.uc : null, bx = m0 ? lerp(b.x, m0.x, .4) : b.x, bz = m0 ? lerp(b.z, m0.z, .4) : b.z;
        if (c === "end to end") { behind = true; const e = 1; x = bx - e * 21; z = bz * .82; y = 12.5; lx = bx + e * 9; lz = bz * .82; f = 42; }
        else { const [h, di, bk, fv] = c === "high" ? [27, 42, 1, 29] : c === "close" ? [10.5, 22, 2.6, 29] : [14, 29.5, 3.4, 27], zz = clamp(bz, -31, 31) * .82; x = se && se.type === "corner" ? Math.sign(se.x) * 46 + (se.x > 0 ? 4 : 0) : clamp(bx + lead, -43, 48); z = zz + di; y = h; lx = x; lz = zz - bk; f = fv; }
        if (sim.phase === "goal" && sim.cele) { const s = sim.cele.a; x = s.x; z = s.z + 15; y = 7; lx = s.x; lz = s.z; ly = 1; f = 30; k = 2.4; }
      }
      const q1 = camera.cut ? 1 : 1 - Math.exp(-k * dt); camera.cut = false; cp.lerp(cam.pt = new THREE.Vector3(x, y, z), q1); cl.lerp(new THREE.Vector3(lx, ly, lz), q1); fov = lerp(fov, f, q1); stad.focus(cl.x, clamp(cl.z, -20, 20)); const sh = sim.shake > 0 ? sim.shake * .25 : 0; sim.shake = Math.max(0, sim.shake - dt); cam.position.set(cp.x + ru(-sh, sh), cp.y + ru(-sh, sh), cp.z); cam.lookAt(cl); if (Math.abs(cam.fov - fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); }
    };

    // ---------------- main loop
    let last = 0, acc = 0, time = 0, fr = 0, cut = sim.cut, slow = 0, n = 0, celeT = 0, lastLast = null, hitT = 0; const tr = [];
    let B0 = [0, 0, 0]; const ref = { x: 6, z: 6, f: 0, vx: 0, vz: 0, speed: 0 };
    const refStep = dt => { const b = sim.ball, dx = b.x - 5 * (Math.sign(b.x - ref.x) || 1) - ref.x, dz = clamp(b.z * .7 + (b.z > 0 ? -7 : 7), -30, 30) - ref.z, L = Math.hypot(dx, dz), v = L < 2 ? 0 : Math.min(6.4, L * .75), k = 1 - Math.exp(-3 * dt); ref.vx += (dx / (L || 1) * v - ref.vx) * k; ref.vz += (dz / (L || 1) * v - ref.vz) * k; ref.px = ref.x; ref.pz = ref.z; ref.pf = ref.f; ref.x += ref.vx * dt; ref.z += ref.vz * dt; ref.speed = Math.hypot(ref.vx, ref.vz); ref.f += angDiff(ref.f, ref.speed > 1 ? Math.atan2(ref.vx, ref.vz) : Math.atan2(b.x - ref.x, b.z - ref.z)) * (1 - Math.exp(-7 * dt)); };
    const keep0 = () => { for (const a of sim.all) { a.px = a.x; a.pz = a.z; a.pf = a.f; } const b = sim.ball; b.px = b.x; b.py = b.y; b.pz = b.z; };
    const po = { y: 0 };
    const draw = al => { // al: how far we are between the last two simulation steps
      let px, py, pz; ring.visible = ring2.visible = false; let showTag = false, showNext = false;
      const at = (a, k) => { const c = a["p" + k]; return c == null || Math.abs(a.x - a.px) > 2 || Math.abs(a.z - a.pz) > 2 ? a[k] : k === "f" ? c + angDiff(c, a.f) * al : lerp(c, a[k], al); };
      if (rep) { [px, py, pz] = playFrame(); }
      else {
        const b = sim.ball, j = b.px == null || Math.hypot(b.x - b.px, b.z - b.pz) > 3; px = j ? b.x : lerp(b.px, b.x, al); py = j ? b.y : lerp(b.py, b.y, al); pz = j ? b.z : lerp(b.pz, b.z, al); rig.ball = { x: px, z: pz };
        const own = b.own && b.own.si;
        for (const a of sim.all) { const i = slotOf.get(a); if (i == null) continue; po.x = at(a, "x"); po.z = at(a, "z"); po.f = at(a, "f"); po.speed = a.speed; po.state = a.state; po.t = a.t; po.kt = a.kt; po.big = a.big; po.dv = a.dv; po.dy = a.dy; po.bx = a.bx; po.bz = a.bz; po.throwIn = sim.phase === "set" && sim.live && sim.taker === a && sim.set.type === "throw"; po.hold = holds(a); po.thr = a.thr; po.ready = a.gk && !po.hold && own !== a.si && Math.abs(px - a.x) < 38; rig.pose(i, po, time); }
        po.x = at(ref, "x"); po.z = at(ref, "z"); po.f = at(ref, "f"); po.speed = ref.speed; po.state = "run"; po.kt = 9; po.bx = po.bz = 0; po.big = po.throwIn = po.hold = po.ready = false; rig.pose(22, po, time);
        const u = sim.uc; if (u && sim.phase !== "goal" && ctx !== "watch") {
          const ux = at(u, "x"), uz = at(u, "z"); ring.visible = true; ring.position.set(ux, .05, uz); showTag = true; if (tagN !== u.id) { tagN = u.id; tagT.textContent = P(u.id).name.split(" ").slice(-1)[0]; } project(ux, 2.0 + (P(u.id).ht - 180) * .01, uz, tag);
          const nx = ctx === "def" && sim.next; if (nx) { showNext = true; project(at(nx, "x"), 2.02, at(nx, "z"), pin2); }
          if (ctx === "att" && (b.own === u || sim.target === u)) { const t2 = sim.aim(u, Math.hypot(I.x, I.z) > .25 ? [I.x, I.z] : null, false); if (t2) { ring2.visible = true; ring2.position.set(at(t2, "x"), .05, at(t2, "z")); } }
        }
      }
      if (!showTag) tag.style.opacity = 0; if (!showNext) pin2.style.opacity = 0;
      B0 = [px, py, pz]; rig.flush(); ball.position.set(px, py + .155, pz); if (lastLast) { const dx = px - lastLast[0], dz = pz - lastLast[1], L = Math.hypot(dx, dz); if (L > .0005 && L < 3) { spinAx.set(dz / L, 0, -dx / L); ball.rotateOnWorldAxis(spinAx, Math.min(L / .135, 1.1)); } } lastLast = [px, pz]; bs.position.set(px, .046, pz); bs.material.opacity = .42 / (1 + py * .5);
      if (tr.length && Math.hypot(px - tr[tr.length - 1][0], pz - tr[tr.length - 1][2]) > 3) tr.length = 0; tr.push([px, py + .135, pz]); if (tr.length > 14) tr.shift(); const fast = sim.ball.shot || (sim.ball.y > 1.2 && !sim.ball.own); trail.visible = !!fast && !rep; if (trail.visible) { const a = trail.geometry.attributes.position; for (let i = 0; i < 14; i++) a.setXYZ(i, ...(tr[i] || tr[tr.length - 1])); a.needsUpdate = true; }
      const ex = sim.phase === "goal" || rep ? 1 : clamp((Math.abs(px) - 26) / 30, 0, .35); stad.crowd.forEach((c, i) => { c.position.y = c.userData.y + ex * Math.abs(Math.sin(time * (5 + i % 3) + i * 2)) * .28; }); if (stad.drops) { stad.drops.position.y = -((time * 24) % 12); stad.drops.position.x = cp.x; }
    };
    const spinAx = new THREE.Vector3();
    const loop = t => {
      if (over) return; raf = requestAnimationFrame(loop); const dt = last ? Math.min(.1, (t - last) / 1000) : .016; last = t; time += dt;
      if (!paused) {
        readStick();
        if (rep) { rep.i += dt * 30 * .55; if (rep.i >= rep.f.length - 1) { stopReplay(); } }
        else {
          if (sim.bump) { const hot = us >= 0 && sim.uc && Math.hypot(sim.uc.x - sim.ball.x, sim.uc.z - sim.ball.z) < 4; if (sim.bump > 1.9 && hot) { hitT = .11; sim.shake = Math.max(sim.shake || 0, Math.min(.3, sim.bump * .07)); } sim.bump = 0; } hitT -= dt; acc += hitT > 0 ? dt * .3 : dt; let k = 0; while (acc >= 1 / 60 && k++ < 5) { keep0(); sim.step(1 / 60); refStep(1 / 60); acc -= 1 / 60; if (sim.phase !== "goal" || sim.dt > 3.2) snap(); if (sim.sfx) { Sound.play(sim.sfx); if (sim.sfx === "goal") Sound.crowd(.5); sim.sfx = null; } } if (acc > .2) acc = 0;
          if (sim.subsDue) { sim.subsDue = false; m.minute = Math.max(60, sim.min()); const n0 = m.events.length; for (const i of [0, 1]) if (i !== us || set.autoSubs || !T()) aiSubs(m, i); m.events.slice(n0).forEach(e => sim.say(e[3], "sub", e[2])); sim.sync(); }
          dress();
          if (sim.cut !== cut) { cut = sim.cut; camera.cut = true; q("#fade").classList.remove("go"); void q("#fade").offsetWidth; q("#fade").classList.add("go"); }
          while (li < sim.log.length) { const e = sim.log[li++]; if (["save", "miss", "foul", "corner"].includes(e.kind) && tkT > 1.6 && /on|goal/.test(tk.className) && tk.classList.contains("goal")) continue; toastT(e.kind === "goal" && sim.lastGoal && !sim.so ? `${e.text}${sim.lastGoal.as ? ` · assist ${P(sim.lastGoal.as.id).name}` : ""}` : e.text, e.kind); if (e.kind === "whistle") Sound.play("whistle"); }
          labels(); if (sim.goalFlag && sim.phase === "goal" && sim.dt < 1.7) { sim.goalFlag = false; Sound.crowd(.2); if (set.replay !== false && us >= 0) startReplay(); }
          if (sim.phase === "half") halfTime(); else if (sim.phase === "full") fullTime();
        }
        tkT -= dt; if (tkT < 0) tk.className = "";
        for (const k of "abc") { const h = held[k]; if (!h || !h.kick) continue; const ms = performance.now() - h.t; arc[k].style.strokeDashoffset = 296 * (1 - clamp((ms - 60) / (MAXH - 60), 0, 1)); if (ms >= MAXH) fire(k); }
        const ex = Math.abs(sim.ball.x); if (fr % 40 === 0 && sim.phase === "play") Sound.crowd(.12 + clamp((ex - 25) / 27, 0, 1) * .2);
      }
      if (sim.divots) { sim.divots.forEach(v => mud.kick(v)); sim.divots = null; } if (!paused) mud.tick(rep ? 0 : dt);
      { const F = sim.flag, on = F && !rep && sim.phase === "dead" && sim.t - F.t < 2.4; offA.visible = offB.visible = !!on; if (on) { offA.position.set(F.line, .052, 0); offB.position.set(F.x, .054, 0); } }
      draw(clamp(acc * 60, 0, 1)); camera(paused ? 0 : dt); const near = gq > 2 && !set.flat && cam.position.y < 8; if (stad.nap[0].visible !== near) stad.nap.forEach(x => { x.visible = near; }); R.render(scene, cam); // standing blades only where the camera is low enough to see them if (fr++ % 6 === 0) hud();
      // hold the frame rate: step the graphics down if the phone can't keep up
      if (!paused) { if (dt > .0215) slow++; if (++n === 150) { if (slow > 60 && gq > 0 && !window.__noauto) { if (gq > 2 && !set.flat) set.flat = true; else gq--; set.gq = gq; dpr = quality(); scene.traverse(x => { if (x.material) x.material.needsUpdate = true; }); fit(); } n = slow = 0; } }
    };
    window.__sim = sim; window.__pads = pads; // handy when testing
    raf = requestAnimationFrame(loop);
    if (!set.seenHow && us >= 0 && o.mode !== "watch") { set.seenHow = true; paused = true; panel(`<h2>How to play</h2>${TIPS}`, [["Kick off", closeP]], true); }
  }));
}
/* Change shape mid-match, keeping every man in his best available slot. */
function reshape(side, f) {
  const slots = slotsOf(f), ids = side.on.map(x => x[1]).filter(Boolean), out = slots.map(s => [s, null]), left = new Set(ids);
  const ord = slots.map((s, i) => i).sort((a, b) => SLOT_ORDER.indexOf(slots[a]) - SLOT_ORDER.indexOf(slots[b]));
  for (const i of ord) { let b = null, bv = -1; for (const id of left) { const v = P(id).ovr * posFit(P(id).positions, slots[i]); if (v > bv) { bv = v; b = id; } } if (b) { out[i][1] = b; left.delete(b); } }
  side.slots = slots; side.on = out; side.tactic.f = f; side.fam = C(side.key).fam[f] || .4;
}
