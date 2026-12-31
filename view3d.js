/* Gaffer 27 - 3D drawing: footballers, kits, stadium. Uses three.js r160 (global THREE) and human.js. */
"use strict";
const SKINS = ["#f6d7c0", "#eec1a0", "#dda57c", "#c68a5c", "#a96d42", "#8a5330", "#663a20", "#472815"];
const HAIRC = ["#15110f", "#2c1c12", "#4d301b", "#7a4e28", "#a8763a", "#d3ab5e", "#ecd9a0", "#a33f1c", "#8d8d90", "#f2f2ef", "#2563eb", "#e11d74", "#16a34a"];
const HAIRS = ["Shaved", "Buzz cut", "Short", "Quiff", "Curly", "Afro", "Long", "Top bun", "Mohawk", "Braids", "Side part", "Ponytail"];
const BEARDS = ["Clean", "Stubble", "Goatee", "Full beard"];
const BOOTS = ["#f4f4f1", "#17171b", "#ff4d2e", "#ffd21f", "#24c26a", "#1e8bff", "#ff3d9a", "#b14cff", "#8fe9ff", "#c9a227"];
const SLEEVES = ["Short", "Long"], SOCKS = ["Up", "Low"];
const CELES = ["Arms wide", "Knee slide", "Jump punch", "Sleeping", "Robot", "Salute"];

/* Appearance: your own edit first, then what the real man looks like (skin tone, hair, beard and build), then a made-up look. */
function lookOf(p) {
  if (p.look) return p.look;
  let h = 0; for (const c of p.name) h = (h * 31 + c.charCodeAt(0)) >>> 0; const r = n => { h = (h * 1103515245 + 12345) >>> 0; return (h >>> 8) % n; };
  const x = { skin: [0, 1, 1, 2, 4, 5, 6][r(7)], hair: [1, 2, 2, 3, 3, 4, 10][r(7)], hc: r(4), beard: [0, 0, 1, 1, 2, 3][r(6)], boots: r(10), sl: r(5) === 0 ? 1 : 0, so: 0, band: 0, glove: 0, build: r(3) - 1, cele: r(6) };
  const d = p.lk || (p.real && realOf(p) || [])[0]; if (d) { const n = i => parseInt(d[i], 36); x.skin = n(0); x.hair = n(1); x.hc = n(2); x.beard = n(3); x.build = n(4) - 2; }
  return x;
}
const hexDist = (a, b) => { const f = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), x = f(a), y = f(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
const lum = h => { const f = i => parseInt(h.substr(i, 2), 16); return (f(1) * .3 + f(3) * .59 + f(5) * .11) / 255; };
const inkOn = h => lum(h) > .55 ? "#14161a" : "#ffffff";
function kitOf(k) { const c = clubLook(k); if (c) return { a: c.col[0], b: c.col[1], s: c.col[2], pat: c.pat }; return { a: "#556677", b: "#ffffff", s: "#334455", pat: "plain" }; }
function matchKits(h, a) {
  const H = kitOf(h); let A = kitOf(a);
  if (hexDist(H.a, A.a) < 150 || (H.pat === "stripes" && hexDist(H.b, A.a) < 60)) { const o = [A.b, "#f5f5f0", "#1d2030", "#ffd93b"].sort((x, y) => Math.min(hexDist(y, H.a), hexDist(y, H.b) * 1.3) - Math.min(hexDist(x, H.a), hexDist(x, H.b) * 1.3))[0]; A = { a: o, b: A.a === o ? A.b : A.a, s: o, pat: "plain" }; }
  const gk = ["#35d07f", "#ff8a1f", "#e94fd0", "#2ec5ff", "#ffe14d"].sort((x, y) => Math.min(...[H.a, A.a].map(c => hexDist(c, y))) - Math.min(...[H.a, A.a].map(c => hexDist(c, x))));
  return [Object.assign(H, { gk: gk[0] }), Object.assign(A, { gk: gk[1] })];
}

// ---------------------------------------------------------------- model data
const unb = (t, T) => { const b = atob(t), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); };
const HM = { geo: {}, hair: {}, clips: null };
const NB = HUMAN.par.length, BHEAD = 4, HAIRK = [null, "buzz", "short", "quiff", "curly", "afro", "long", "bun", "mohawk", "braids", "part", "tail"];
function humanGeo(k) {
  if (HM.geo[k]) return HM.geo[k];
  const h = HUMAN[k], g = new THREE.BufferGeometry(), f = (a, m) => { const o = new Float32Array(a.length); for (let i = 0; i < a.length; i++) o[i] = a[i] / m; return o; };
  g.setAttribute("position", new THREE.BufferAttribute(f(unb(h.p, Int16Array), 16000), 3)); g.setAttribute("normal", new THREE.BufferAttribute(f(unb(h.nn, Int8Array), 127), 3)); g.setAttribute("uv", new THREE.BufferAttribute(f(unb(h.u, Uint16Array), 65535), 2));
  const a = unb(h.a, Uint8Array), c = new Float32Array(h.n * 3); for (let i = 0; i < h.n; i++) c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = .46 + .54 * a[i] / 255; g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  g.setAttribute("skinIndex", new THREE.BufferAttribute(new Uint16Array(unb(h.wi, Uint8Array)), 4)); g.setAttribute("skinWeight", new THREE.BufferAttribute(f(unb(h.wv, Uint8Array), 255), 4)); g.setIndex(new THREE.BufferAttribute(unb(h.i, Uint16Array), 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); return HM.geo[k] = g;
}
function hairGeo(k) {
  if (HM.hair[k]) return HM.hair[k];
  const h = HUMAN.hair[k], g = new THREE.BufferGeometry(), p = unb(h.p, Int16Array), n = unb(h.nn, Int8Array), a = unb(h.a, Uint8Array), P0 = new Float32Array(p.length), N0 = new Float32Array(p.length), C0 = new Float32Array(p.length);
  for (let i = 0; i < p.length; i++) { P0[i] = p[i] / 50000; N0[i] = n[i] / 127; C0[i] = a[i / 3 | 0] / 255; } g.setAttribute("position", new THREE.BufferAttribute(P0, 3)); g.setAttribute("normal", new THREE.BufferAttribute(N0, 3)); g.setAttribute("color", new THREE.BufferAttribute(C0, 3)); g.setIndex(new THREE.BufferAttribute(unb(h.i, Uint16Array), 1));
  return HM.hair[k] = g;
}
const smooth = t => t * t * (3 - 2 * t);
const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qrot = (q, x, y, z) => { const tx = 2 * (q[1] * z - q[2] * y), ty = 2 * (q[2] * x - q[0] * z), tz = 2 * (q[0] * y - q[1] * x); return [x + q[3] * tx + q[1] * tz - q[2] * ty, y + q[3] * ty + q[2] * tx - q[0] * tz, z + q[3] * tz + q[0] * ty - q[1] * tx]; };
const qto = (a, b) => { const l = Math.hypot(...a) * Math.hypot(...b) || 1, x = (a[1] * b[2] - a[2] * b[1]) / l, y = (a[2] * b[0] - a[0] * b[2]) / l, z = (a[0] * b[1] - a[1] * b[0]) / l, w = 1 + (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / l, n = Math.hypot(x, y, z, w) || 1; return [x / n, y / n, z / n, w / n]; }; // turns direction a into b
/* Motion clips: per frame, one local rotation per bone, plus hip height. Mirrored copies serve the other side. */
function motion() {
  if (HM.clips) return HM.clips; const C = {}, SW = [0, 1, 2, 3, 4, 9, 10, 11, 12, 5, 6, 7, 8, 17, 18, 19, 20, 13, 14, 15, 16];
  for (const [k, c] of Object.entries(HUMAN.clips)) {
    const r = unb(c.q, Int16Array), q = new Float32Array(r.length), m = new Float32Array(r.length); for (let i = 0; i < r.length; i++) q[i] = r[i] / 32767;
    for (let f = 0; f < c.n; f++) for (let b = 0; b < NB; b++) { const s = (f * NB + SW[b]) * 4, d = (f * NB + b) * 4; m[d] = q[s]; m[d + 1] = -q[s + 1]; m[d + 2] = -q[s + 2]; m[d + 3] = q[s + 3]; }
    C[k] = { n: c.n, q, m, y: c.y, d: c.d, T: c.T, ev: c.ev };
  }
  C.walk.d = 1.4; C.jog.d = 2.45; C.run.d = 3; C.sprint.d = 3.65; // metres the planted foot really covers per cycle
  const I = C.idle.q, mk = (y, m) => { const q = Float32Array.from(I); for (const [b, x, z] of m) { const o = b * 4, a = qmul(qmul([Math.sin(x / 2), 0, 0, Math.cos(x / 2)], [0, 0, Math.sin((z || 0) / 2), Math.cos((z || 0) / 2)]), [q[o], q[o + 1], q[o + 2], q[o + 3]]); q.set(a, o); } return { n: 1, q, m: q, y: [y], d: 0, T: 0, ev: 0 }; };
  C.fallF = mk(1, [[2, .15], [3, -.5], [6, -2.1, .35], [7, -.35], [10, -1.8, -.35], [11, -.6], [13, -.55], [14, .95], [17, .12], [18, .5]]); // going down on his front, hands out
  C.fallB = mk(1, [[2, .3], [3, .45], [6, .7, .5], [7, -.5], [10, .55, -.6], [11, -.7], [13, -1.05], [14, 1.1], [17, -.6], [18, .75]]); // and on his back
  return HM.clips = C;
}

// ---------------------------------------------------------------- painted kit, face and boots (one atlas per player)
let foldArt = null;
function folds() { // soft cloth shading laid over every shirt
  if (foldArt) return foldArt; const c = foldArt = document.createElement("canvas"); c.width = 96; c.height = 48; const g = c.getContext("2d"); g.scale(.1875, .1875); g.lineCap = "round";
  let h = 7; const r = () => (h = (h * 16807) % 2147483647) / 2147483647;
  for (const o of [0, 256]) for (let i = 0; i < 26; i++) { const x = o + 128 + (r() - .5) * 120, y = 60 + r() * 190, l = 24 + r() * 60, k = r() < .5; g.strokeStyle = k ? "rgba(0,0,0,.17)" : "rgba(255,255,255,.15)"; g.lineWidth = 3 + r() * 6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (r() - .5) * 26, y + l * .5, x + (x - o - 128) * -.18 + (r() - .5) * 16, y + l); g.stroke(); }
  for (const o of [0, 256]) for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { g.strokeStyle = i % 2 ? "rgba(255,255,255,.13)" : "rgba(0,0,0,.2)"; g.lineWidth = 5; g.beginPath(); g.moveTo(o + 128 + s * 52, 78 + i * 8); g.quadraticCurveTo(o + 128 + s * 34, 92 + i * 16, o + 128 + s * 14, 104 + i * 26); g.stroke(); }
  return c;
}
const mix = (a, b, t) => { const f = (h, i) => parseInt(h.substr(i, 2), 16); return "#" + [1, 3, 5].map(i => Math.round(f(a, i) + (f(b, i) - f(a, i)) * t).toString(16).padStart(2, "0")).join(""); };
function playerTexture(o, S0) {
  const c = document.createElement("canvas"); c.width = c.height = S0; let g = c.getContext("2d"); const H = S0 / 2, u = S0 / 512, L = o.look, kit = o.kit, a = o.gk ? kit.gk : kit.a, b = o.gk ? "#1d2229" : kit.b, sk = SKINS[L.skin], hc = HAIRC[L.hc], [top, bot, yN, hem] = HUMAN.ext;
  const X = (x, bk) => { const t = x / .84 + .5; return bk ? H + (1 - t) * H : t * H; }, Y = y => (top - y) / (top - bot) * H, busy = !o.gk && ["stripes", "band", "halves"].includes(kit.pat), ink = o.gk ? inkOn(a) : hexDist(a, b) > 170 && Math.abs(lum(a) - lum(b)) > .28 ? b : inkOn(a);
  // shirt
  g.fillStyle = a; g.fillRect(0, 0, S0, H); g.fillStyle = b;
  if (!o.gk) for (const k of [0, 1]) {
    if (kit.pat === "stripes") for (let i = -4; i <= 4; i++) { if (i & 1) { const p = X(i * .052 - .026, k), q = X(i * .052 + .026, k); g.fillRect(Math.min(p, q), 0, Math.abs(q - p), H); } }
    else if (kit.pat === "hoop") g.fillRect(k * H, Y(yN - .24), H, 30 * u); else if (kit.pat === "halves") g.fillRect(k ? H : H / 2, 0, H / 2, H); else if (kit.pat === "band") { const p = X(-.045, k), q = X(.045, k); g.fillRect(Math.min(p, q), 0, Math.abs(q - p), H); }
    else if (kit.pat === "cross") { g.fillRect(k * H, Y(yN - .22), H, 13 * u); g.fillRect(X(0, k) - 6 * u, 0, 12 * u, H); }
    else if (kit.pat === "sash") { g.save(); g.beginPath(); g.rect(k * H, 0, H, H); g.clip(); g.lineWidth = 24 * u; g.strokeStyle = b; g.beginPath(); g.moveTo(X(-.2, 0) + k * H, Y(yN)); g.lineTo(X(.2, 0) + k * H, Y(hem)); g.stroke(); g.restore(); }
    else { g.globalAlpha = .1; for (let i = 0; i < 12; i++) if (i & 1) g.fillRect(k * H, H * i / 12, H, H / 12); g.globalAlpha = 1; }
  }
  // sleeves, cuffs, collar, hem
  const slc = !o.gk && kit.pat === "sleeves" ? b : a, sh = HUMAN.rest[6], el = HUMAN.rest[7], dx = el[0] - sh[0], dy = el[1] - sh[1], ln = Math.hypot(dx, dy);
  for (const k of [0, 1]) for (const s of [-1, 1]) {
    const pt = (x, y) => [X(s * x, k), Y(y)], poly = P0 => { g.beginPath(); P0.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.fill(); };
    g.save(); g.beginPath(); g.rect(k * H, 0, H, H); g.clip();
    if (slc !== a || busy) { g.fillStyle = slc; poly([pt(.150, top), pt(.176, yN - .10), pt(.178, yN - .20), pt(.215, yN - .27), pt(.5, yN - .3), pt(.5, top)]); }
    const band = (t0, t1, col) => { g.fillStyle = col; const nx = -dy / ln * .16, ny = dx / ln * .16, p = t => [sh[0] + dx * t, sh[1] + dy * t]; const [x0, y0] = p(t0), [x1, y1] = p(t1); poly([pt(x0 + nx, y0 + ny), pt(x1 + nx, y1 + ny), pt(x1 - nx, y1 - ny), pt(x0 - nx, y0 - ny)]); };
    band(.735, .95, slc === a ? b : a); if (o.cap && s === 1) band(.42, .60, "#ffd21f");
    g.restore();
  }
  g.fillStyle = b; for (const k of [0, 1]) { const m = X(0, k), gy = Y(yN + (k ? .012 : -.018)); g.beginPath(); g.ellipse(m, gy - 20 * u, 27 * u, (k ? 24 : 27) * u, 0, 0, 7); g.fill(); }
  g.globalAlpha = .9; g.fillRect(0, Y(hem) - 7 * u, S0, 3 * u); g.globalAlpha = 1;
  g.drawImage(folds(), 0, 0, S0, H);
  // numbers, name, badge
  const bx = X(0, 1); if (busy) { g.fillStyle = a; g.fillRect(bx - 34 * u, Y(yN - .075), 68 * u, 92 * u); }
  g.fillStyle = ink; g.textAlign = "center"; g.font = `700 ${74 * u}px "Barlow Condensed",sans-serif`; g.fillText(o.num || "", bx, Y(yN - .30)); g.font = `700 ${15 * u}px "Barlow Condensed",sans-serif`; g.fillText((o.name || "").toUpperCase().slice(0, 13), bx, Y(yN - .098), 74 * u);
  g.font = `700 ${22 * u}px "Barlow Condensed",sans-serif`; if (busy) { g.fillStyle = a; g.fillRect(X(-.062, 0) - 12 * u, Y(yN - .175), 24 * u, 24 * u); } g.fillStyle = ink; g.fillText(o.num || "", X(-.062, 0), Y(yN - .20)); const cx = X(.066, 0), cy = Y(yN - .165); g.beginPath(); g.moveTo(cx - 7 * u, cy - 8 * u); g.lineTo(cx + 7 * u, cy - 8 * u); g.lineTo(cx + 7 * u, cy + 2 * u); g.quadraticCurveTo(cx + 5 * u, cy + 8 * u, cx, cy + 11 * u); g.quadraticCurveTo(cx - 5 * u, cy + 8 * u, cx - 7 * u, cy + 2 * u); g.fill(); g.fillStyle = ink === b ? a : b; g.fillRect(cx - 1.5 * u, cy - 6 * u, 3 * u, 13 * u);
  // face
  const FX = x => (x / HUMAN.HX * .5 + .5) * H, FY = y => H + (HUMAN.HB[1] - y) / (HUMAN.HB[1] - HUMAN.HB[0]) * H, ey = HUMAN.rest[4][1] + .0433, dk = mix(sk, "#2a0f08", .42), W = H / (2 * HUMAN.HX);
  g.fillStyle = sk; g.fillRect(0, H, H, H); g.save(); g.beginPath(); g.rect(0, H, H, H); g.clip();
  const soft = (x, y, rx, ry, col, al) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, col); q.addColorStop(1, col + "00"); g.save(); g.globalAlpha = al; g.translate(FX(x), FY(y)); g.scale(rx * W, ry * W); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  for (const s of [-1, 1]) { soft(s * .031, ey + .004, .027, .02, dk, .5); soft(s * .044, ey - .036, .03, .026, mix(sk, "#c4412e", .5), .28); soft(s * .009, ey - .043, .007, .005, dk, .8); }
  soft(0, ey - .012, .012, .03, mix(sk, "#ffffff", .5), .2); soft(0, ey - .067, .03, .014, mix(sk, "#8c2f2b", .55), .75);
  g.strokeStyle = mix(sk, "#3b0f0d", .7); g.lineWidth = .0022 * W; g.beginPath(); g.moveTo(FX(-.021), FY(ey - .0655)); g.quadraticCurveTo(FX(0), FY(ey - .069), FX(.021), FY(ey - .0655)); g.stroke();
  const bw = L.hc === 6 || L.hc === 9 ? mix(hc, "#5a4326", .45) : L.hc >= 10 ? "#2c1c12" : hc; g.strokeStyle = bw; g.lineCap = "round"; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { g.globalAlpha = .75; g.lineWidth = (.0062 - i * .0012) * W; g.beginPath(); g.moveTo(FX(s * .0155), FY(ey + .0155 + i * .0008)); g.quadraticCurveTo(FX(s * .034), FY(ey + .0245 + i * .001), FX(s * .0495), FY(ey + .0145)); g.stroke(); }
  g.strokeStyle = "#1b0f0a"; g.globalAlpha = .75; g.lineWidth = .0022 * W; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(FX(s * .0175), FY(ey + .0005)); g.quadraticCurveTo(FX(s * .031), FY(ey + .0118), FX(s * .0455), FY(ey + .001)); g.stroke(); } g.globalAlpha = 1;
  if (L.beard) { // stubble, goatee, full
    const al = [0, .3, .75, .74][L.beard]; g.fillStyle = bw; g.save(); const bc = document.createElement("canvas"); bc.width = bc.height = H / 3 | 0; const g0 = g; g = bc.getContext("2d"); g.scale(bc.width / H, bc.width / H); g.translate(0, -H); g.fillStyle = bw; g.beginPath();
    if (L.beard !== 2) { g.moveTo(FX(-.086), FY(ey - .012)); g.quadraticCurveTo(FX(-.074), FY(ey - .058), FX(-.041), FY(ey - .060)); g.quadraticCurveTo(FX(-.022), FY(ey - .049), FX(0), FY(ey - .0525)); g.quadraticCurveTo(FX(.022), FY(ey - .049), FX(.041), FY(ey - .060)); g.quadraticCurveTo(FX(.074), FY(ey - .058), FX(.086), FY(ey - .012)); g.lineTo(FX(.095), FY(ey - .085)); g.quadraticCurveTo(FX(.05), FY(ey - .14), FX(0), FY(ey - .136)); g.quadraticCurveTo(FX(-.05), FY(ey - .14), FX(-.095), FY(ey - .085)); g.closePath(); g.moveTo(FX(.0255), FY(ey - .0675)); g.ellipse(FX(0), FY(ey - .0675), .0255 * W, .0112 * W, 0, 0, 7, true); }
    else { g.ellipse(FX(0), FY(ey - .098), .024 * W, .022 * W, 0, 0, 7); g.moveTo(FX(.03), FY(ey - .053)); g.ellipse(FX(0), FY(ey - .053), .029 * W, .0055 * W, 0, 0, 7); }
    g.fill("evenodd"); g = g0; g.globalAlpha = al; g.imageSmoothingQuality = "high"; g.drawImage(bc, 0, H, H, H); g.restore();
  }
  if (!L.hair) { g.save(); g.translate(FX(0), FY(ey + .135)); g.scale(.115 * W, .078 * W); const q = g.createRadialGradient(0, 0, .55, 0, 0, 1); q.addColorStop(0, hc + "48"); q.addColorStop(1, hc + "00"); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); }
  g.restore();
  // swatches
  const q = S0 / 8, at = i => [H + (i % 4) * q, H + (i / 4 | 0) * q], fill = (i, col) => { const [x, y] = at(i); g.fillStyle = col; g.fillRect(x, y, q + 1, q + 1); return [x, y]; }, sc = o.gk ? "#1d2229" : kit.s, st = o.gk ? kit.gk : lum(sc) > .8 && hexDist(sc, a) > 60 ? a : b, sock = o.gk ? kit.gk : a;
  for (let i = 0; i < 16; i++) fill(i, sk);
  let [x, y] = fill(2, sc); g.fillStyle = st; g.fillRect(x, y + q * .915, q, q * .05); g.globalAlpha = .85; g.fillRect(x + q * .9, y, q * .1, q); g.globalAlpha = .12; g.fillStyle = "#000"; for (let i = 0; i < 4; i++) g.fillRect(x + q * (.12 + i * .22), y, q * .07, q); g.globalAlpha = 1;
  [x, y] = fill(3, sock); g.fillStyle = hexDist(sock, b) > 60 ? b : inkOn(sock); g.fillRect(x, y, q, q * .1); g.fillRect(x, y + q * .15, q, q * .035); if (L.so) { g.fillStyle = sk; g.fillRect(x, y, q, q * .5); g.fillStyle = hexDist(sock, b) > 60 ? b : inkOn(sock); g.fillRect(x, y + q * .5, q, q * .06); }
  fill(4, BOOTS[L.boots]); fill(5, inkOn(BOOTS[L.boots]) === "#ffffff" ? "#e8e8e2" : "#33363c"); fill(7, o.gk ? "#f2f2ee" : L.glove ? "#17171b" : sk); fill(13, L.sl || o.gk ? slc : sk);
  [x, y] = fill(6, "#f1ede6"); g.fillStyle = L.skin > 3 || L.hc < 3 ? "#3a2313" : ["#4a6f86", "#5a7a4a", "#6b4a2a"][(o.num | 0) % 3]; g.beginPath(); g.arc(x + q / 2, y + q / 2, q * .235, 0, 7); g.fill(); g.fillStyle = "#050403"; g.beginPath(); g.arc(x + q / 2, y + q / 2, q * .11, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x + q * .56, y + q * .42, q * .04, 0, 7); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; return t;
}

// ---------------------------------------------------------------- figures
const LOCO = [["idle", 0], ["walk", 1.35], ["jog", 3.4], ["run", 5.2], ["sprint", 7.6]];
class Rig {
  constructor(scene, n, tex, detail) {
    this.n = n; this.scene = scene; this.tex = tex || 512; this.g = new THREE.Group(); scene.add(this.g); this.info = []; this.C = motion(); this.ball = null; const geo = humanGeo(detail ? "hi" : "lo");
    this.f = []; this.hair = {}; this.col = new THREE.Color(); this.Z = new THREE.Matrix4().makeScale(0, 0, 0); this.hm = new THREE.Matrix4();
    for (let i = 0; i < n; i++) {
      const bones = []; for (let b = 0; b < NB; b++) bones.push(new THREE.Bone()); const sk = new THREE.Skeleton(bones); sk.computeBoneTexture(); sk.update = () => { };
      const m = new THREE.SkinnedMesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, metalness: 0 })); m.bind(sk, new THREE.Matrix4()); m.frustumCulled = false; m.visible = false; m.castShadow = true; this.g.add(m);
      this.f.push({ m, sk, q: null, G: new Float64Array(NB * 4), P: new Float64Array(NB * 3), t: new Float32Array(NB * 4), ph: Math.random(), sp: 0, y: 1, lean: 0, pit: 0, yaw: 0, look: 0, lx: 0, lz: 0, lf: 0, lt: 0, act: "", since: 9, vx: 0, vz: 0, tw: 0, th: 0, td: 0, ro: 0, ft: [{ on: 0, x: 0, z: 0, ox: 0, oz: 0 }, { on: 0, x: 0, z: 0, ox: 0, oz: 0 }], ov: [] });
    }
    HAIRK.forEach((k, h) => { if (!k) return; const im = new THREE.InstancedMesh(hairGeo(k), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .72 }), n); im.frustumCulled = false; im.castShadow = true; im.visible = false; for (let i = 0; i < n; i++) im.setMatrixAt(i, this.Z); im.setColorAt(0, this.col); this.hair[h] = im; this.g.add(im); });
    const bd = this.band = new THREE.InstancedMesh(new THREE.TorusGeometry(.0905, .0075, 6, 26).rotateX(Math.PI / 2 - .1).scale(.9, 1.7, 1.08).translate(0, .098, .008), new THREE.MeshStandardMaterial({ color: "#f4f4f1" }), n); bd.frustumCulled = false; bd.visible = false; for (let i = 0; i < n; i++) bd.setMatrixAt(i, this.Z); this.g.add(bd);
    const sh = document.createElement("canvas"); sh.width = sh.height = 64; const c = sh.getContext("2d"), gr = c.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, "rgba(0,0,0,.5)"); gr.addColorStop(.5, "rgba(0,0,0,.2)"); gr.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = gr; c.fillRect(0, 0, 64, 64);
    this.sh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.15, 1.15).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }), n); this.sh.frustumCulled = false; this.sh.renderOrder = 1; for (let i = 0; i < n; i++) this.sh.setMatrixAt(i, this.Z); this.g.add(this.sh);
  }
  hide(i) { this.f[i].m.visible = false; for (const h in this.hair) this.hair[h].setMatrixAt(i, this.Z); this.band.setMatrixAt(i, this.Z); this.sh.setMatrixAt(i, this.Z); this.info[i] = null; }
  /* o: {look, kit, num, name, gk, ht, cap, left} */
  dress(i, o) {
    const m = this.f[i].m, L = o.look; if (m.material.map) m.material.map.dispose(); m.material.map = playerTexture(o, this.tex); m.material.needsUpdate = true; m.visible = true;
    for (const h in this.hair) { this.hair[h].setMatrixAt(i, this.Z); this.hair[h].setColorAt(i, this.col.set(HAIRC[L.hc])); this.hair[h].instanceColor.needsUpdate = true; } this.band.setMatrixAt(i, this.Z);
    this.info[i] = Object.assign({ s: (o.ht || 180) / 183, w: 1 + (L.build || 0) * .045 }, o); this.f[i].q = null; this.vis();
  }
  vis() { for (const h in this.hair) this.hair[h].visible = this.info.some(o => o && o.look.hair === +h); this.band.visible = this.info.some(o => o && o.look.band); }
  add(t, clip, mir, fr, w) { // t += w * clip(frame), sign-aligned
    const q = mir ? clip.m : clip.q, n = clip.n; let i0 = Math.floor(fr), a = fr - i0; const loop = clip.d > 0; const i1 = loop ? (i0 + 1) % n : Math.min(i0 + 1, n - 1); i0 = loop ? i0 % n : clamp(i0, 0, n - 1); const o0 = i0 * NB * 4, o1 = i1 * NB * 4, w0 = w * (1 - a), w1 = w * a;
    for (let b = 0; b < NB * 4; b += 4) { for (const [o, v] of [[o0, w0], [o1, w1]]) { if (v <= 0) continue; const s = t[b] * q[o + b] + t[b + 1] * q[o + b + 1] + t[b + 2] * q[o + b + 2] + t[b + 3] * q[o + b + 3] < 0 ? -v : v; t[b] += s * q[o + b]; t[b + 1] += s * q[o + b + 1]; t[b + 2] += s * q[o + b + 2]; t[b + 3] += s * q[o + b + 3]; } }
    return clip.y[i0] * w0 + clip.y[i1] * w1;
  }
  /* p: {x,z,y,f,speed,state,t,kt,big,dv,dy,hold,throwIn,ready} */
  pose(i, p, time) {
    const o = this.info[i], A = this.f[i]; if (!o) return; const C = this.C, t = A.t, L = o.look;
    let dt = clamp(time - A.lt, 0, .1); if (!A.q) dt = 0; const jx = p.x - A.lx, jz = p.z - A.lz, mv = Math.hypot(jx, jz), cut = !A.q || mv > 2.2; if (cut) { A.sp = p.speed || 0; A.vx = Math.sin(p.f) * A.sp; A.vz = Math.cos(p.f) * A.sp; A.ft[0].on = A.ft[1].on = 0; A.ft[0].ox = A.ft[0].oz = A.ft[1].ox = A.ft[1].oz = 0; }
    const fw = jx * Math.sin(p.f) + jz * Math.cos(p.f), raw = cut || !dt ? p.speed || 0 : mv / dt; A.sp += (Math.min(raw, 10) - A.sp) * (1 - Math.exp(-10 * dt)); const sp = A.sp * o.s ** -1;
    // locomotion, driven by distance covered so feet stay planted
    let k = 1; while (k < LOCO.length - 1 && sp > LOCO[k][1]) k++; const a = LOCO[k - 1], b = LOCO[k], w = clamp((sp - a[1]) / (b[1] - a[1]), 0, 1), stride = (C[a[0]].d || 1.45) * (1 - w) + C[b[0]].d * w; if (!cut) A.ph = (A.ph + (A.rev ? -1 : 1) * mv / (stride * o.s) + 1) % 1;
    { let d = mv > .004 ? angDiff(p.f, Math.atan2(jx, jz)) : 0; if (Math.abs(d) > (A.rev ? 1.4 : 1.9)) { A.rev = 1; d -= Math.sign(d) * Math.PI; } else if (mv > .004) A.rev = 0; A.tw += (clamp(d, -1.25, 1.25) * clamp(A.sp / .9, 0, 1) - A.tw) * (1 - Math.exp(-9 * dt)); } // hips follow the run, chest follows the eyes
    A.since += dt; t.fill(0); let y = 0, rate = lerp(14, 70, clamp(A.since / .3, 0, 1)), root = 0, ex = 0, kick = 0; const fr = c => c.d > 0 ? A.ph * c.n : 0; let act = "";
    const loco = v => { y += this.add(t, C[a[0]], 0, fr(C[a[0]]), (1 - w) * v); y += this.add(t, C[b[0]], 0, fr(C[b[0]]), w * v); };
    const still = (n, r, mir) => { t.fill(0); y = this.add(t, C[n], mir, 0, 1); rate = r; act = n; };
    const st = p.state; loco(1);
    if (st === "slide") { still("slide", 17); }
    else if (st === "dive" || (st === "down" && A.act === "dive" && p.t > .16)) {
      const left = -Math.sin(p.f) * (p.dv || 1) > 0; still("dive", 16, !left); const e = st === "dive" ? clamp((.7 - p.t) / .7, 0, 1) : 1; const pk = .42 + (p.dy || 0) * .4; y = e < .25 ? lerp(.95, pk, e / .25) : lerp(pk, .2, ((e - .25) / .75) ** 1.6); root = 1; A.dvv = p.dv;
    } else if (st === "fall") { const c = Math.cos(p.dv - p.f) > -.25 ? "fallF" : "fallB"; still(c, 13); }
    else if (st === "down") still("down", 9);
    else if (st === "jump") { const c = C.jump, e = c.ev - .16 + (.5 - p.t) * 1.05; t.fill(0); y = this.add(t, c, 0, clamp(e, 0, c.T) * (c.n - 1) / c.T, 1); rate = 22; root = 1; act = "jump"; }
    else if (st === "cele") { const c = L.cele | 0; still("c" + c, 9); if (c === 2) { const h = Math.abs(Math.sin(time * 5.2 + i)); y += h * .34; root = 1; } if (c === 0) y += Math.abs(Math.sin(time * 5 + i)) * .03; if (c === 4 && Math.sin(time * 5) > 0) still("c4", 11, 1); }
    else if (p.throwIn || p.thr > 0) still("throw", p.thr > 0 ? 22 : 10); else if (p.hold && A.sp < 3) still("hold", 12);
    else if (p.kt < .5) { const c = p.big ? C.shoot : C.pass, e = c.ev - .045 + p.kt, v = clamp(1 - (p.kt - .24) / .2, 0, 1); if (v > 0) { t.fill(0); y = 0; loco(1 - v); y += this.add(t, c, o.left, clamp(e, 0, c.T) * (c.n - 1) / c.T, v); rate = 48; act = "kick"; } }
    else if (p.ready && A.sp < 2) still("crouch", 9);
    if (A.act !== act) { A.since = 0; A.act = act === "" && A.act === "dive" ? "" : act; }
    // ease every joint towards the target pose
    const e = cut ? 1 : 1 - Math.exp(-rate * dt), q = A.q || (A.q = new Float32Array(NB * 4)); 
    for (let j = 0; j < NB * 4; j += 4) { let l = Math.hypot(t[j], t[j + 1], t[j + 2], t[j + 3]) || 1; const s = (q[j] * t[j] + q[j + 1] * t[j + 1] + q[j + 2] * t[j + 2] + q[j + 3] * t[j + 3] < 0 ? -1 : 1) / l; let n = 0; for (let v = 0; v < 4; v++) { q[j + v] += (t[j + v] * s - q[j + v]) * e; n += q[j + v] ** 2; } n = Math.sqrt(n) || 1; for (let v = 0; v < 4; v++) q[j + v] /= n; }
    A.y += (y - A.y) * (cut || root ? 1 : 1 - Math.exp(-20 * dt));
    // lean into turns and accelerations, turn the head to the ball
    const vx = cut || !dt ? A.vx : jx / dt, vz = cut || !dt ? A.vz : jz / dt, gx0 = clamp((vx - A.vx) * 1.1, -14, 14), gz0 = clamp((vz - A.vz) * 1.1, -14, 14), kv = 1 - Math.exp(-10 * dt); A.vx += (vx - A.vx) * kv; A.vz += (vz - A.vz) * kv;
    const sF = Math.sin(p.f), cF = Math.cos(p.f), acR = (cF * gx0 - sF * gz0) * 10, acF = (sF * gx0 + cF * gz0) * 10, mo = !act || act === "kick" ? 1 : 0; // he leans into starts, stops and turns as hard as he pushes
    A.lean += (clamp(-Math.atan(acR / 9.8) * .62, -.4, .4) * mo - A.lean) * (1 - Math.exp(-9 * dt)); A.pit += (clamp(Math.atan(acF / 9.8) * .5, -.3, .36) * mo - A.pit) * (1 - Math.exp(-8 * dt));
    const bx = p.bx || 0, bz = p.bz || 0, lean = A.lean - (cF * bx - sF * bz), pit = A.pit + sF * bx + cF * bz;
    if (st === "fall") { const e = 1.3 - p.t; if (A.th < .02) A.td = p.dv; A.th = 1.5 * Math.min(1, (e / .4) ** 1.8); A.ro = (p.dy || 0) * Math.PI * 2 * smooth(clamp((e - .3) / .6, 0, 1)); } else { A.ro = 0; A.th = cut ? 0 : A.th * Math.exp(-8 * dt); if (A.th < .01) A.th = 0; }
    let lk = 0; if (this.ball && st !== "cele" && st !== "dive") lk = clamp(angDiff(p.f, Math.atan2(this.ball.x - p.x, this.ball.z - p.z)), -1.15, 1.15); A.look += (lk - A.look) * (1 - Math.exp(-6 * dt));
    A.lx = p.x; A.lz = p.z; A.lf = p.f; A.lt = time;
    // forward kinematics straight into the skinning matrices
    const G = A.G, P = A.P, R = HUMAN.rest, par = HUMAN.par, M = A.sk.boneMatrices, S = o.s, W0 = S * o.w, cf = Math.cos(p.f), sf = Math.sin(p.f), br = Math.sin(time * 1.9 + i * 1.7) * .018 * (1 - clamp(A.sp, 0, 1));
    const q4 = (x, y, z, a) => { const s = Math.sin(a / 2); return [x * s, y * s, z * s, Math.cos(a / 2)]; };
    let R0 = qmul(q4(1, 0, 0, pit * .6), qmul(q4(0, 0, 1, lean), q4(0, 1, 0, A.tw))); let hy = A.y - (1 - Math.cos(lean) * Math.cos(pit)) * .9;
    if (A.th) { const d = A.td - p.f; R0 = qmul(q4(Math.cos(d), 0, -Math.sin(d), A.th), qmul(q4(0, 1, 0, A.ro), R0)); hy = lerp(.17, hy, Math.max(0, Math.cos(A.th))); }
    const q0 = [q[0], q[1], q[2], q[3]], rq = qmul(R0, q0), ru0 = qmul(q4(0, 1, 0, A.tw), q0), OV = A.ov; OV.length = 0;
    // planted boots stay where they landed: the leg is bent to reach the spot until the foot leaves the grass
    if (dt || cut) for (let s = 0; s < 2; s++) {
      const h = s ? 17 : 13, F = A.ft[s], lq = b => [q[b * 4], q[b * 4 + 1], q[b * 4 + 2], q[b * 4 + 3]], jo = (a, b, g, o) => { const v = qrot(g, R[b][0] - R[a][0], R[b][1] - R[a][1], R[b][2] - R[a][2]); return [o[0] + v[0], o[1] + v[1], o[2] + v[2]]; };
      const o0 = [0, hy, 0], H = jo(0, h, rq, o0), g1 = qmul(rq, lq(h)), K = jo(h, h + 1, g1, H), g2 = qmul(g1, lq(h + 1)), N = jo(h + 1, h + 2, g2, K), g3 = qmul(g2, lq(h + 2)), T = jo(h + 2, h + 3, g3, N);
      const ok = mo && !A.th && st === "run"; let low = T[1] < .062 || N[1] < .104, ny = N[1]; // heights as they would be without the lean, so a leaning man's boots neither sink nor float
      if (ok) { const a1 = [0, A.y, 0], h0 = jo(0, h, ru0, a1), u1 = qmul(ru0, lq(h)), k0 = jo(h, h + 1, u1, h0), u2 = qmul(u1, lq(h + 1)), n0 = jo(h + 1, h + 2, u2, k0), t0 = jo(h + 2, h + 3, qmul(u2, lq(h + 2)), n0); low = t0[1] < .062 || n0[1] < .104; ny = n0[1]; }
      const wx = p.x + cf * T[0] * W0 + sf * T[2] * W0, wz = p.z - sf * T[0] * W0 + cf * T[2] * W0;
      if (ok && low && !(F.hold > 0)) { if (!F.on) { F.on = 1; F.x = wx + F.ox; F.z = wz + F.oz; } F.ox = F.x - wx; F.oz = F.z - wz; if (Math.hypot(F.ox, F.oz) > .3) { F.on = 0; F.hold = .13; } }
      else { F.on = 0; F.hold = low ? (F.hold || 0) - dt : 0; const z = Math.exp(-(ok ? 13 : 20) * dt); F.ox *= z; F.oz *= z; }
      const off = Math.hypot(F.ox, F.oz); if (off < .002 && Math.abs(ny - N[1]) < .004) continue;
      const dx = (cf * F.ox - sf * F.oz) / W0, dz = (sf * F.ox + cf * F.oz) / W0, tx = N[0] + dx - H[0], ty = ny + (F.on ? 0 : Math.min(.07, off * .35)) - H[1], tz = N[2] + dz - H[2], l1 = Math.hypot(K[0] - H[0], K[1] - H[1], K[2] - H[2]), l2 = Math.hypot(N[0] - K[0], N[1] - K[1], N[2] - K[2]), D0 = Math.hypot(tx, ty, tz), D = Math.min(D0, (l1 + l2) * .998), ux = tx / D0, uy = ty / D0, uz = tz / D0;
      const kx = K[0] - H[0], ky = K[1] - H[1], kz = K[2] - H[2]; let dt0 = kx * ux + ky * uy + kz * uz, px = kx - ux * dt0, py = ky - uy * dt0, pz = kz - uz * dt0, pl = Math.hypot(px, py, pz); if (pl < .01) { px = -ux * uz; py = -uy * uz; pz = 1 - uz * uz; pl = Math.hypot(px, py, pz) || 1; }
      const ca = clamp((l1 * l1 + D * D - l2 * l2) / (2 * l1 * D), -1, 1), sa = Math.sqrt(1 - ca * ca), k2 = [(ux * ca + px / pl * sa) * l1, (uy * ca + py / pl * sa) * l1, (uz * ca + pz / pl * sa) * l1];
      OV[h] = qmul(qto([kx, ky, kz], k2), g1); OV[h + 1] = qmul(qto([N[0] - K[0], N[1] - K[1], N[2] - K[2]], [ux * D - k2[0], uy * D - k2[1], uz * D - k2[2]]), g2); OV[h + 2] = g3;
    }
    for (let b0 = 0; b0 < NB; b0++) {
      const j = b0 * 4; let x = q[j], yq = q[j + 1], z = q[j + 2], w1 = q[j + 3];
      if (b0 === 1 || b0 === 2) { const h = pit * .2, s = Math.sin(h / 2), c = Math.cos(h / 2); [x, yq, z, w1] = [c * x + s * w1, c * yq - s * z, c * z + s * yq, c * w1 - s * x]; }
      if ((b0 === 1 || b0 === 2) && A.tw) { const h = -A.tw * .25, s = Math.sin(h), c = Math.cos(h); [x, yq, z, w1] = [c * x + s * z, c * yq + s * w1, c * z - s * x, c * w1 - s * yq]; }
      if (b0 === 1 && br) { const s = br / 2; [x, yq, z, w1] = [x + s * w1, yq - s * z, z + s * yq, w1 - s * x]; }
      if (b0 === 3 || b0 === BHEAD) { const h = A.look * (b0 === 3 ? .2 : .32), s = Math.sin(h), c = Math.cos(h); [x, yq, z, w1] = [c * x + s * z, c * yq + s * w1, c * z - s * x, c * w1 - s * yq]; }
      const pa = par[b0]; let gx, gy, gz, gw;
      if (pa < 0) { // root: lean then pitch
        gx = rq[0]; gy = rq[1]; gz = rq[2]; gw = rq[3]; P[0] = 0; P[1] = hy; P[2] = 0;
      } else {
        const u = pa * 4, ax = G[u], ay = G[u + 1], az = G[u + 2], aw = G[u + 3]; gx = aw * x + ax * w1 + ay * z - az * yq; gy = aw * yq - ax * z + ay * w1 + az * x; gz = aw * z + ax * yq - ay * x + az * w1; gw = aw * w1 - ax * x - ay * yq - az * z;
        const vx = R[b0][0] - R[pa][0], vy = R[b0][1] - R[pa][1], vz = R[b0][2] - R[pa][2], tx = 2 * (ay * vz - az * vy), ty = 2 * (az * vx - ax * vz), tz = 2 * (ax * vy - ay * vx); P[b0 * 3] = P[pa * 3] + vx + aw * tx + ay * tz - az * ty; P[b0 * 3 + 1] = P[pa * 3 + 1] + vy + aw * ty + az * tx - ax * tz; P[b0 * 3 + 2] = P[pa * 3 + 2] + vz + aw * tz + ax * ty - ay * tx;
      }
      if (OV[b0]) [gx, gy, gz, gw] = OV[b0];
      G[j] = gx; G[j + 1] = gy; G[j + 2] = gz; G[j + 3] = gw;
      const r00 = 1 - 2 * (gy * gy + gz * gz), r01 = 2 * (gx * gy - gz * gw), r02 = 2 * (gx * gz + gy * gw), r10 = 2 * (gx * gy + gz * gw), r11 = 1 - 2 * (gx * gx + gz * gz), r12 = 2 * (gy * gz - gx * gw), r20 = 2 * (gx * gz - gy * gw), r21 = 2 * (gy * gz + gx * gw), r22 = 1 - 2 * (gx * gx + gy * gy), v = R[b0];
      const px = P[b0 * 3], py = P[b0 * 3 + 1], pz = P[b0 * 3 + 2], wr = (E, ox, oy, oz) => { // world = T * Ry(f) * S * (R|t)
        const c = (m0, m1, m2, at, tr) => { const X = m0 * W0, Y = m1 * S, Z = m2 * W0; E[at] = cf * X + sf * Z + (tr ? p.x : 0); E[at + 1] = Y + (tr ? (p.y || 0) : 0); E[at + 2] = -sf * X + cf * Z + (tr ? p.z : 0); E[at + 3] = tr ? 1 : 0; };
        c(r00, r10, r20, 0); c(r01, r11, r21, 4); c(r02, r12, r22, 8); c(px - (r00 * ox + r01 * oy + r02 * oz), py - (r10 * ox + r11 * oy + r12 * oz), pz - (r20 * ox + r21 * oy + r22 * oz), 12, 1);
      };
      if (b0 === BHEAD) { wr(this.hm.elements, 0, 0, 0); if (this.hair[L.hair]) this.hair[L.hair].setMatrixAt(i, this.hm); if (L.band) this.band.setMatrixAt(i, this.hm); }
      const bm = this.bm || (this.bm = new Float64Array(16)); wr(bm, v[0], v[1], v[2]); M.set(bm, b0 * 16);
    }
    A.sk.boneTexture.needsUpdate = true; this.hm.makeTranslation(p.x, .042, p.z); this.sh.setMatrixAt(i, this.hm);
  }
  flush() { for (const h in this.hair) if (this.hair[h].visible) this.hair[h].instanceMatrix.needsUpdate = true; if (this.band.visible) this.band.instanceMatrix.needsUpdate = true; this.sh.instanceMatrix.needsUpdate = true; }
  dispose() { for (const f of this.f) { if (f.m.material.map) f.m.material.map.dispose(); f.m.material.dispose(); f.sk.dispose(); } for (const h in this.hair) { this.hair[h].material.dispose(); this.hair[h].dispose(); } this.band.dispose(); this.sh.material.map.dispose(); this.sh.material.dispose(); this.sh.dispose(); this.scene.remove(this.g); }
}

// ---------------------------------------------------------------- stadium
function pitchTexture() {
  const W = 2048, H = 1366, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"), sx = W / 126, sz = H / 84, X = x => (x + 63) * sx, Z = z => (z + 42) * sz;
  g.fillStyle = "#2a6b2c"; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 20; i++) { const x = X(-HL + i * 5.25), q = g.createLinearGradient(x, 0, x + 5.25 * sx, 0), d = i % 2, a = d ? "#3f8a35" : "#2b6f2a", b = d ? "#46933a" : "#2f762d"; q.addColorStop(0, a); q.addColorStop(.5, b); q.addColorStop(1, a); g.fillStyle = q; g.fillRect(x, 0, 5.25 * sx + 1, H); }
  for (let i = 0; i < 9; i++) if (i % 2) { g.fillStyle = "rgba(0,0,0,.035)"; g.fillRect(0, H * i / 9, W, H / 9); }
  for (let i = 0; i < 170; i++) { const x = rnd() * W, y = rnd() * H, r = 30 + rnd() * 110, q = g.createRadialGradient(x, y, 0, x, y, r), k = rnd() < .6; q.addColorStop(0, k ? "rgba(20,50,10,.09)" : "rgba(170,190,80,.06)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
  for (const s of [-1, 1]) for (let i = 0; i < 260; i++) { g.fillStyle = "rgba(120,96,46,.07)"; g.beginPath(); g.ellipse(X(s * (HL - Math.abs(gauss(0, 3.2)))), Z(gauss(0, 3)), 3 + rnd() * 9, 2 + rnd() * 5, 0, 0, 7); g.fill(); }
  g.strokeStyle = "rgba(250,250,232,.95)"; g.fillStyle = "rgba(250,250,232,.95)"; g.lineWidth = 2.5; const R = (x, z, w, h) => g.strokeRect(X(x), Z(z), w * sx, h * sz), el = (x, z, r, a, b) => { g.beginPath(); g.ellipse(X(x), Z(z), r * sx, r * sz, 0, a || 0, b == null ? 7 : b); g.stroke(); }, dot = (x, z) => { g.beginPath(); g.ellipse(X(x), Z(z), 4, 4, 0, 0, 7); g.fill(); };
  R(-HL, -HW, 105, 68); g.beginPath(); g.moveTo(X(0), Z(-HW)); g.lineTo(X(0), Z(HW)); g.stroke(); el(0, 0, 9.15); dot(0, 0);
  for (const s of [-1, 1]) { R(s < 0 ? -HL : HL - 16.5, -20.15, 16.5, 40.3); R(s < 0 ? -HL : HL - 5.5, -9.16, 5.5, 18.32); dot(s * (HL - 11), 0); el(s * (HL - 11), 0, 9.15, s < 0 ? -.925 : Math.PI - .925, s < 0 ? .925 : Math.PI + .925); for (const t of [-1, 1]) el(s * HL, t * HW, 1, s < 0 ? (t < 0 ? 0 : -Math.PI / 2) : (t < 0 ? Math.PI / 2 : Math.PI), s < 0 ? (t < 0 ? Math.PI / 2 : 0) : (t < 0 ? Math.PI : Math.PI * 1.5)); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
/* Turf: thousands of single blades drawn root to tip on a seamless tile (red: light on the blade, green: its height), and soft seamless noise for tufts and wear. */
function bladeTile() {
  const N = 512, mk = () => { const c = document.createElement("canvas"); c.width = c.height = N; const g = c.getContext("2d"); g.lineCap = "round"; return [c, g]; }, [c, g] = mk(), [, h] = mk(); let sd = 11; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  g.fillStyle = "#3c3c3c"; g.fillRect(0, 0, N, N); h.fillStyle = "#000"; h.fillRect(0, 0, N, N);
  for (let i = 0; i < 7600; i++) {
    const x = r() * N, y = r() * N, L = 9 + r() * 15, a = -Math.PI / 2 + (r() - .5) * 1.7, b = a + (r() - .5) * 1.1, lit = (i / 7600) * .55 + r() * .45, w = 1.3 + r() * 1.5, x1 = x + Math.cos(a) * L * .5, y1 = y + Math.sin(a) * L * .5, x2 = x1 + Math.cos(b) * L * .5, y2 = y1 + Math.sin(b) * L * .5, v = k => Math.round(clamp(58 + lit * 150 * k + 34 * k, 0, 255));
    for (const ox of [0, x > N - 26 ? -N : x < 26 ? N : 0]) for (const oy of [0, y > N - 26 ? -N : y < 26 ? N : 0]) for (const [q, f] of [[g, v], [h, k => Math.round(255 * k * (.5 + lit * .5))]]) {
      const l = (u0, v0, u1, v1, wd, k) => { const z = f(k); q.strokeStyle = `rgb(${z},${z},${z})`; q.lineWidth = wd; q.beginPath(); q.moveTo(u0 + ox, v0 + oy); q.lineTo(u1 + ox, v1 + oy); q.stroke(); }; l(x, y, x1, y1, w, .45); l(x1, y1, x2, y2, w * .62, 1);
      if (!ox && !oy) continue;
    }
  }
  const A = g.getImageData(0, 0, N, N), B = h.getImageData(0, 0, N, N); for (let i = 0; i < A.data.length; i += 4) A.data[i + 1] = B.data[i]; g.putImageData(A, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
function tuftTile() {
  const N = 256, c = document.createElement("canvas"); c.width = c.height = N; const g = c.getContext("2d"), im = g.createImageData(N, N), F = [new Float32Array(N * N), new Float32Array(N * N)]; let sd = 5; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  F.forEach((f, q) => { let am = 1; for (const n of q ? [4, 8, 16] : [16, 32, 64, 128]) { const G = Float32Array.from({ length: n * n }, () => r() - .5), s = n / N; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x * s, v = y * s, a = u | 0, b = v | 0, p = smooth(u - a), w = smooth(v - b), a1 = (a + 1) % n, b1 = (b + 1) % n; f[y * N + x] += am * lerp(lerp(G[b * n + a], G[b * n + a1], p), lerp(G[b1 * n + a], G[b1 * n + a1], p), w); } am *= q ? .6 : .85; } });
  for (let i = 0; i < N * N; i++) { im.data[i * 4] = clamp(128 + F[0][i] * 150, 0, 255); im.data[i * 4 + 1] = clamp(128 + F[1][i] * 190, 0, 255); im.data[i * 4 + 3] = 255; } g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
/* The pitch shader. layer > 0 draws only the parts of blades that reach that height, a few centimetres above the ground. */
const GRASS = `
  vec2 gp=vMapUv*vec2(126.,84.), gq=mat2(.8,.6,-.6,.8)*gp; vec4 ga=texture2D(blades,gp/1.9), gb=texture2D(blades,gq/3.1+.37); vec2 gc=texture2D(tufts,gp/6.3).rg; float gd=texture2D(tufts,gq/21.).r, ge=texture2D(tufts,gq/47.+.2).g;
  #ifdef LAYER
  if(max(ga.g,gb.g*.9)*(.62+.6*gc.r)<LAYER) discard;
  #endif
  float wh=smoothstep(.5,.8,diffuseColor.r), gl=mix(ga.r,gb.r,.42), sh=(.2+1.5*gl)*(.5+gc.r)*(.76+.48*gd);
  #ifdef LAYER
  sh*=1.+LAYER*.35;
  #else
  sh*=SHADE;
  #endif
  diffuseColor.rgb*=mix(sh,.8+.25*sh,wh); diffuseColor.rgb*=mix(mix(vec3(1.2,1.04,.72),vec3(.86,1.,.94),smoothstep(.3,.7,ge*.6+gc.g*.4)),vec3(1.),wh);`;
function turf(map, T, layer) {
  const m = new THREE.MeshStandardMaterial({ map, roughness: .95 }); m.defines = Object.assign(m.defines || {}, layer ? { LAYER: layer.toFixed(3) } : { SHADE: "1.0" }); m.customProgramCacheKey = () => "turf" + (layer || 0);
  m.onBeforeCompile = q => { q.uniforms.blades = { value: T[0] }; q.uniforms.tufts = { value: T[1] }; q.fragmentShader = q.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D blades,tufts;").replace("#include <map_fragment>", "#include <map_fragment>\n" + GRASS); }; return m;
}
/* Supporters painted row on row, then tiled along each stand. */
function crowdTexture(kits, away, night) {
  const W = 1024, H = 512, rows = 13, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"), pal = away ? [kits[1].a, kits[1].a, kits[1].b, "#d9d5cb", "#2b3038"] : [kits[0].a, kits[0].a, kits[0].a, kits[0].b, "#e6e2d8", "#3b434d", "#7a4636", "#20262e", "#b9c2ca"]; g.fillStyle = "#1a2027"; g.fillRect(0, 0, W, H); const rh = H / rows;
  for (let r = 0; r < rows; r++) { const y = (r + 1) * rh; g.fillStyle = r % 2 ? "#242c35" : "#1f262e"; g.fillRect(0, y - rh, W, rh); for (let x = -8; x < W + 10; x += 17.5) { if (Math.abs(x - W * .26) < 17 || Math.abs(x - W * .76) < 17) continue; if (rnd() < .06) { g.fillStyle = kits[0].a; g.globalAlpha = .55; g.fillRect(x - 6, y - rh * .52, 13, rh * .5); g.globalAlpha = 1; continue; } const j = x + ru(-2, 2), h = ru(-2, 3), k = rc(pal), s = SKINS[ri(0, 7)]; g.fillStyle = k; g.beginPath(); g.ellipse(j, y - rh * .2 + h, 8.6, rh * .36, 0, 0, 7); g.fill(); if (rnd() < .14) { g.strokeStyle = s; g.lineWidth = 3; g.beginPath(); g.moveTo(j - 7, y - rh * .35 + h); g.lineTo(j - 9, y - rh * 1.02 + h); g.moveTo(j + 7, y - rh * .35 + h); g.lineTo(j + 9, y - rh * 1.02 + h); g.stroke(); } g.fillStyle = s; g.beginPath(); g.ellipse(j, y - rh * .67 + h, 4.6, 5.8, 0, 0, 7); g.fill(); g.fillStyle = rc(HAIRC.slice(0, 9)); g.beginPath(); g.ellipse(j, y - rh * .74 + h, 4.9, 4.2, 0, Math.PI, 0); g.fill(); } g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(0, y - 4, W, 4); }
  for (const x of [W * .26, W * .76]) { g.fillStyle = "#98a0a6"; g.fillRect(x - 12, 0, 24, H); g.fillStyle = "#5d666d"; for (let y = 0; y < H; y += 10) g.fillRect(x - 12, y, 24, 4); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
const SKIES = { day: ["#4f97d1", "#cfe4f0", 1.55, 2.5, "#fff3dc", "#ffffff"], dusk: ["#33437c", "#f0a17a", 1.35, 2.3, "#ffd6a8", "#ffe2cc"], night: ["#060a18", "#1b2850", 1.25, 2.35, "#f3f7ff", "#dfe8ff"] };
function buildStadium(scene, time, kits, name, rain) {
  const [top, low, hemi, sun, sc, sky0] = SKIES[time], g = new THREE.Group(); scene.add(g); const std = o => new THREE.MeshStandardMaterial(Object.assign({ roughness: .9 }, o)), put = (geo, mat, x, y, z, ry) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (ry) m.rotation.y = ry; g.add(m); return m; };
  const sky = document.createElement("canvas"); sky.width = 4; sky.height = 256; const s = sky.getContext("2d"), gr = s.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(.75, low); s.fillStyle = gr; s.fillRect(0, 0, 4, 256); const st = new THREE.CanvasTexture(sky); st.colorSpace = THREE.SRGBColorSpace; scene.background = st; scene.fog = new THREE.Fog(low, 130, 300);
  g.add(new THREE.HemisphereLight(sky0, 0x3f6a3a, hemi)); const d = new THREE.DirectionalLight(sc, sun); d.position.set(-16, 40, 24); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -36, right: 36, top: 30, bottom: -30, near: 5, far: 95 }); d.shadow.bias = -.0006; d.shadow.normalBias = .02; d.shadow.intensity = 1; g.add(d); g.add(d.target);
  const ptx = pitchTexture(), TT = [bladeTile(), tuftTile()], pm = turf(ptx, TT, 0), nap = [];
  const pitch = put(new THREE.PlaneGeometry(126, 84).rotateX(-Math.PI / 2), pm, 0, 0, 0); pitch.receiveShadow = true;
  for (const [y, l] of [[.012, .42], [.024, .62], [.036, .8]]) { const m = put(new THREE.PlaneGeometry(126, 84).rotateX(-Math.PI / 2), turf(ptx, TT, l), 0, y, 0); m.receiveShadow = true; m.visible = false; nap.push(m); } // standing blades, best graphics only
  const ap = put(new THREE.PlaneGeometry(300, 240).rotateX(-Math.PI / 2), std({ color: "#28323a" }), 0, -.05, 0); void ap;
  // goals
  const white = std({ color: "#ffffff", roughness: .4 }), nc = document.createElement("canvas"); nc.width = nc.height = 64; const n = nc.getContext("2d"); n.strokeStyle = "rgba(255,255,255,.9)"; n.lineWidth = 3; n.beginPath(); n.moveTo(32, 0); n.lineTo(64, 32); n.lineTo(32, 64); n.lineTo(0, 32); n.closePath(); n.stroke();
  const net = (w, h, u, v) => { const t = new THREE.CanvasTexture(nc); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(u, v); t.anisotropy = 4; return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: 2, depthWrite: false, opacity: .62 })); };
  for (const e of [-1, 1]) { const G = new THREE.Group(); G.position.x = e * HL; const pole = (geo, x, y, z) => { const p = new THREE.Mesh(geo, white); p.position.set(x, y, z); p.castShadow = true; G.add(p); }; for (const z of [-GW - .06, GW + .06]) { pole(new THREE.CylinderGeometry(.06, .06, GH, 12), 0, GH / 2, z); const q = net(1.9, GH, 11, 14); q.position.set(e * .95, GH / 2, z); G.add(q); pole(new THREE.CylinderGeometry(.03, .03, GH, 6), e * 1.9, GH / 2, z); } pole(new THREE.CylinderGeometry(.06, .06, GW * 2 + .24, 12).rotateX(Math.PI / 2), 0, GH + .06, 0); const bk = net(GW * 2, GH, 42, 14); bk.rotation.y = Math.PI / 2; bk.position.set(e * 1.9, GH / 2, 0); G.add(bk); const tp = net(GW * 2, 1.9, 42, 11); tp.rotation.set(-Math.PI / 2, 0, Math.PI / 2); tp.position.set(e * .95, GH, 0); G.add(tp); g.add(G); }
  for (const x of [-1, 1]) for (const z of [-1, 1]) { put(new THREE.CylinderGeometry(.025, .025, 1.5, 6), std({ color: "#ffe14d" }), x * HL, .75, z * HW); put(new THREE.PlaneGeometry(.45, .3), std({ color: kits[0].a, side: 2 }), x * HL + .22, 1.35, z * HW); }
  // boards, wall, dugouts, tunnel
  const ad = document.createElement("canvas"); ad.width = 2048; ad.height = 64; const A = ad.getContext("2d"), cols = ["#0b0f14", "#0b0f14", "#ff5a1f", "#0b0f14", "#f4f1e6", "#0b0f14"]; [name.toUpperCase(), "GAFFER 27", "PLAY THE GAME", name.toUpperCase(), "FIVE LEAGUES", "ONE GAFFER"].forEach((w, i) => { A.fillStyle = cols[i]; A.fillRect(i * 342, 0, 342, 64); A.fillStyle = kits[0].a; if (cols[i] === "#0b0f14") { A.beginPath(); A.moveTo(i * 342 + 6, 64); A.lineTo(i * 342 + 26, 0); A.lineTo(i * 342 + 40, 0); A.lineTo(i * 342 + 20, 64); A.fill(); } A.fillStyle = inkOn(cols[i]); A.font = '700 40px "Barlow Condensed",sans-serif'; A.textAlign = "center"; A.fillText(w, i * 342 + 178, 47, 280); });
  const at = new THREE.CanvasTexture(ad); at.colorSpace = THREE.SRGBColorSpace; at.wrapS = THREE.RepeatWrapping; at.anisotropy = 4; const am = new THREE.MeshBasicMaterial({ map: at }), wall = std({ color: "#2f3a44" }), trim = std({ color: kits[0].a });
  put(new THREE.PlaneGeometry(112, .95), am, 0, .5, -HW - 4.4); put(new THREE.PlaneGeometry(72, .95), am, -HL - 5.2, .5, 0, Math.PI / 2); put(new THREE.PlaneGeometry(72, .95), am, HL + 5.2, .5, 0, -Math.PI / 2);
  put(new THREE.BoxGeometry(124, 2.1, .5), wall, 0, 1.05, -HW - 8.4); put(new THREE.BoxGeometry(124, .16, .56), trim, 0, 2.15, -HW - 8.4); for (const x of [-1, 1]) { put(new THREE.BoxGeometry(.5, 2.1, 80), wall, x * (HL + 9), 1.05, 0); put(new THREE.BoxGeometry(.56, .16, 80), trim, x * (HL + 9), 2.15, 0); }
  put(new THREE.BoxGeometry(5.4, 3.5, 2.4), std({ color: "#1b2229" }), 0, 1.75, -HW - 8.7); put(new THREE.PlaneGeometry(3.3, 2.6), new THREE.MeshBasicMaterial({ color: "#050709" }), 0, 1.3, -HW - 7.48);
  const glass = new THREE.MeshStandardMaterial({ color: "#9fb6c6", transparent: true, opacity: .4, roughness: .2 }), seat = [kits[0].a, "#20262e"]; for (const x of [-11, 11]) { put(new THREE.BoxGeometry(8.4, .12, 1.7), glass, x, 2.0, -HW - 6.6); put(new THREE.BoxGeometry(8.4, 1.9, .08), std({ color: "#1d242b" }), x, 1.0, -HW - 7.4); for (let i = 0; i < 9; i++) { const col = std({ color: x < 0 ? seat[0] : kits[1].a }), px = x - 3.7 + i * .92; put(new THREE.CapsuleGeometry(.2, .42, 3, 8), col, px, .72, -HW - 6.9); put(new THREE.SphereGeometry(.125, 9, 7), std({ color: SKINS[(i * 3 + (x > 0 ? 2 : 0)) % 8] }), px, 1.22, -HW - 6.85); put(new THREE.BoxGeometry(.36, .2, .6), std({ color: "#20262e" }), px, .42, -HW - 6.55); } }
  for (let i = 0; i < 7; i++) put(new THREE.PlaneGeometry(8 + (i % 3) * 2, 1.05), std({ color: i % 2 ? kits[0].a : hexDist(kits[0].b, "#2f3a44") < 60 ? "#e8e4da" : kits[0].b }), -50 + i * 16.5 + (i > 2 ? 4 : 0), 1.3, -HW - 8.1);
  // stands: painted tiers on a slope
  const crowd = [], tier = (w, x, y0, z, ry, off, h, tex, rep) => { const t = tex.clone(); t.repeat.set(rep, 1); t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, color: time === "night" ? "#a9b2c6" : time === "dusk" ? "#dcc9c0" : "#ffffff" })); const G = new THREE.Group(); G.position.set(x, y0, z); G.rotation.y = ry; m.position.set(0, h * .5 * Math.sin(.62), -off - h * .5 * Math.cos(.62)); m.rotation.x = -(Math.PI / 2 - .62); G.add(m); g.add(G); crowd.push(m); m.userData.y = m.position.y; return m; };
  const ct = crowdTexture(kits, false, time === "night"), ca = crowdTexture(kits, true, time === "night"); tier(128, 0, 2.1, -HW - 8.6, 0, 0, 12, ct, 7.5); tier(128, 0, 10.6, -HW - 8.6, 0, 11.4, 13, ct, 7.5); for (const e of [-1, 1]) { tier(84, e * (HL + 9.2), 2.1, 0, -e * Math.PI / 2, 0, 12, e > 0 ? ca : ct, 5); tier(84, e * (HL + 9.2), 10.6, 0, -e * Math.PI / 2, 11.4, 13, ct, 5); }
  put(new THREE.BoxGeometry(130, 1.5, .4), wall, 0, 9.9, -HW - 19.4); put(new THREE.BoxGeometry(130, .18, .5), trim, 0, 10.7, -HW - 19.3); for (const e of [-1, 1]) { put(new THREE.BoxGeometry(.4, 1.5, 86), wall, e * (HL + 20), 9.9, 0); put(new THREE.BoxGeometry(.5, .18, 86), trim, e * (HL + 19.9), 10.7, 0); }
  const rf = std({ color: time === "day" ? "#dfe5e9" : "#333d4e" }); put(new THREE.BoxGeometry(136, .6, 16), rf, 0, 21.5, -HW - 26); for (const e of [-1, 1]) put(new THREE.BoxGeometry(16, .6, 92), rf, e * (HL + 27), 21.5, 0);
  if (time !== "day") for (const x of [-44, -16, 16, 44]) put(new THREE.BoxGeometry(12, .9, .4), new THREE.MeshBasicMaterial({ color: "#ffffff" }), x, 21.1, -HW - 18.2);
  let drops = null; if (rain) { const N = 420, a = new Float32Array(N * 6); for (let i = 0; i < N; i++) { const x = ru(-40, 40), y = ru(0, 26), z = ru(-30, 40); a.set([x, y, z, x + .12, y - .8, z], i * 6); } const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.BufferAttribute(a, 3)); drops = new THREE.LineSegments(q, new THREE.LineBasicMaterial({ color: "#dfeaf5", transparent: true, opacity: .3 })); drops.frustumCulled = false; g.add(drops); }
  return { g, crowd, drops, nap, sun: d, focus(x, z) { const k = 72 / 2048; x = Math.round(x / k) * k; z = Math.round(z / k) * k; d.position.set(x - 16, 40, z + 24); d.target.position.set(x, 0, z); } };
}
function ballMesh() {
  const c = document.createElement("canvas"); c.width = 256; c.height = 128; const g = c.getContext("2d"); g.fillStyle = "#fbfbf6"; g.fillRect(0, 0, 256, 128); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x = i * 43 + (j % 2) * 21 + 8, y = j * 34 + 12; g.fillStyle = (i + j) % 3 ? "#1b2230" : "#ff5a1f"; g.beginPath(); for (let k = 0; k < 5; k++) g.lineTo(x + Math.cos(k * 1.2566) * 9, y + Math.sin(k * 1.2566) * 9); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.SphereGeometry(.135, 20, 14), new THREE.MeshStandardMaterial({ map: t, roughness: .45 })); m.castShadow = true; return m;
}

/* What a hard challenge leaves behind: clods of turf in the air and skid marks in the grass. */
class Turf {
  constructor(scene) {
    this.n = 90; this.i = 0; this.p = []; this.sk = 0; this.o = new THREE.Object3D(); const im = (g, m, n) => { const x = new THREE.InstancedMesh(g, m, n); x.frustumCulled = false; this.o.scale.setScalar(0); this.o.updateMatrix(); for (let i = 0; i < n; i++) x.setMatrixAt(i, this.o.matrix); scene.add(x); return x; };
    this.m = im(new THREE.TetrahedronGeometry(.045), new THREE.MeshLambertMaterial({ color: "#ffffff" }), this.n); const c = new THREE.Color(); for (let i = 0; i < this.n; i++) this.m.setColorAt(i, c.set(["#4d8f36", "#6b4d2a", "#3a7329", "#5b4123", "#79a84a"][i % 5]));
    this.s = im(new THREE.PlaneGeometry(.17, .75).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#3a2c14", transparent: true, opacity: .34, depthWrite: false }), 60); this.s.renderOrder = 1;
  }
  kick([x, z, vx, vz, n]) {
    for (let k = 0; k < n; k++) { const j = this.i++ % this.n; this.p[j] = { x: x + ru(-.2, .2), y: .05, z: z + ru(-.2, .2), vx: vx * ru(.15, .55) + ru(-1.2, 1.2), vy: ru(1.2, 3.4), vz: vz * ru(.15, .55) + ru(-1.2, 1.2), r: rnd() * 6, l: 1.1, k: ru(.5, 1.25) }; }
    if (Math.hypot(vx, vz) > 2) { const o = this.o; o.position.set(x, .044, z); o.rotation.set(0, Math.atan2(vx, vz), 0); o.scale.set(ru(.6, 1.2), 1, ru(.6, 1.1)); o.updateMatrix(); this.s.setMatrixAt(this.sk++ % 60, o.matrix); this.s.instanceMatrix.needsUpdate = true; }
  }
  tick(dt) {
    let any = false; const o = this.o; for (let j = 0; j < this.n; j++) { const q = this.p[j]; if (!q) continue; any = true; q.l -= dt; q.vy -= 9.8 * dt; q.x += q.vx * dt; q.z += q.vz * dt; q.y += q.vy * dt; if (q.y < .03) { q.y = .03; q.vy = 0; q.vx *= .7; q.vz *= .7; } else q.r += dt * 9; o.position.set(q.x, q.y, q.z); o.rotation.set(q.r, q.r * .7, 0); o.scale.setScalar(q.l > 0 ? q.k * Math.min(1, q.l * 4) : 0); o.updateMatrix(); this.m.setMatrixAt(j, o.matrix); if (q.l <= 0) this.p[j] = null; }
    if (any) this.m.instanceMatrix.needsUpdate = true;
  }
}

/* Small turntable used by the player creator and the title screen. */
class Preview {
  constructor(canvas, n) {
    this.c = canvas; this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap; this.s = new THREE.Scene(); this.s.add(new THREE.HemisphereLight(0xffffff, 0x51685a, 1.7)); const d = new THREE.DirectionalLight(0xfff4e2, 2.5); d.position.set(1.8, 4, 3.4); d.castShadow = true; d.shadow.mapSize.set(1024, 1024); Object.assign(d.shadow.camera, { left: -2, right: 2, top: 2.4, bottom: -1, near: .5, far: 10 }); d.shadow.normalBias = .012; d.shadow.bias = -.0006; this.s.add(d); const rim = new THREE.DirectionalLight(0xcfe4ff, 1.5); rim.position.set(-2.5, 2.5, -3); this.s.add(rim);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(8, 8).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: .28 })); fl.receiveShadow = true; this.s.add(fl);
    this.cam = new THREE.PerspectiveCamera(26, 1, .1, 50); this.rig = new Rig(this.s, n || 1, 1024, true); this.rig.f.forEach(f => f.m.receiveShadow = true); this.a = .35; this.zoom = 0; this.time = 0; this.state = "run"; this.alive = true; this.auto = true; this.pos = [];
    this.size(); let last = 0; const loop = t => { if (!this.alive) return; if (!canvas.isConnected) { this.dispose(); return; } const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; this.tick(dt); this.raf = requestAnimationFrame(loop); }; this.raf = requestAnimationFrame(loop);
    let px = null; canvas.addEventListener("pointerdown", e => { px = e.clientX; this.auto = false; }); addEventListener("pointerup", this.up = () => { px = null; }); canvas.addEventListener("pointermove", e => { if (px != null) { this.a += (e.clientX - px) * .012; px = e.clientX; } });
  }
  size() { const w = this.c.clientWidth || 300, h = this.c.clientHeight || 300; if (this.w === w && this.h === h) return; this.w = w; this.h = h; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  tick(dt) { this.size(); this.time += dt; if (this.zoom && this.auto) this.a = lerp(this.a, .35, .08); else if (this.auto) this.a += dt * .5; const o = this.rig.info[0], S = o ? o.s : 1, q = this.zoom ? [1.70 * S, 1.45] : [.93, 5.0], n = this.rig.n; this.z1 = this.z1 == null ? q[1] : lerp(this.z1, q[1], .12); this.y1 = this.y1 == null ? q[0] : lerp(this.y1, q[0], .12); if (n === 1) { this.cam.position.set(0, this.y1 + .06, this.z1); this.cam.lookAt(0, this.y1, 0); } for (let i = 0; i < n; i++) { const p = this.pos[i] || {}; this.rig.pose(i, Object.assign({ x: 0, z: 0, y: 0, f: this.a, speed: 0, state: this.state, t: .3, kt: 9 }, p), this.time); } this.rig.flush(); this.r.render(this.s, this.cam); }
  dispose() { if (!this.alive) return; this.alive = false; cancelAnimationFrame(this.raf); removeEventListener("pointerup", this.up); this.rig.dispose(); this.r.dispose(); try { this.r.forceContextLoss(); } catch (e) { } for (const k in HM.geo) HM.geo[k].dispose(); for (const k in HM.hair) HM.hair[k].dispose(); }
}
