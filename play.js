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
  play(k) {
    if (!this.ctx || !this.on || !k) return;
    if (k === "kick" || k === "shot") { const o = this.tone(k === "shot" ? 150 : 120, 0, .1, k === "shot" ? .5 : .22, "triangle"); o.frequency.exponentialRampToValueAtTime(45, this.ctx.currentTime + .1); }
    else if (k === "whistle") { this.tone(2350, 0, .32, .1, "square"); this.tone(2420, 0, .32, .08, "square"); }
    else if (k === "goal") this.burst(720, 4.5, 1.5); else if (k === "save") { this.burst(560, 1.4, .8); this.tone(90, 0, .12, .3, "triangle"); } else if (k === "post") { this.tone(880, 0, .5, .25, "triangle"); this.burst(560, 1.2, .7); }
  },
};

const TIPS = `<div class="how"><div><b>Left thumb</b><span>Drag anywhere on the left half to run.</span></div><div><b>Pass / Shoot / Through / Lob</b><span>Tap, or hold for more power. Aim with the stick.</span></div><div><b>Sprint</b><span>Hold to sprint. Tap it on the ball for a skill move that beats tackles.</span></div><div><b>Press</b><span>Hold when defending: your man closes down and tackles by himself.</span></div><div><b>Slide / Switch</b><span>Slide in as a last resort. Switch changes who you control.</span></div><div><b>Shots</b><span>Push the stick up or down to pick a corner. More power means a higher shot.</span></div></div>`;

function playMatch3D(m, o) {
  return loadThree().then(() => new Promise((done, fail) => {
    const us = o.si, E = h => String(h).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])), set = S.settings;
    const st = document.createElement("div"); st.id = "stage";
    const [H, A] = m.sides, kits = matchKits(H.key, A.key), hc = C(H.key), ac = C(A.key);
    st.innerHTML = `<canvas id="gl"></canvas><div id="fade"></div>
      <div class="hudt"><div class="scb"><i style="background:${kits[0].a}"></i><b>${E(H.key)}</b><strong id="sc">0–0</strong><b>${E(A.key)}</b><i style="background:${kits[1].a}"></i><span id="ck">0'</span></div><button id="pz" aria-label="Pause">II</button></div>
      <div id="tk" aria-live="polite"></div><div id="tag"></div><div id="pw"><i></i></div><canvas id="rd" width="168" height="110"></canvas>
      <div id="joyA"><div id="joy"><i></i></div></div>
      <div id="btns">${[["b1"], ["b2"], ["b3"], ["b4"], ["b5"]].map(([i]) => `<button id="${i}" data-b="${i}"></button>`).join("")}</div>
      <div id="hint"></div><button id="skipR">Skip replay</button><div id="panel" hidden></div>`;
    document.body.appendChild(st); document.documentElement.classList.add("inmatch");
    const q = s => st.querySelector(s); let rot = false, R = null, sim, raf = 0, over = false;
    const fit = () => { const w = innerWidth, h = innerHeight; rot = h > w; st.classList.toggle("rot", rot); const W = rot ? h : w, K = rot ? w : h; st.style.width = W + "px"; st.style.height = K + "px"; st.style.transform = rot ? `translate(${w}px,0) rotate(90deg)` : "none"; if (R) { R.setSize(W, K, false); cam.aspect = W / K; cam.updateProjectionMatrix(); } st.W = W; st.H = K; };
    let scene, cam, rig, ball, bs, ring, ring2, stad, trail;
    try {
      R = new THREE.WebGLRenderer({ canvas: q("#gl"), antialias: true, powerPreference: "high-performance" }); scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(30, 2, .5, 400);
      var dpr = Math.min(devicePixelRatio || 1, 2); R.setPixelRatio(dpr);
      const time = rc(["day", "day", "dusk", "night", "night"]), rain = rnd() < .16; stad = buildStadium(scene, time, kits, hc.stadium || hc.name, rain);
      rig = new Rig(scene, 22); ball = ballMesh(); scene.add(ball); bs = new THREE.Mesh(new THREE.CircleGeometry(.2, 12).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .4, depthWrite: false })); scene.add(bs);
      const rm = (r1, r2, c, op) => { const x = new THREE.Mesh(new THREE.RingGeometry(r1, r2, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false })); x.renderOrder = 2; scene.add(x); return x; }; ring = rm(.62, .82, "#ffd21f", .95); ring2 = rm(.5, .62, "#ffffff", .75);
      trail = new THREE.Line(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(14 * 3), 3)), new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: .5 })); trail.frustumCulled = false; scene.add(trail);
    } catch (e) { st.remove(); document.documentElement.classList.remove("inmatch"); if (R) R.dispose(); fail(e); return; }
    fit(); addEventListener("resize", fit); if (window.visualViewport) visualViewport.addEventListener("resize", fit);
    q("#gl").addEventListener("webglcontextlost", e => { e.preventDefault(); if (!over) { paused = true; panel(`<h2>Graphics paused</h2><p>iOS reclaimed the graphics memory. The assistant can finish the match from here.</p>`, [["Finish the match", () => simRest()]]); } });

    sim = new MatchSim(m, { userSide: us, mode: o.mode, lock: o.lock, diff: DIFFS[set.diff][1], halfSecs: set.half * 60, offside: set.offside, autoSubs: set.autoSubs });
    if (o.boost) sim.boost[us] = o.boost, sim.sync();
    const slotOf = new Map(); let dressed = "";
    const dress = () => { const key = sim.all.map(a => a.id).join(); if (key === dressed) return; dressed = key; slotOf.clear(); for (let i = 0; i < 22; i++) if (rig.info[i]) rig.hide(i); let i = 0; for (let t = 0; t < 2; t++) { shirtNumbers(m.sides[t].key); const c = C(m.sides[t].key), cap = (c.tk && c.tk.cap && sim.ag[t].some(a => a.id === c.tk.cap)) ? c.tk.cap : (sim.ag[t].slice().sort((x, y) => P(y.id).age * .4 + P(y.id).ovr - P(x.id).age * .4 - P(x.id).ovr)[0] || {}).id; for (const a of sim.ag[t]) { const p = P(a.id); rig.dress(i, { look: lookOf(p), kit: kits[t], num: p.num, name: p.name.split(" ").slice(-1)[0], gk: a.gk, ht: p.ht || 181, cap: a.id === cap }); slotOf.set(a, i++); } } rig.vis(); };
    dress(); Sound.on = set.sound; Sound.start(); Sound.crowd(.16);

    // ---------------- input
    const I = sim.inp, keys = {}; let joy = null, held = {}, behind = false, stick = [0, 0];
    const joyA = q("#joyA"), knob = q("#joy i"), jb = q("#joy");
    const toStage = (x, y) => rot ? [y, innerWidth - x] : [x, y];
    joyA.addEventListener("pointerdown", e => { e.preventDefault(); const [x, y] = toStage(e.clientX, e.clientY); joy = { id: e.pointerId, x, y }; jb.style.left = x + "px"; jb.style.top = y + "px"; jb.classList.add("on"); try { joyA.setPointerCapture(e.pointerId); } catch (_) { } });
    joyA.addEventListener("pointermove", e => { if (!joy || e.pointerId !== joy.id) return; const [x, y] = toStage(e.clientX, e.clientY); let dx = x - joy.x, dy = y - joy.y; const L = Math.hypot(dx, dy); if (L > 52) { joy.x += dx * (1 - 52 / L); joy.y += dy * (1 - 52 / L); jb.style.left = joy.x + "px"; jb.style.top = joy.y + "px"; dx *= 52 / L; dy *= 52 / L; } knob.style.transform = `translate(${dx}px,${dy}px)`; stick = [dx / 52, dy / 52]; });
    const joyEnd = e => { if (joy && e.pointerId === joy.id) { joy = null; stick = [0, 0]; knob.style.transform = ""; jb.classList.remove("on"); } };
    joyA.addEventListener("pointerup", joyEnd); joyA.addEventListener("pointercancel", joyEnd);
    let ctx = "";
    const LAB = { att: ["Pass", "Shoot", "Through", "Lob", "Sprint"], def: ["Press", "Slide", "Switch", "", "Sprint"], one: ["Press", "Slide", "", "", "Sprint"], call: ["Call", "", "", "", "Sprint"], set: ["Pass", "Shoot", "Through", "Lob", ""], pen: ["", "Shoot", "", "", ""], throw: ["Pass", "", "", "Lob", ""] }, ACT = { b1: "pass", b2: "shoot", b3: "through", b4: "lob" };
    const down = b => {
      if (held[b] != null) return; held[b] = performance.now(); q("#" + b).classList.add("dn"); if (b === "b5") { I.sprint = true; return; }
      if (ctx === "def" || ctx === "one") { if (b === "b1") { I.press = true; } else if (b === "b2") I.q.push({ k: "slide" }); else if (b === "b3" && ctx === "def") I.q.push({ k: "switch" }); held[b] = -1; } else if (ctx === "call") { if (b === "b1") { I.q.push({ k: "call" }); toastT("You call for the ball"); } held[b] = -1; }
    };
    const up = b => {
      if (held[b] == null) return; const t0 = held[b]; delete held[b]; q("#" + b).classList.remove("dn"); if (b === "b1") I.press = false;
      if (b === "b5") { I.sprint = false; if (performance.now() - t0 < 200) I.q.push({ k: "skill" }); return; }
      if (t0 < 0) return; const p = clamp((performance.now() - t0 - 70) / 720, 0, 1); if (ACT[b] && ["att", "set", "pen", "throw"].includes(ctx)) I.q.push({ k: ACT[b], p });
    };
    st.querySelectorAll("#btns button").forEach(b => { b.addEventListener("pointerdown", e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (_) { } down(b.dataset.b); }); const u = () => up(b.dataset.b); b.addEventListener("pointerup", u); b.addEventListener("pointercancel", u); });
    const KB = { KeyJ: "b1", KeyK: "b2", KeyL: "b3", KeyI: "b4", ShiftLeft: "b5", Space: "b5" }, kd = e => { if (e.repeat || paused) return; if (e.code === "Escape") return pause(); keys[e.code] = 1; if (KB[e.code]) { e.preventDefault(); down(KB[e.code]); } }, ku = e => { delete keys[e.code]; if (KB[e.code]) up(KB[e.code]); };
    addEventListener("keydown", kd); addEventListener("keyup", ku); const noTouch = e => { if (!e.target.closest("#panel")) e.preventDefault(); }; st.addEventListener("touchstart", noTouch, { passive: false }); st.addEventListener("touchmove", noTouch, { passive: false }); st.addEventListener("contextmenu", e => e.preventDefault());
    const readStick = () => { let [x, y] = stick; if (keys.KeyA || keys.ArrowLeft) x = -1; if (keys.KeyD || keys.ArrowRight) x = 1; if (keys.KeyW || keys.ArrowUp) y = -1; if (keys.KeyS || keys.ArrowDown) y = 1; const L = Math.hypot(x, y); if (L > 1) { x /= L; y /= L; } if (L < .12) x = y = 0; if (behind) { I.x = -y; I.z = x; } else { I.x = x; I.z = y; } };
    const context = () => { const b = sim.ball, u = sim.uc; if (sim.us < 0 || sim.mode === "watch") return "watch"; if (sim.phase === "goal" || (sim.so && sim.phase !== "set")) return "none"; if (sim.phase === "set") return sim.userTakes() ? (sim.set.type === "pen" ? "pen" : sim.set.type === "throw" ? "throw" : "set") : sim.mode === "one" ? "wait" : "wait"; if (!u) return "wait"; const ours = b.own ? b.own.si === us : b.last && b.last.si === us && sim.target; if (sim.mode === "one") return b.own === u || (!b.own && sim.target === u) ? "att" : ours ? "call" : "one"; return ours ? "att" : "def"; };

    // ---------------- hud
    const tk = q("#tk"), tag = q("#tag"), pw = q("#pw"), pwi = q("#pw i"), hint = q("#hint"), rd = q("#rd").getContext("2d"); let li = 0, tkT = 0;
    const toastT = (t, k) => { tk.textContent = t; tk.className = "on " + (k || ""); tkT = 2.6; };
    const radar = () => { rd.clearRect(0, 0, 168, 110); rd.fillStyle = "rgba(8,28,18,.55)"; rd.fillRect(0, 0, 168, 110); rd.strokeStyle = "rgba(255,255,255,.35)"; rd.strokeRect(4, 4, 160, 102); rd.beginPath(); rd.moveTo(84, 4); rd.lineTo(84, 106); rd.stroke(); const X = x => 84 + x * 160 / 105, Z = z => 55 + z * 102 / 68; for (const a of sim.all) { rd.fillStyle = a.gk ? kits[a.si].gk : kits[a.si].a; rd.beginPath(); rd.arc(X(a.x), Z(a.z), a === sim.uc ? 5.5 : 3.8, 0, 7); rd.fill(); if (a === sim.uc) { rd.strokeStyle = "#ffd21f"; rd.lineWidth = 2; rd.stroke(); rd.lineWidth = 1; } } rd.fillStyle = "#fff"; rd.beginPath(); rd.arc(X(sim.ball.x), Z(sim.ball.z), 3, 0, 7); rd.fill(); };
    const hud = () => {
      q("#sc").textContent = `${H.goals}–${A.goals}`; q("#ck").textContent = sim.so ? `Pens ${sum(sim.so.s[0])}–${sum(sim.so.s[1])}` : `${sim.min()}'`;
      const c = context(); if (c !== ctx) { for (const b of Object.keys(held)) if (b !== "b5" && !(b === "b1" && c === "def")) { delete held[b]; q("#" + b).classList.remove("dn"); } if (!["def", "one"].includes(c)) I.press = false; ctx = c; const L = LAB[c] || ["", "", "", "", c === "wait" ? "Sprint" : ""]; ["b1", "b2", "b3", "b4", "b5"].forEach((b, i) => { const e = q("#" + b); e.textContent = L[i]; e.hidden = !L[i]; }); st.classList.toggle("def", c === "def" || c === "one"); hint.textContent = c === "pen" ? "Aim with the stick, hold Shoot for height" : c === "set" || c === "throw" ? ({ fk: "Free kick: pass, lob or shoot", corner: "Corner: Lob it in, or tap Pass to play short", throw: "Throw-in: aim and tap Pass", goalkick: "Goal kick", kickoff: "Kick-off: tap Pass" }[sim.set.type] || "") : ""; }
      st.classList.toggle("beh", behind); if (!behind) radar();
    };
    const project = (x, y, z, el) => { const v = new THREE.Vector3(x, y, z).project(cam); if (v.z > 1) { el.style.opacity = 0; return; } el.style.opacity = 1; el.style.transform = `translate(${(v.x + 1) / 2 * st.W}px,${(1 - v.y) / 2 * st.H}px) translate(-50%,-100%)`; };

    // ---------------- panels (rotate with the stage)
    const pn = q("#panel"); let paused = false;
    function panel(html, btns, wide) { pn.hidden = false; pn.innerHTML = `<div class="pbox${wide ? " wide" : ""}"><div class="pin">${html}</div><div class="pbt">${btns.map((b, i) => `<button data-i="${i}" class="${i === 0 ? "pri" : ""}">${E(b[0])}</button>`).join("")}</div></div>`; pn.querySelectorAll(".pbt button").forEach(b => b.onclick = () => btns[+b.dataset.i][1]()); }
    const closeP = () => { pn.hidden = true; pn.innerHTML = ""; paused = false; last = 0; Sound.start(); };
    const stats = () => { const s = sim.stat, tot = m.pacc[0] + m.pacc[1] || 1, r = (l, a, b) => `<tr><td>${a}</td><th>${l}</th><td>${b}</td></tr>`; return `<table class="ms">${r("Possession", Math.round(m.pacc[0] / tot * 100) + "%", Math.round(m.pacc[1] / tot * 100) + "%")}${r("Shots", H.shots, A.shots)}${r("On target", H.onT, A.onT)}${r("Passes completed", s[0].comp, s[1].comp)}${r("Tackles won", s[0].tack, s[1].tack)}${r("Corners", s[0].corners, s[1].corners)}${r("Fouls", s[0].fouls, s[1].fouls)}</table>`; };
    const score = () => `<div class="big">${E(short(hc))} <b>${H.goals}–${A.goals}</b> ${E(short(ac))}</div>`, goals = () => { const f = s => s.scorers.map(([mn, id]) => `${E(P(id).name.split(" ").slice(-1)[0])} ${mn}'`).join(", "); return H.scorers.length + A.scorers.length ? `<p class="gs">${[f(H), f(A)].filter(Boolean).join(" · ")}</p>` : ""; };
    const T = () => us >= 0 && o.user;
    const pause = () => { if (over || !pn.hidden) return; paused = true; Sound.crowd(.04); menu(); };
    const back = [["Back", () => half ? halfTime() : menu()]]; let half = false;
    const menu = () => panel(`<h2>Paused</h2>${score()}<div class="opt">${T() ? `<button data-p="sub">Substitutions (${m.sides[us].subs}/5)</button><button data-p="tac">Tactics</button>` : ""}<button data-p="how">How to play</button><button data-p="cam">Camera: ${E(set.cam)}</button><button data-p="snd">Sound: ${set.sound ? "on" : "off"}</button><button data-p="sim">Simulate the rest</button></div>`, [["Resume", closeP]], true) || wire();
    const wire = () => pn.querySelectorAll("[data-p]").forEach(b => b.onclick = () => ({ sub: subs, tac: tactics, how: () => panel(`<h2>How to play</h2>${TIPS}`, back, true), cam: () => { set.cam = { broadcast: "close", close: "high", high: "end to end", "end to end": "broadcast" }[set.cam] || "broadcast"; menu(); }, snd: () => { set.sound = Sound.on = !set.sound; Sound.mute(!set.sound); menu(); }, sim: () => panel(`<h2>Simulate the rest?</h2><p>The assistant plays out the remaining minutes and you go to full time.</p>`, [["Simulate", simRest], ["Cancel", () => half ? halfTime() : menu()]]) })[b.dataset.p]());
    let outSel = null;
    const subs = () => { const s = m.sides[us]; panel(`<h2>Substitutions ${s.subs}/5</h2><div class="cols"><div><h4>On the pitch</h4>${sim.ag[us].map(a => `<button class="pl ${outSel === a.id ? "on" : ""}" data-o="${a.id}"><i>${a.slot}</i><span>${E(P(a.id).name)}</span><em class="${a.st < .55 ? "lo" : ""}">${Math.round(a.st * 100)}%</em><b>${(s.ratings[a.id] || 6.5).toFixed(1)}</b></button>`).join("")}</div><div><h4>${outSel ? "Bring on" : "Pick who comes off first"}</h4>${s.bench.filter(b => avail(P(b))).map(b => `<button class="pl" data-n="${b}" ${outSel ? "" : "disabled"}><i>${pos0(P(b))}</i><span>${E(P(b).name)}</span><b>${P(b).ovr}</b></button>`).join("")}</div></div>`, back, true); pn.querySelectorAll("[data-o]").forEach(b => b.onclick = () => { outSel = +b.dataset.o; const y = pn.querySelector(".pin").scrollTop; subs(); pn.querySelector(".pin").scrollTop = y; }); pn.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { if (s.subs >= 5) return toastT("All five changes used"); m.minute = sim.min(); if (substitute(m, us, outSel, +b.dataset.n)) { toastT(`${P(+b.dataset.n).name} replaces ${P(outSel).name}`, "sub"); if (sim.lock === outSel && sim.mode === "one") sim.lock = +b.dataset.n; outSel = null; sim.sync(); dress(); } subs(); }); };
    const tactics = () => { const t = m.sides[us].tactic, sg = (l, k, d, v) => `<div class="tg"><label>${l}</label><div>${v.map(x => `<button data-t="${k}:${x}" class="${(t[k] || 0) === x ? "on" : ""}">${d[x]}</button>`).join("")}</div></div>`; panel(`<h2>Touchline instructions</h2>${sg("Mentality", "m", MENT, [-2, -1, 0, 1, 2])}${sg("Pressing", "p", PRESS, [-1, 0, 1])}${sg("Tempo", "t", TEMPO, [-1, 0, 1])}${sg("Width", "w", WIDTH, [-1, 0, 1])}${sg("Back line", "l", LINE, [-1, 0, 1])}<div class="tg"><label>Shape</label><div>${Object.keys(FORMS).map(f => `<button data-f="${f}" class="${t.f === f ? "on" : ""}">${f}</button>`).join("")}</div></div>`, back, true); pn.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { const [k, x] = b.dataset.t.split(":"); t[k] = +x; m.dirty = true; keep(tactics); }); pn.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { reshape(m.sides[us], b.dataset.f); m.dirty = true; sim.sync(); dress(); keep(tactics); }); };
    const keep = f => { const y = pn.querySelector(".pin").scrollTop; f(); pn.querySelector(".pin").scrollTop = y; };
    const halfTime = () => { half = true; paused = true; Sound.crowd(.05); panel(`<h2>Half-time</h2>${score()}${goals()}${stats()}<div class="opt">${T() ? `<button data-p="sub">Substitutions (${m.sides[us].subs}/5)</button><button data-p="tac">Tactics</button>${o.talked ? "" : `<button data-p="talk">Team talk</button>`}` : ""}<button data-p="sim">Simulate the rest</button></div>`, [["Second half", () => { half = false; sim.secondHalf(); closeP(); Sound.crowd(.16); }]], true); wire2(); };
    const wire2 = () => { wire(); const b = pn.querySelector('[data-p="talk"]'); if (b) b.onclick = () => { const s = m.sides[us], z = m.sides[1 - us], cx = s.goals > z.goals ? "winning" : s.goals < z.goals ? "losing" : "drawing"; panel(`<h2>Team talk</h2><p>You are ${cx}.</p><div class="opt">${["Calm: enjoy it", "Motivate: show what you can do", "Demand more", "Passionate: fight for the badge"].map((x, i) => `<button data-k="${i}">${x}</button>`).join("")}</div>`, back); pn.querySelectorAll("[data-k]").forEach(k => k.onclick = () => { const [v, re] = talkEffect(+k.dataset.k, cx); o.talked = true; sim.boost[us] = v * 1.5; s.talk = talkMult(v, S.mgr.skills.Motivation); sim.sync(); halfTime(); toastT(re); }); }; };
    const end = r => { if (over) return; over = true; cancelAnimationFrame(raf); Sound.crowd(0); removeEventListener("resize", fit); if (window.visualViewport) visualViewport.removeEventListener("resize", fit); removeEventListener("keydown", kd); removeEventListener("keyup", ku); document.removeEventListener("visibilitychange", vis); try { rig.dispose(); scene.traverse(x => { if (x.geometry) x.geometry.dispose(); if (x.material) { if (x.material.map) x.material.map.dispose(); x.material.dispose(); } }); R.dispose(); R.forceContextLoss(); } catch (e) { } st.remove(); document.documentElement.classList.remove("inmatch"); done(r); };
    const simRest = () => { m.minute = sim.min(); if (!sim.so) playUntil(m, 90, us, true); sim.finish(); if (o.cup && H.goals === A.goals && !m.pens) m.pens = simPens(); end({ m }); };
    const fullTime = () => {
      if (o.cup && H.goals === A.goals && !m.pens) { paused = true; panel(`<h2>All square</h2>${score()}<p>It goes to penalties.</p>`, [["Take the shootout", () => { sim.startShootout(); closeP(); }]]); return; }
      paused = true; sim.finish(); Sound.crowd(.05); const best = Object.entries(m.sides[Math.max(0, us)].ratings).sort((x, y) => y[1] - x[1])[0];
      panel(`<h2>Full-time</h2>${score()}${m.pens ? `<p>${m.pens[0]}–${m.pens[1]} on penalties</p>` : ""}${goals()}${stats()}${best ? `<p>Your best player: <b>${E(P(+best[0]).name)}</b> (${best[1].toFixed(1)})</p>` : ""}`, [["Continue", () => end({ m })]], true);
    };
    const vis = () => { if (document.hidden) pause(); }; document.addEventListener("visibilitychange", vis); q("#pz").addEventListener("pointerup", pause);

    // ---------------- replay
    const buf = []; let rep = null; const snap = () => { buf.push({ a: sim.all.map(a => [slotOf.get(a), a.x, a.z, a.f, a.ph, a.speed, a.state, a.t, a.kt, a.dv, a.dy]), b: [sim.ball.x, sim.ball.y, sim.ball.z] }); if (buf.length > 330) buf.shift(); };
    const startReplay = () => { rep = { f: buf.slice(-270), i: 0, end: Math.sign(sim.ball.x) || 1 }; q("#skipR").style.display = "block"; tk.className = ""; }; const stopReplay = () => { rep = null; q("#skipR").style.display = "none"; }; q("#skipR").addEventListener("pointerdown", stopReplay);

    // ---------------- camera
    const cp = new THREE.Vector3(0, 22, 58), cl = new THREE.Vector3(); let fov = 30;
    const camera = dt => {
      const b = sim.ball, se = sim.phase === "set" ? sim.set : null, d = us >= 0 ? 1 : 0; let x, y, z, lx, ly = 0, lz, f = 30, k = 3.2; behind = false;
      if (rep) { const F = rep.f[Math.floor(rep.i)] || rep.f[rep.f.length - 1]; cam.position.set(rep.end * (HL - 13), 3.6, 21); cam.lookAt(lerp(F.b[0], rep.end * HL, .35), .9, F.b[2] * .6); cam.fov = 38; cam.updateProjectionMatrix(); return; }
      const own = sim.userTakes() && se && (se.type === "pen" || (se.type === "fk" && d && HL - se.x < 32));
      if (own || (sim.so && us >= 0)) { const e = Math.sign(se ? se.x : sim.ball.x || 1), sx = se ? se.x : e * (HL - 11), sz = se ? se.z : 0; behind = own; x = sx - e * 9.5; z = sz * 1.06 + 2.6; y = 4.4; lx = e * HL; lz = sz * .1 + .3; ly = .5; f = 34; k = 9; }
      else {
        const lead = b.own ? clamp(b.own.vx * .5, -5, 5) : 0, c = set.cam; const m0 = sim.uc && sim.mode === "one" ? sim.uc : null, bx = m0 ? lerp(b.x, m0.x, .4) : b.x, bz = m0 ? lerp(b.z, m0.z, .4) : b.z;
        if (c === "end to end") { behind = true; const e = 1; x = bx - e * 21; z = bz * .82; y = 12.5; lx = bx + e * 9; lz = bz * .82; f = 42; }
        else { const h = c === "high" ? 34 : c === "close" ? 15.5 : 21, di = c === "high" ? 44 : c === "close" ? 26 : 34; x = clamp(bx + lead, -44, 44); z = clamp(bz, -31, 31) * .72 + di; y = h; lx = x; lz = clamp(bz, -31, 31) * .8 - .6; f = c === "high" ? 31 : c === "close" ? 31 : 24.5; }
        if (sim.phase === "goal" && sim.cele) { const s = sim.cele.a; x = s.x; z = s.z + 15; y = 7; lx = s.x; lz = s.z; ly = 1; f = 30; k = 2.4; }
      }
      const q1 = camera.cut ? 1 : 1 - Math.exp(-k * dt); camera.cut = false; cp.lerp(cam.pt = new THREE.Vector3(x, y, z), q1); cl.lerp(new THREE.Vector3(lx, ly, lz), q1); fov = lerp(fov, f, q1); const sh = sim.shake > 0 ? sim.shake * .25 : 0; sim.shake = Math.max(0, sim.shake - dt); cam.position.set(cp.x + ru(-sh, sh), cp.y + ru(-sh, sh), cp.z); cam.lookAt(cl); if (Math.abs(cam.fov - fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); }
    };

    // ---------------- main loop
    let last = 0, acc = 0, time = 0, fr = 0, cut = sim.cut, slow = 0, n = 0, celeT = 0, lastLast = null; const tr = [];
    const draw = () => {
      let px, py, pz;
      if (rep) { const F = rep.f[Math.min(rep.f.length - 1, Math.floor(rep.i))]; for (const v of F.a) if (v[0] != null) rig.pose(v[0], { x: v[1], z: v[2], f: v[3], ph: v[4], speed: v[5], state: v[6], t: v[7], kt: v[8], dv: v[9], dy: v[10] }, time);[px, py, pz] = F.b; ring.visible = ring2.visible = false; tag.style.opacity = 0; }
      else {
        for (const a of sim.all) { const i = slotOf.get(a); if (i == null) continue; a.throwIn = sim.phase === "set" && sim.taker === a && sim.set.type === "throw"; a.y = 0; a.hold2 = a.gk && sim.ball.own === a; rig.pose(i, { x: a.x, z: a.z, f: a.f, ph: a.ph, speed: a.speed, state: a.state, t: a.t, kt: a.kt, dv: a.dv, dy: a.dy, throwIn: a.throwIn, hold: a.hold2 }, time); }
        px = sim.ball.x; py = sim.ball.y; pz = sim.ball.z; const u = sim.uc; ring.visible = !!u && sim.phase !== "goal"; if (u) { ring.position.set(u.x, .04, u.z); if (sim.phase !== "goal") { tag.textContent = P(u.id).name.split(" ").slice(-1)[0]; project(u.x, 2.25, u.z, tag); } else tag.style.opacity = 0; } else tag.style.opacity = 0;
        let t2 = null; if (u && sim.ball.own === u && ctx === "att") { t2 = sim.aim(u, Math.hypot(I.x, I.z) > .25 ? [I.x, I.z] : null, false); } ring2.visible = !!t2; if (t2) ring2.position.set(t2.x, .035, t2.z);
      }
      rig.flush(); ball.position.set(px, py + .15, pz); if (lastLast) { const dx = px - lastLast[0], dz = pz - lastLast[1]; ball.rotation.z -= dx / .15 * .6; ball.rotation.x += dz / .15 * .6; } lastLast = [px, pz]; bs.position.set(px, .035, pz); bs.material.opacity = .4 / (1 + py * .5);
      tr.push([px, py + .15, pz]); if (tr.length > 14) tr.shift(); const fast = sim.ball.shot || rep || (sim.ball.y > 1 && !sim.ball.own); trail.visible = !!fast; if (fast) { const a = trail.geometry.attributes.position; for (let i = 0; i < 14; i++) a.setXYZ(i, ...(tr[i] || tr[tr.length - 1])); a.needsUpdate = true; }
      const ex = sim.phase === "goal" || rep ? 1 : clamp((Math.abs(px) - 26) / 30, 0, .4); stad.crowd.forEach((c, i) => { c.position.y = ex * Math.abs(Math.sin(time * (5 + i) + i * 2)) * .4; }); if (stad.drops) { stad.drops.position.y = -((time * 24) % 12); stad.drops.position.x = cp.x; }
      R.render(scene, cam);
    };
    const loop = t => {
      if (over) return; raf = requestAnimationFrame(loop); const dt = last ? Math.min(.1, (t - last) / 1000) : .016; last = t; time += dt;
      if (!paused) {
        readStick();
        if (rep) { rep.i += dt * 60 * .55; if (rep.i >= rep.f.length - 1) { stopReplay(); } }
        else {
          acc += dt; let k = 0; while (acc >= 1 / 60 && k++ < 5) { sim.step(1 / 60); acc -= 1 / 60; if (sim.phase !== "goal" || sim.dt > 3.2) snap(); if (sim.sfx) { Sound.play(sim.sfx); if (sim.sfx === "goal") Sound.crowd(.5); sim.sfx = null; } } if (acc > .2) acc = 0;
          if (sim.subsDue) { sim.subsDue = false; m.minute = Math.max(60, sim.min()); const n0 = m.events.length; for (const i of [0, 1]) if (i !== us || set.autoSubs || !T()) aiSubs(m, i); m.events.slice(n0).forEach(e => sim.say(e[3], "sub", e[2])); sim.sync(); }
          dress();
          if (sim.cut !== cut) { cut = sim.cut; camera.cut = true; q("#fade").classList.remove("go"); void q("#fade").offsetWidth; q("#fade").classList.add("go"); }
          while (li < sim.log.length) { const e = sim.log[li++]; if (["save", "miss", "foul", "corner"].includes(e.kind) && tkT > 1.6 && /on|goal/.test(tk.className) && tk.classList.contains("goal")) continue; toastT(e.kind === "goal" && sim.lastGoal && !sim.so ? `${e.text}${sim.lastGoal.as ? ` · assist ${P(sim.lastGoal.as.id).name}` : ""}` : e.text, e.kind); if (e.kind === "whistle") Sound.play("whistle"); }
          if (sim.goalFlag && sim.phase === "goal" && sim.dt < 1.7) { sim.goalFlag = false; Sound.crowd(.2); if (set.replay !== false && us >= 0) startReplay(); }
          if (sim.phase === "half") halfTime(); else if (sim.phase === "full") fullTime();
        }
        tkT -= dt; if (tkT < 0) tk.className = "";
        const h = ["b2", "b4", "b1", "b3"].find(b => held[b] > 0); if (h && ["att", "set", "pen", "throw"].includes(ctx) && performance.now() - held[h] > 90) { pw.style.opacity = 1; pwi.style.width = clamp((performance.now() - held[h] - 70) / 7.2, 0, 100) + "%"; } else pw.style.opacity = 0;
        const ex = Math.abs(sim.ball.x); if (fr % 40 === 0 && sim.phase === "play") Sound.crowd(.12 + clamp((ex - 25) / 27, 0, 1) * .2);
      }
      camera(dt); draw(); if (fr++ % 5 === 0) hud();
      if (dt > .024) slow++; if (++n === 120) { if (slow > 55 && dpr > 1) { dpr = Math.max(1, dpr - .35); R.setPixelRatio(dpr); fit(); } n = slow = 0; }
    };
    window.__sim = sim; // handy when testing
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
