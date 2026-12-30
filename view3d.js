/* Gaffer 27 - 3D drawing: footballers, kits, stadium. Uses three.js r160 (global THREE). */
"use strict";
const SKINS = ["#f6d7c0", "#eec1a0", "#dda57c", "#c68a5c", "#a96d42", "#8a5330", "#663a20", "#472815"];
const HAIRC = ["#15110f", "#2c1c12", "#4d301b", "#7a4e28", "#a8763a", "#d3ab5e", "#ecd9a0", "#a33f1c", "#8d8d90", "#f2f2ef", "#2563eb", "#e11d74", "#16a34a"];
const HAIRS = ["Shaved", "Buzz cut", "Short", "Quiff", "Curly", "Afro", "Long", "Top bun", "Mohawk", "Braids", "Side part", "Ponytail"];
const BEARDS = ["Clean", "Stubble", "Goatee", "Full beard"];
const BOOTS = ["#f4f4f1", "#17171b", "#ff4d2e", "#ffd21f", "#24c26a", "#1e8bff", "#ff3d9a", "#b14cff", "#8fe9ff", "#c9a227"];
const SLEEVES = ["Short", "Long"], SOCKS = ["Up", "Low"];
const CELES = ["Arms wide", "Knee slide", "Jump punch", "Sleeping", "Robot", "Salute"];

/* Generic starting look for anyone nobody has edited: stable per player, not a likeness. */
function lookOf(p) {
  if (p.look) return p.look;
  let h = 0; for (const c of p.name) h = (h * 31 + c.charCodeAt(0)) >>> 0; const r = n => { h = (h * 1103515245 + 12345) >>> 0; return (h >>> 8) % n; };
  return { skin: 1 + r(6), hair: 1 + r(p.age > 31 ? 4 : 11), hc: r(5), beard: [0, 0, 1, 1, 2, 3][r(6)], boots: r(10), sl: r(4) === 0 ? 1 : 0, so: 0, band: 0, glove: 0, build: r(5) - 2, cele: r(6) };
}
const hexDist = (a, b) => { const f = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), x = f(a), y = f(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
const lum = h => { const f = i => parseInt(h.substr(i, 2), 16); return (f(1) * .3 + f(3) * .59 + f(5) * .11) / 255; };
const inkOn = h => lum(h) > .55 ? "#14161a" : "#ffffff";
function kitOf(k) { const c = CLUBS[k]; if (c) return { a: c.col[0], b: c.col[1], s: c.col[2], pat: c.pat }; return { a: "#556677", b: "#ffffff", s: "#334455", pat: "plain" }; }
function matchKits(h, a) {
  const H = kitOf(h); let A = kitOf(a);
  if (hexDist(H.a, A.a) < 150 || (H.pat === "stripes" && hexDist(H.b, A.a) < 60)) { const o = [A.b, "#f5f5f0", "#1d2030", "#ffd93b"].sort((x, y) => Math.min(hexDist(y, H.a), hexDist(y, H.b) * 1.3) - Math.min(hexDist(x, H.a), hexDist(x, H.b) * 1.3))[0]; A = { a: o, b: A.a === o ? A.b : A.a, s: o, pat: "plain" }; }
  const gk = ["#35d07f", "#ff8a1f", "#e94fd0", "#2ec5ff", "#ffe14d"].sort((x, y) => Math.min(...[H.a, A.a].map(c => hexDist(c, y))) - Math.min(...[H.a, A.a].map(c => hexDist(c, x))));
  return [Object.assign(H, { gk: gk[0] }), Object.assign(A, { gk: gk[1] })];
}

function shirtTexture(kit, num, name, gk, size) {
  const S0 = size || 128, c = document.createElement("canvas"); c.width = c.height = S0; const g = c.getContext("2d"), a = gk ? kit.gk : kit.a, b = gk ? "#20242c" : kit.b, u = S0 / 128;
  g.fillStyle = a; g.fillRect(0, 0, S0, S0);
  g.fillStyle = b;
  if (!gk) {
    if (kit.pat === "stripes") for (let i = 0; i < 8; i++) g.fillRect((i * 16 + 4) * u, 0, 8 * u, S0);
    else if (kit.pat === "hoop") g.fillRect(0, 44 * u, S0, 20 * u);
    else if (kit.pat === "halves") g.fillRect(0, 0, S0 / 2, S0);
    else if (kit.pat === "band") { g.fillRect(0, 0, 10 * u, S0); g.fillRect(118 * u, 0, 10 * u, S0); g.fillRect(54 * u, 0, 20 * u, S0); }
    else if (kit.pat === "cross") { g.fillRect(0, 42 * u, S0, 12 * u); g.fillRect(0, 0, 6 * u, S0); g.fillRect(122 * u, 0, 6 * u, S0); }
    else if (kit.pat === "sash") { g.save(); g.lineWidth = 12 * u; g.strokeStyle = b; for (const x of [-32, 32, 96]) { g.beginPath(); g.moveTo(x * u, 20 * u); g.lineTo((x + 64) * u, S0); g.stroke(); } g.restore(); }
  }
  g.fillStyle = b; g.fillRect(0, 118 * u, S0, 4 * u);
  // back: number and name. A panel keeps them readable on busy shirts
  const busy = !gk && (kit.pat === "stripes" || kit.pat === "band"); if (busy) { g.fillStyle = a; g.fillRect(43 * u, 28 * u, 42 * u, 66 * u); }
  g.fillStyle = hexDist(a, b) > 160 && !gk ? b : inkOn(a); if (lum(g.fillStyle.toString()) - lum(a) > -.25 && lum(g.fillStyle.toString()) - lum(a) < .25) g.fillStyle = inkOn(a);
  g.textAlign = "center"; g.font = `700 ${46 * u}px "Barlow Condensed",sans-serif`; g.fillText(num || "", 64 * u, 84 * u);
  g.font = `700 ${10 * u}px "Barlow Condensed",sans-serif`; g.fillText((name || "").toUpperCase().slice(0, 12), 64 * u, 40 * u, 40 * u);
  // front crest and small number
  g.fillStyle = inkOn(a); g.beginPath(); g.arc(9 * u, 46 * u, 4 * u, 0, 7); g.fill(); g.font = `700 ${14 * u}px "Barlow Condensed",sans-serif`; g.fillText(num || "", 120 * u, 52 * u);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function mergeGeo(list) {
  const P0 = [], N = []; for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0; P0.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P0, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); return g;
}
const HR = .13; // head radius
function hairGeos() {
  const cap = (r, th, tilt) => new THREE.SphereGeometry(HR * r, 16, 9, 0, Math.PI * 2, 0, th).scale(.95, 1.12, 1.05).rotateX(tilt == null ? -.42 : tilt);
  const sph = (r, x, y, z, sx, sy, sz) => new THREE.SphereGeometry(r, 9, 7).scale(sx || 1, sy || 1, sz || 1).translate(x, y, z);
  const curls = (n, r, R, y0) => { const o = []; for (let i = 0; i < n; i++) { const t = Math.acos(1 - (i + .5) / n * 1.15), f = i * 2.4; const y = Math.cos(t) * R + (y0 || .01), x = Math.sin(t) * Math.cos(f) * R, z = Math.sin(t) * Math.sin(f) * R - .02; if (z > .07 && y < .075) continue; o.push(sph(r, x, y, z)); } return o; };
  const braids = () => { const o = [cap(1.05, 1.55)]; for (let i = 0; i < 11; i++) { const f = -.2 + Math.PI * (1 + i / 10 * .0) + (i / 10) * (Math.PI + .4), x = Math.cos(f) * .125, z = Math.sin(f) * .125; if (z > .05) continue; o.push(new THREE.CylinderGeometry(.017, .012, .2, 6).translate(x, -.05, z - .01)); } return o; };
  return [null,
    [cap(1.035, 1.5)], [cap(1.09, 1.52), sph(.05, 0, .115, .075, 1.9, .55, .8)],
    [cap(1.05, 1.5), sph(.07, 0, .118, .03, 1.45, .62, 1.5), sph(.05, .01, .132, .085, 1.75, .62, .75)],
    curls(38, .036, .135), [sph(.19, 0, .06, -.035, 1, .95, 1)].concat(curls(24, .04, .17, .03)),
    [cap(1.1, 1.65, -.4), sph(.1, 0, -.07, -.09, 1.28, 1.55, .62), sph(.045, .115, -.03, -.01, .6, 2.3, 1), sph(.045, -.115, -.03, -.01, .6, 2.3, 1)],
    [cap(1.06, 1.5), sph(.058, 0, .19, -.045)], [cap(1.01, 1.45), sph(.03, 0, .15, .06, .8, 1.5, 1.5), sph(.036, 0, .175, 0, .8, 1.5, 1.7), sph(.034, 0, .14, -.08, .8, 1.5, 1.6)],
    braids(), [cap(1.1, 1.55, -.36), sph(.06, .03, .12, .08, 1.6, .55, .75), sph(.04, -.1, .06, .05, .5, 1.3, 1)],
    [cap(1.07, 1.52), sph(.04, 0, .05, -.15), sph(.035, 0, -.03, -.165, .9, 2.1, .9)],
  ].map(l => l && mergeGeo(l));
}
function beardGeos() {
  const low = (r, a, b, d) => new THREE.SphereGeometry(HR * r, 16, 8, .15, Math.PI - .3, a, b).scale(.94, 1.17, 1.02).translate(0, 0, d || 0);
  return [null, mergeGeo([low(1.012, 1.72, .95)]), mergeGeo([new THREE.SphereGeometry(.036, 10, 8).scale(1.15, 1.1, .7).translate(0, -.118, .088), new THREE.BoxGeometry(.062, .012, .02).translate(0, -.046, .124)]), mergeGeo([low(1.07, 1.72, 1.05), new THREE.SphereGeometry(.05, 10, 8).scale(1.35, 1, .8).translate(0, -.125, .072)])];
}

/* A squad of figures drawn with instancing. */
class Rig {
  constructor(scene, n, texSize) {
    this.n = n; this.scene = scene; this.tex = texSize || 128; this.g = new THREE.Group(); scene.add(this.g); this.info = []; this.m = {};
    const cyl = (a, b, h) => new THREE.CylinderGeometry(a, b, h, 9).translate(0, -h / 2, 0), v = (x, y) => new THREE.Vector2(x, y);
    const G = {
      hips: [new THREE.LatheGeometry([v(0, -.13), v(.15, -.13), v(.158, -.03), v(.15, .06), v(0, .06)], 14).scale(1, 1, .74), 1],
      thigh: [cyl(.078, .056, .46), 2], shortleg: [cyl(.104, .112, .27), 2], shin: [cyl(.06, .042, .4), 2], sock: [cyl(.063, .046, .36), 2],
      boot: [mergeGeo([new THREE.SphereGeometry(.052, 10, 7).scale(1, .82, 2.25).translate(0, -.415, .052), new THREE.CylinderGeometry(.045, .05, .07, 8).translate(0, -.385, 0)]), 2],
      sleeve: [new THREE.CapsuleGeometry(.066, .15, 3, 9).translate(0, -.075, 0), 2], uarm: [cyl(.047, .04, .3), 2], farm: [cyl(.042, .031, .27).translate(0, .015, 0), 2], lsl: [cyl(.055, .038, .26).translate(0, .025, 0), 2],
      hand: [new THREE.SphereGeometry(.043, 8, 6).scale(.8, 1.15, 1).translate(0, -.275, 0), 2], neck: [new THREE.CylinderGeometry(.066, .082, .16, 10), 1],
      head: [mergeGeo([new THREE.SphereGeometry(HR, 18, 14).scale(.92, 1.14, 1), new THREE.SphereGeometry(HR * .72, 12, 9).scale(.95, .8, .92).translate(0, -.075, .028)]), 1],
      ear: [mergeGeo([new THREE.SphereGeometry(.026, 7, 6).scale(.5, 1.2, .9).translate(.12, -.012, 0), new THREE.SphereGeometry(.026, 7, 6).scale(.5, 1.2, .9).translate(-.12, -.012, 0)]), 1],
      eye: [mergeGeo([.045, -.045].map(x => new THREE.SphereGeometry(.0185, 8, 6).scale(1.15, .9, .6).translate(x, .012, .107))), 1],
      pup: [mergeGeo([.045, -.045].map(x => new THREE.SphereGeometry(.0095, 7, 6).translate(x, .011, .1155))), 1],
      brow: [mergeGeo([1, -1].map(s => new THREE.BoxGeometry(.044, .009, .014).rotateZ(-s * .1).translate(s * .046, .046, .112))), 1],
      nose: [new THREE.SphereGeometry(.018, 8, 6).scale(.9, 1.25, 1.1).translate(0, -.022, .125), 1], mouth: [new THREE.BoxGeometry(.05, .008, .01).translate(0, -.075, .1155), 1],
      band: [new THREE.TorusGeometry(HR * .97, .012, 6, 20).rotateX(Math.PI / 2 - .12).scale(.95, 1.4, 1.04).translate(0, .062, 0), 1], arm: [new THREE.CylinderGeometry(.07, .068, .05, 10).translate(0, -.12, 0), 1],
    };
    hairGeos().forEach((g, i) => { if (g) G["hair" + i] = [g, 1]; }); beardGeos().forEach((g, i) => { if (g) G["beard" + i] = [g, 1]; });
    for (const k in G) { const mat = new THREE.MeshLambertMaterial({ color: 0xffffff }); if (k === "beard1") { mat.transparent = true; mat.opacity = .45; } const im = new THREE.InstancedMesh(G[k][0], mat, n * G[k][1]); im.frustumCulled = false; im.per = G[k][1]; im.setColorAt(0, new THREE.Color("#fff")); this.m[k] = im; this.g.add(im); }
    const tg = new THREE.LatheGeometry([v(.156, -.07), v(.15, .1), v(.168, .24), v(.198, .4), v(.196, .47), v(.15, .53), v(.07, .565), v(0, .57)], 18).scale(1, 1, .68);
    // even out v so the shirt print is not stretched
    { const p = tg.attributes.position, uv = tg.attributes.uv; for (let i = 0; i < p.count; i++) uv.setY(i, clamp(p.getY(i) / .57, 0, 1)); }
    this.torso = []; for (let i = 0; i < n; i++) { const t = new THREE.Mesh(tg, new THREE.MeshLambertMaterial({ color: 0xffffff })); t.matrixAutoUpdate = false; t.frustumCulled = false; this.torso.push(t); this.g.add(t); }
    const sh = document.createElement("canvas"); sh.width = sh.height = 64; const c = sh.getContext("2d"), gr = c.createRadialGradient(32, 32, 4, 32, 32, 31); gr.addColorStop(0, "rgba(0,0,0,.55)"); gr.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = gr; c.fillRect(0, 0, 64, 64);
    this.sh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.25, 1.25).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }), n); this.sh.frustumCulled = false; this.sh.renderOrder = 1; this.g.add(this.sh);
    this.M = [...Array(12)].map(() => new THREE.Matrix4()); this.T = new THREE.Matrix4(); this.Z = new THREE.Matrix4().makeScale(0, 0, 0); this.E = new THREE.Euler(); this.Q = new THREE.Quaternion(); this.V = new THREE.Vector3(); this.V1 = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < n; i++) this.hide(i);
  }
  col(k, i, hex) { const im = this.m[k]; this.C = this.C || new THREE.Color(); this.C.set(hex); for (let j = 0; j < im.per; j++) im.setColorAt(i * im.per + j, this.C); im.instanceColor.needsUpdate = true; }
  hide(i) { for (const k in this.m) { const im = this.m[k]; for (let j = 0; j < im.per; j++) im.setMatrixAt(i * im.per + j, this.Z); im.instanceMatrix.needsUpdate = true; } this.torso[i].visible = false; this.sh.setMatrixAt(i, this.Z); this.sh.instanceMatrix.needsUpdate = true; this.info[i] = null; }
  /* o: {look, kit, num, name, gk, ht, cap} */
  dress(i, o) {
    const L = o.look, sk = SKINS[L.skin], hc = HAIRC[L.hc], a = o.gk ? o.kit.gk : o.kit.a, b = o.kit.b, shorts = o.gk ? "#20242c" : o.kit.s, slc = !o.gk && o.kit.pat === "sleeves" ? b : a;
    for (const k of ["thigh", "shin", "uarm", "farm", "neck", "head", "ear", "nose"]) this.col(k, i, sk);
    this.col("hips", i, shorts); this.col("shortleg", i, shorts); this.col("sock", i, o.gk ? o.kit.gk : o.kit.pat === "stripes" ? o.kit.a : lum(a) > .85 ? a : a); this.col("boot", i, BOOTS[L.boots]); this.col("sleeve", i, slc); this.col("lsl", i, slc);
    this.col("hand", i, o.gk ? "#f4f4f1" : L.glove ? "#17171b" : sk); this.col("eye", i, "#ffffff"); this.col("pup", i, "#1a1512"); this.col("brow", i, L.hair ? hc : "#2c1c12"); this.col("mouth", i, "#7c3a34"); this.col("band", i, "#f4f4f1"); this.col("arm", i, "#ffd21f");
    for (let h = 1; h < HAIRS.length; h++) this.col("hair" + h, i, hc); for (let h = 1; h < 4; h++) this.col("beard" + h, i, hc);
    const t = this.torso[i]; if (t.material.map) t.material.map.dispose(); t.material.map = shirtTexture(o.kit, o.num, o.name, o.gk, this.tex); t.material.needsUpdate = true; t.visible = true;
    this.info[i] = Object.assign({ s: (o.ht || 180) / 181, w: 1 + (L.build || 0) * .045 }, o);
    this.vis();
  }
  vis() { for (let h = 1; h < HAIRS.length; h++) this.m["hair" + h].visible = this.info.some(o => o && o.look.hair === h); for (let h = 1; h < 4; h++) this.m["beard" + h].visible = this.info.some(o => o && o.look.beard === h); this.m.band.visible = this.info.some(o => o && o.look.band); this.m.lsl.visible = this.info.some(o => o && (o.look.sl || o.gk)); this.m.arm.visible = this.info.some(o => o && o.cap); }
  loc(out, par, x, y, z, rx, ry, rz, s) { this.E.set(rx || 0, ry || 0, rz || 0, "YXZ"); this.Q.setFromEuler(this.E); this.T.compose(this.V.set(x, y, z), this.Q, s ? s : this.V1); return par ? out.multiplyMatrices(par, this.T) : out.copy(this.T); }
  /* p: {x,z,y,f,ph,speed,state,t,kt,dv,dy} */
  pose(i, p, time) {
    const o = this.info[i]; if (!o) return; const M = this.M, m = this.m, L = o.look, s = o.s;
    const A = clamp(p.speed / 7.5, 0, 1.15), sn = Math.sin(p.ph), idle = 1 - Math.min(1, A * 3), br = Math.sin(time * 2.2 + i) * .02 * idle;
    let y = (p.y || 0), pitch = A * .2, roll = 0, tL = sn * A * .95, tR = -sn * A * .95, kL = .08 + Math.max(0, -Math.cos(p.ph)) * A * 1.7, kR = .08 + Math.max(0, Math.cos(p.ph)) * A * 1.7, aL = -sn * A * .85, aR = sn * A * .85, el = .25 + A * 1.05, sp = .13 + A * .05, twist = -sn * A * .16, hipDrop = Math.abs(Math.cos(p.ph)) * A * .045, headP = -pitch * .6;
    if (p.kt < .42 && p.state === "run") { const k = p.kt / .42, sw = k < .25 ? lerp(-.5, -.95, k / .25) : lerp(-.95, 1.35, Math.min(1, (k - .25) / .45)); const f = k > .7 ? 1 - (k - .7) / .3 : 1; tR = lerp(tR, sw, f); kR = lerp(kR, k < .3 ? 1.35 : .15, f); aL = lerp(aL, sw * .9, f); aR = lerp(aR, -sw * .5, f); sp = .13 + .45 * f; pitch += .1 * f; }
    if (p.state === "slide") { const k = Math.min(1, (0.75 - p.t) / .16); y -= .62 * k; pitch = lerp(pitch, -1.05, k); tR = lerp(tR, .55, k); kR = .1; tL = lerp(tL, .75, k); kL = lerp(kL, 1.7, k); aL = aR = -.9 * k; sp = .13 + .7 * k; el = .4; headP = .7 * k; }
    else if (p.state === "down") { const k = Math.min(1, p.t / .35); y -= .5 * k; pitch = lerp(0, -.35, k); tL = tR = 1.25 * k; kL = kR = 1.9 * k; aL = aR = -.5 * k; sp = .4; }
    else if (p.state === "dive") { const k = Math.min(1, (.7 - p.t) / .22), s2 = -(p.dv || 1) * Math.sign(Math.sin(p.f) || 1); roll = -s2 * 1.28 * k * -1; y += Math.sin(clamp((.7 - p.t) / .7, 0, 1) * Math.PI) * (.25 + (p.dy || 0) * .32) - .35 * k; aL = aR = 2.9 * k; el = .1; sp = .12; tL = -.25; tR = .3; kL = .5; kR = .25; pitch = 0; }
    else if (p.state === "jump") { const k = Math.sin(clamp(p.t / .5, 0, 1) * Math.PI); y += k * .55; aL = aR = .5 * k; sp = .13 + .5 * k; tL = -.3 * k; tR = .35 * k; kL = kR = .7 * k; headP = .3 * k; }
    else if (p.state === "cele") {
      const c = o.look.cele | 0, b = Math.abs(Math.sin(time * 6 + i));
      if (c === 1) { y -= .5; tL = tR = -.1; kL = kR = 1.55; pitch = -.25; aL = aR = 1.2; sp = 1.1; el = .2; } else if (c === 2) { y += b * .42; aR = 2.8; el = .3; aL = -.2; kL = kR = .3 + b * .7; tL = tR = b * .4; } else if (c === 3) { aL = aR = 1.25; el = 1.9; sp = -.25; headP = .28; } else if (c === 4) { aL = Math.sin(time * 5) * 1.2; aR = -aL; el = 1.55; sp = .3; } else if (c === 5) { aR = 1.5; el = 2; sp = .75; aL = 0; } else { aL = aR = 1.0; sp = 1.35 + b * .15; el = .05; y += b * .1; }
    }
    if (p.hold) { aL = aR = 1.0; el = 1.0; sp = -.12; }
    if (p.throwIn) { aL = aR = 2.9; el = .5; sp = .05; }
    this.V1.set(s * o.w, s, s * o.w); const S1 = this.V1.clone(); this.V1.set(1, 1, 1);
    this.loc(M[0], null, p.x, y - hipDrop, p.z, 0, p.f, 0, S1); // ground frame
    this.loc(M[1], M[0], 0, .93, 0, pitch, 0, roll); // hips
    m.hips.setMatrixAt(i, M[1]);
    const legs = [[.092, tL, kL, 0], [-.092, tR, kR, 1]];
    for (const [x, th, kn, j] of legs) {
      this.loc(M[2], M[1], x, -.05, 0, -th - pitch * .55, 0, x > 0 ? .03 : -.03); const q = i * 2 + j; m.thigh.setMatrixAt(q, M[2]); m.shortleg.setMatrixAt(q, M[2]);
      this.loc(M[3], M[2], 0, -.44, 0, kn, 0, 0); m.shin.setMatrixAt(q, M[3]); if (L.so) { this.V1.set(1, .62, 1); this.loc(M[4], M[3], 0, -.165, 0, 0, 0, 0, this.V1.clone()); this.V1.set(1, 1, 1); } else this.loc(M[4], M[3], 0, -.035, 0); m.sock.setMatrixAt(q, M[4]);
      this.loc(M[5], M[3], 0, 0, 0, clamp(-kn * .25 + .1, -.4, .3)); m.boot.setMatrixAt(q, M[5]);
    }
    this.loc(M[6], M[1], 0, .04 + br, 0, pitch * .25, twist, 0); this.torso[i].matrix.copy(M[6]); this.torso[i].matrixWorldNeedsUpdate = true;
    for (const [x, an, j] of [[.188, aL, 0], [-.188, aR, 1]]) {
      const q = i * 2 + j; this.loc(M[7], M[6], x, .455, 0, -an, 0, (x > 0 ? 1 : -1) * sp); m.sleeve.setMatrixAt(q, M[7]); m.uarm.setMatrixAt(q, M[7]); if (j === 0) m.arm.setMatrixAt(i, o.cap ? M[7] : this.Z);
      this.loc(M[8], M[7], 0, -.28, 0, -el, 0, 0); m.farm.setMatrixAt(q, M[8]); m.hand.setMatrixAt(q, M[8]); m.lsl.setMatrixAt(q, L.sl || o.gk ? M[8] : this.Z);
      if (L.sl || o.gk) { this.V1.set(1.18, 1, 1.18); this.loc(M[8], M[7], 0, 0, 0, 0, 0, 0, this.V1.clone()); this.V1.set(1, 1, 1); m.uarm.setMatrixAt(q, M[8]); }
    }
    this.loc(M[9], M[6], 0, .595, 0); m.neck.setMatrixAt(i, M[9]);
    this.loc(M[10], M[6], 0, .765, .012, headP + br, -twist, 0); for (const k of ["head", "ear", "eye", "pup", "brow", "nose", "mouth"]) m[k].setMatrixAt(i, M[10]); m.band.setMatrixAt(i, L.band ? M[10] : this.Z);
    for (let h = 1; h < HAIRS.length; h++) if (m["hair" + h].visible) m["hair" + h].setMatrixAt(i, L.hair === h ? M[10] : this.Z);
    for (let h = 1; h < 4; h++) if (m["beard" + h].visible) m["beard" + h].setMatrixAt(i, L.beard === h ? M[10] : this.Z);
    this.V1.set(1, 1, 1); this.loc(M[11], null, p.x, .03, p.z); this.sh.setMatrixAt(i, M[11]);
  }
  flush() { for (const k in this.m) if (this.m[k].visible) this.m[k].instanceMatrix.needsUpdate = true; this.sh.instanceMatrix.needsUpdate = true; }
  dispose() { this.g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } if (o.dispose && o.isInstancedMesh) o.dispose(); }); this.scene.remove(this.g); }
}

function pitchTexture() {
  const W = 1536, H = 1024, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"), sx = W / 126, sz = H / 84, X = x => (x + 63) * sx, Z = z => (z + 42) * sz;
  g.fillStyle = "#2c7d3c"; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 18; i++) { g.fillStyle = i % 2 ? "#37934a" : "#2f8541"; g.fillRect(X(-HL + i * 105 / 18), Z(-HW), 105 / 18 * sx + 1, 68 * sz); }
  for (let i = 0; i < 9000; i++) { g.fillStyle = rnd() < .5 ? "rgba(255,255,255,.025)" : "rgba(0,0,0,.035)"; g.fillRect(rnd() * W, rnd() * H, 2, 5); }
  g.strokeStyle = "rgba(255,255,255,.92)"; g.fillStyle = "rgba(255,255,255,.92)"; g.lineWidth = 1.9; const R = (x, z, w, h) => g.strokeRect(X(x), Z(z), w * sx, h * sz), el = (x, z, r, a, b) => { g.beginPath(); g.ellipse(X(x), Z(z), r * sx, r * sz, 0, a || 0, b == null ? 7 : b); g.stroke(); }, dot = (x, z) => { g.beginPath(); g.ellipse(X(x), Z(z), 3, 3, 0, 0, 7); g.fill(); };
  R(-HL, -HW, 105, 68); g.beginPath(); g.moveTo(X(0), Z(-HW)); g.lineTo(X(0), Z(HW)); g.stroke(); el(0, 0, 9.15); dot(0, 0);
  for (const s of [-1, 1]) { R(s < 0 ? -HL : HL - 16.5, -20.15, 16.5, 40.3); R(s < 0 ? -HL : HL - 5.5, -9.16, 5.5, 18.32); dot(s * (HL - 11), 0); el(s * (HL - 11), 0, 9.15, s < 0 ? -.925 : Math.PI - .925, s < 0 ? .925 : Math.PI + .925); for (const t of [-1, 1]) el(s * HL, t * HW, 1, s < 0 ? (t < 0 ? 0 : -Math.PI / 2) : (t < 0 ? Math.PI / 2 : Math.PI), s < 0 ? (t < 0 ? Math.PI / 2 : 0) : (t < 0 ? Math.PI : Math.PI * 1.5)); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const SKIES = { day: ["#5fa8dc", "#cfe6f2", 1.5, 1.7, "#fff6e0"], dusk: ["#394a86", "#f3a679", 1.35, 1.6, "#ffd9b0"], night: ["#070b1c", "#1d2b52", 1.25, 1.75, "#eef4ff"] };
function buildStadium(scene, time, kits, name, rain) {
  const [top, low, hemi, sun, sc] = SKIES[time], g = new THREE.Group(); scene.add(g);
  const sky = document.createElement("canvas"); sky.width = 4; sky.height = 256; const s = sky.getContext("2d"), gr = s.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(.75, low); s.fillStyle = gr; s.fillRect(0, 0, 4, 256); const st = new THREE.CanvasTexture(sky); st.colorSpace = THREE.SRGBColorSpace; scene.background = st; scene.fog = new THREE.Fog(low, 120, 260);
  g.add(new THREE.HemisphereLight(0xffffff, 0x4b7a4f, hemi)); const d = new THREE.DirectionalLight(sc, sun); d.position.set(-30, 60, 40); g.add(d);
  const pitch = new THREE.Mesh(new THREE.PlaneGeometry(126, 84).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: pitchTexture() })); g.add(pitch);
  const apron = new THREE.Mesh(new THREE.PlaneGeometry(260, 200).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: "#26343a" })); apron.position.y = -.06; g.add(apron);
  const white = new THREE.MeshLambertMaterial({ color: "#ffffff" }), nc = document.createElement("canvas"); nc.width = nc.height = 64; const n = nc.getContext("2d"); n.strokeStyle = "rgba(255,255,255,.85)"; n.lineWidth = 3; n.strokeRect(0, 0, 64, 64);
  const net = (w, h, u, v) => { const t = new THREE.CanvasTexture(nc); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(u, v); return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: 2, depthWrite: false, opacity: .75 })); };
  for (const e of [-1, 1]) {
    const G = new THREE.Group(); G.position.x = e * HL; for (const z of [-GW - .06, GW + .06]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, GH, 10), white); p.position.set(0, GH / 2, z); G.add(p); const q = net(1.9, GH, 9, 11); q.position.set(e * .95, GH / 2, z); G.add(q); }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, GW * 2 + .24, 10).rotateX(Math.PI / 2), white); bar.position.y = GH + .06; G.add(bar); const bk = net(GW * 2, GH, 34, 11); bk.rotation.y = Math.PI / 2; bk.position.set(e * 1.9, GH / 2, 0); G.add(bk); const tp = net(GW * 2, 1.9, 34, 9); tp.rotation.set(-Math.PI / 2, 0, Math.PI / 2); tp.position.set(e * .95, GH, 0); G.add(tp); g.add(G);
  }
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.5, 6), new THREE.MeshLambertMaterial({ color: "#ffe14d" })); f.position.set(x * HL, .75, z * HW); g.add(f); const q = new THREE.Mesh(new THREE.PlaneGeometry(.45, .3), new THREE.MeshLambertMaterial({ color: kits[0].a, side: 2 })); q.position.set(x * HL + .22, 1.35, z * HW); g.add(q); }
  // advertising boards
  const ad = document.createElement("canvas"); ad.width = 2048; ad.height = 64; const A = ad.getContext("2d"), words = [name.toUpperCase(), "GAFFER 27", "PLAY THE GAME", name.toUpperCase(), "FIVE LEAGUES", "ONE GAFFER"]; words.forEach((w, i) => { A.fillStyle = [kits[0].a, "#101418", "#ff5a1f", kits[0].a, "#f4f1e6", "#0b6b45"][i]; A.fillRect(i * 342, 0, 342, 64); A.fillStyle = inkOn([kits[0].a, "#101418", "#ff5a1f", kits[0].a, "#f4f1e6", "#0b6b45"][i]); A.font = '700 40px "Barlow Condensed",sans-serif'; A.textAlign = "center"; A.fillText(w, i * 342 + 171, 47, 320); });
  const at = new THREE.CanvasTexture(ad); at.colorSpace = THREE.SRGBColorSpace; const am = new THREE.MeshBasicMaterial({ map: at }), board = (w, x, z, r) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.05), am); m.position.set(x, .55, z); m.rotation.y = r; g.add(m); };
  board(112, 0, -HW - 4.2, 0); board(74, -HL - 5, 0, Math.PI / 2); board(74, HL + 5, 0, -Math.PI / 2);
  // stands and crowd: rows of steps on three sides
  const stand = new THREE.MeshLambertMaterial({ color: time === "night" ? "#2a3140" : "#59626b" }), seats = [], rows = 15; const add = (x, y, z, r) => seats.push([x, y, z, r]);
  const step = (w, x, z, r, y0) => { for (let i = 0; i < rows; i++) { const off = i * .95 + (i > 7 ? 1.4 : 0), y = y0 + i * .62 + (i > 7 ? 1.5 : 0), m = new THREE.Mesh(new THREE.BoxGeometry(w, .62, .95), stand); const dx = Math.sin(r) * -off, dz = Math.cos(r) * -off; m.position.set(x + dx, y, z + dz); m.rotation.y = r; g.add(m); for (let k = 0; k < w / .95; k++) if (rnd() < .82) { const u = (k + .5) * .95 - w / 2 + ru(-.15, .15); add(x + dx + Math.cos(r) * u, y + .72, z + dz - Math.sin(r) * u, r); } } };
  step(116, 0, -HW - 7.5, 0, 1.3); step(66, -HL - 9, 0, Math.PI / 2, 1.3); step(66, HL + 9, 0, -Math.PI / 2, 1.3);
  const roof = new THREE.MeshLambertMaterial({ color: time === "day" ? "#e9edf0" : "#3b4557" }); const rf = (w, x, z, r) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, .5, 13), roof); m.position.set(x, 17.4, z); m.rotation.set(0, r, 0); g.add(m); }; rf(118, 0, -HW - 19, 0); rf(68, -HL - 20.5, 0, Math.PI / 2); rf(68, HL + 20.5, 0, Math.PI / 2);
  const crowd = []; const geo = mergeGeo([new THREE.BoxGeometry(.46, .55, .3), new THREE.BoxGeometry(.24, .26, .24).translate(0, .42, 0)]); const pal = [kits[0].a, kits[0].a, kits[0].b, kits[0].a, "#e8e4da", "#343a44", "#8a5a3b", kits[0].b];
  for (let q = 0; q < 3; q++) { const part = seats.filter((_, i) => i % 3 === q), im = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial(), part.length), M = new THREE.Matrix4(), C0 = new THREE.Color(); part.forEach(([x, y, z, r], i) => { M.makeRotationY(r); M.setPosition(x, y, z); im.setMatrixAt(i, M); const away = x > HL && z > 4; C0.set(away ? rc([kits[1].a, kits[1].a, kits[1].b, "#e8e4da"]) : rc(pal)); C0.multiplyScalar(time === "night" ? .62 : .85); im.setColorAt(i, C0); }); im.frustumCulled = false; g.add(im); crowd.push(im); }
  if (time !== "day") for (const x of [-38, 0, 38]) { const l = new THREE.Mesh(new THREE.BoxGeometry(9, 1.4, .4), new THREE.MeshBasicMaterial({ color: "#fdfdf4" })); l.position.set(x, 18.2, -HW - 12.6); g.add(l); }
  let drops = null; if (rain) { const N = 500, a = new Float32Array(N * 6); for (let i = 0; i < N; i++) { const x = ru(-40, 40), y = ru(0, 26), z = ru(-30, 40); a.set([x, y, z, x + .1, y - .9, z], i * 6); } const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.BufferAttribute(a, 3)); drops = new THREE.LineSegments(q, new THREE.LineBasicMaterial({ color: "#cfe0f0", transparent: true, opacity: .35 })); drops.frustumCulled = false; g.add(drops); }
  return { g, crowd, drops };
}
function ballMesh() {
  const c = document.createElement("canvas"); c.width = 128; c.height = 64; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, 128, 64); g.fillStyle = "#1b1f27"; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { g.beginPath(); g.arc(i * 21 + (j % 2) * 10 + 5, j * 22 + 10, 5, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.Mesh(new THREE.SphereGeometry(.15, 14, 10), new THREE.MeshLambertMaterial({ map: t }));
}

/* Small turntable used by the player creator and the title screen. */
class Preview {
  constructor(canvas, n) {
    this.c = canvas; this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); this.s = new THREE.Scene(); this.s.add(new THREE.HemisphereLight(0xffffff, 0x667788, 1.9)); const d = new THREE.DirectionalLight(0xffffff, 1.9); d.position.set(2, 4, 5); this.s.add(d);
    this.cam = new THREE.PerspectiveCamera(26, 1, .1, 50); this.rig = new Rig(this.s, n || 1, 256); this.a = .35; this.zoom = 0; this.time = 0; this.state = "run"; this.alive = true; this.auto = true; this.pos = [];
    this.size(); let last = 0; const loop = t => { if (!this.alive) return; if (!canvas.isConnected) { this.dispose(); return; } const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; this.tick(dt); this.raf = requestAnimationFrame(loop); }; this.raf = requestAnimationFrame(loop);
    let px = null; canvas.addEventListener("pointerdown", e => { px = e.clientX; this.auto = false; }); addEventListener("pointerup", this.up = () => { px = null; }); canvas.addEventListener("pointermove", e => { if (px != null) { this.a += (e.clientX - px) * .012; px = e.clientX; } });
  }
  size() { const w = this.c.clientWidth || 300, h = this.c.clientHeight || 300; if (this.w === w && this.h === h) return; this.w = w; this.h = h; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  tick(dt) { this.size(); this.time += dt; if (this.zoom && this.auto) this.a = lerp(this.a, .35, .08); else if (this.auto) this.a += dt * .5; const q = this.zoom ? [1.62, 1.35] : [.93, 5.1], n = this.rig.n; this.z1 = this.z1 == null ? q[1] : lerp(this.z1, q[1], .12); this.y1 = this.y1 == null ? q[0] : lerp(this.y1, q[0], .12); if (n === 1) { this.cam.position.set(0, this.y1 + .1, this.z1); this.cam.lookAt(0, this.y1, 0); } for (let i = 0; i < n; i++) { const o = this.pos[i] || {}; this.rig.pose(i, Object.assign({ x: 0, z: 0, y: 0, f: this.a, ph: 0, speed: 0, state: this.state, t: .3, kt: 9 }, o), this.time); } this.rig.flush(); this.r.render(this.s, this.cam); }
  dispose() { if (!this.alive) return; this.alive = false; cancelAnimationFrame(this.raf); removeEventListener("pointerup", this.up); this.rig.dispose(); this.r.dispose(); try { this.r.forceContextLoss(); } catch (e) { } }
}
