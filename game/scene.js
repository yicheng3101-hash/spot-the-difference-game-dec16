// Monsoon Conservatory — procedural twin-panel scenes.
// Every scene is drawn twice from the same code: once true, once altered.
// The altered pass flips exactly the listed differences, nothing else.
"use strict";
const W = 560, H = 420;
function grad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [o, c] of stops) g.addColorStop(o, c);
  return g;
}
function R(ctx, x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }
function C(ctx, x, y, r, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
function E(ctx, x, y, rx, ry, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 6.2832); ctx.fill(); }
function ring(ctx, x, y, r, c, lw) { ctx.strokeStyle = c; ctx.lineWidth = lw || 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }
function P(ctx, pts, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fill(); }
function L(ctx, x0, y0, x1, y1, c, lw) { ctx.strokeStyle = c; ctx.lineWidth = lw || 3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
function curve(ctx, x0, y0, cx, cy, x1, y1, c, lw) { ctx.strokeStyle = c; ctx.lineWidth = lw || 3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke(); }
function rr(ctx, x, y, w, h, r, c) {
  ctx.fillStyle = c; ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath(); ctx.fill();
}
function T(ctx, s, x, y, size, c, align, weight) {
  ctx.fillStyle = c; ctx.font = (weight || "bold") + " " + size + "px Georgia, serif";
  ctx.textAlign = align || "center"; ctx.fillText(s, x, y);
}
function leaf(ctx, x, y, len, ang, c) {
  const dx = Math.cos(ang), dy = Math.sin(ang), px = -dy, py = dx, wdt = len * 0.24;
  P(ctx, [[x, y],
    [x + dx * len * 0.45 + px * wdt, y + dy * len * 0.45 + py * wdt],
    [x + dx * len, y + dy * len],
    [x + dx * len * 0.45 - px * wdt, y + dy * len * 0.45 - py * wdt]], c);
  L(ctx, x, y, x + dx * len * 0.92, y + dy * len * 0.92, "rgba(10,40,25,0.35)", 2);
}
function plant(ctx, x, y, s, pot, leafC, flowers) {
  P(ctx, [[x - 26 * s, y], [x + 26 * s, y], [x + 18 * s, y + 38 * s], [x - 18 * s, y + 38 * s]], pot);
  R(ctx, x - 29 * s, y - 8 * s, 58 * s, 11 * s, pot);
  const angs = [-2.5, -2.05, -1.57, -1.1, -0.65];
  angs.forEach((a, i) => leaf(ctx, x, y - 6 * s, (58 + (i % 3) * 16) * s, a, leafC));
  if (flowers) for (let i = 0; i < flowers; i++) {
    const a = angs[i % angs.length];
    C(ctx, x + Math.cos(a) * 62 * s, y - 6 * s + Math.sin(a) * 62 * s, 7 * s, "#ff8fab");
    C(ctx, x + Math.cos(a) * 62 * s, y - 6 * s + Math.sin(a) * 62 * s, 3 * s, "#ffe29a");
  }
}
function lamp(ctx, x, y, shade, glow) {
  L(ctx, x, 0, x, y, "rgba(30,30,40,0.7)", 3);
  if (glow) { ctx.globalAlpha = 0.22; C(ctx, x, y + 26, 46, "#ffd98a"); ctx.globalAlpha = 1; }
  P(ctx, [[x - 30, y + 30], [x + 30, y + 30], [x + 15, y], [x - 15, y]], shade);
  C(ctx, x, y + 34, 8, "#fff3c4");
}
function cat(ctx, x, y, s, body, stripe, collar) {
  curve(ctx, x + 26 * s, y + 34 * s, x + 62 * s, y + 30 * s, x + 56 * s, y - 6 * s, body, 11 * s);
  E(ctx, x, y + 22 * s, 30 * s, 26 * s, body);
  C(ctx, x - 4 * s, y - 12 * s, 21 * s, body);
  P(ctx, [[x - 22 * s, y - 24 * s], [x - 18 * s, y - 42 * s], [x - 6 * s, y - 28 * s]], body);
  P(ctx, [[x + 4 * s, y - 30 * s], [x + 14 * s, y - 44 * s], [x + 18 * s, y - 22 * s]], body);
  if (stripe) { L(ctx, x - 16 * s, y + 8 * s, x + 14 * s, y + 8 * s, stripe, 5 * s); L(ctx, x - 18 * s, y + 22 * s, x + 16 * s, y + 22 * s, stripe, 5 * s); }
  C(ctx, x - 12 * s, y - 14 * s, 3 * s, "#20302a"); C(ctx, x + 4 * s, y - 14 * s, 3 * s, "#20302a");
  P(ctx, [[x - 6 * s, y - 6 * s], [x - 1 * s, y - 6 * s], [x - 3.5 * s, y - 2 * s]], "#e77");
  if (collar) { curve(ctx, x - 20 * s, y + 2 * s, x - 4 * s, y + 12 * s, x + 14 * s, y + 1 * s, collar, 6 * s); C(ctx, x - 3 * s, y + 10 * s, 4.5 * s, "#ffd166"); }
  E(ctx, x - 14 * s, y + 46 * s, 13 * s, 6 * s, body); E(ctx, x + 14 * s, y + 46 * s, 13 * s, 6 * s, body);
}
function bird(ctx, x, y, s, body, wing) {
  E(ctx, x, y, 20 * s, 14 * s, body); C(ctx, x + 16 * s, y - 10 * s, 10 * s, body);
  P(ctx, [[x + 24 * s, y - 12 * s], [x + 38 * s, y - 8 * s], [x + 24 * s, y - 4 * s]], "#f4a259");
  E(ctx, x - 2 * s, y - 2 * s, 13 * s, 8 * s, wing);
  P(ctx, [[x - 18 * s, y], [x - 38 * s, y - 10 * s], [x - 34 * s, y + 8 * s]], wing);
  C(ctx, x + 19 * s, y - 12 * s, 2.6 * s, "#18222a");
  L(ctx, x - 2 * s, y + 13 * s, x - 2 * s, y + 22 * s, "#7a4a21", 2.5);
  L(ctx, x + 7 * s, y + 13 * s, x + 7 * s, y + 22 * s, "#7a4a21", 2.5);
}
function butterfly(ctx, x, y, s, c) {
  E(ctx, x - 11 * s, y - 6 * s, 12 * s, 8 * s, c); E(ctx, x + 11 * s, y - 6 * s, 12 * s, 8 * s, c);
  E(ctx, x - 9 * s, y + 7 * s, 9 * s, 6 * s, c); E(ctx, x + 9 * s, y + 7 * s, 9 * s, 6 * s, c);
  E(ctx, x, y, 3.5 * s, 11 * s, "#2b2b3a");
  curve(ctx, x, y - 10 * s, x - 8 * s, y - 20 * s, x - 13 * s, y - 21 * s, "#2b2b3a", 2);
  curve(ctx, x, y - 10 * s, x + 8 * s, y - 20 * s, x + 13 * s, y - 21 * s, "#2b2b3a", 2);
}
function bookRow(ctx, x, y, n, seed, swapAt, swapColor) {
  const cols = ["#b84a39", "#2e6f6a", "#e0a458", "#4a5d8f", "#7d4a7e", "#5d8a4a", "#c96f4a", "#38618c"];
  let bx = x;
  for (let i = 0; i < n; i++) {
    const wdt = 15 + ((i * 7 + seed) % 9), hgt = 44 + ((i * 11 + seed) % 16);
    const c = i === swapAt ? swapColor : cols[(i + seed) % cols.length];
    R(ctx, bx, y - hgt, wdt, hgt, c);
    R(ctx, bx + 2, y - hgt + 6, wdt - 4, 3, "rgba(255,240,200,0.75)");
    R(ctx, bx + 2, y - 10, wdt - 4, 3, "rgba(255,240,200,0.55)");
    bx += wdt + 3;
  }
  return bx;
}
function stars(ctx, n, seed, maxY) {
  for (let i = 0; i < n; i++) {
    const x = (i * 97 + seed * 41) % W, y = (i * 53 + seed * 29) % (maxY || 300);
    const r = 1 + (i % 3) * 0.8;
    ctx.globalAlpha = 0.45 + (i % 5) * 0.12; C(ctx, x, y, r, "#fff7d6"); ctx.globalAlpha = 1;
  }
}

/* ---------------- Scene 1: Conservatory Dawn ---------------- */
function drawConservatory(ctx, alt) {
  R(ctx, 0, 0, W, H, grad(ctx, 0, 0, 0, H, [[0, "#bfe3dd"], [0.55, "#e9f2d8"], [1, "#f7e3b8"]]));
  // arched glasshouse panes
  for (let i = 0; i < 5; i++) {
    const x = 28 + i * 104;
    ctx.strokeStyle = "rgba(38,92,86,0.55)"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x, 330); ctx.lineTo(x, 120);
    ctx.quadraticCurveTo(x, 34, x + 52, 34); ctx.quadraticCurveTo(x + 104, 34, x + 104, 120);
    ctx.lineTo(x + 104, 330); ctx.stroke();
  }
  L(ctx, 20, 196, 540, 196, "rgba(38,92,86,0.35)", 4);
  // sun + hills outside
  ctx.globalAlpha = 0.35; C(ctx, 196, 80, 52, "#ffd166"); ctx.globalAlpha = 1;
  C(ctx, 196, 80, alt ? 24 : 34, "#ffb703");
  E(ctx, 120, 338, 220, 62, "#8fbf7f"); E(ctx, 470, 344, 230, 70, "#79ad72");
  // rain streaks on glass
  ctx.strokeStyle = "rgba(90,140,160,0.4)"; ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) { const x = (i * 83) % 540 + 10, y = (i * 47) % 240 + 30; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 17); ctx.stroke(); }
  // floor + rug
  R(ctx, 0, 330, W, 90, "#9c6644");
  for (let i = 0; i < 8; i++) L(ctx, i * 80, 330, i * 80 - 30, 420, "rgba(70,40,20,0.35)", 3);
  E(ctx, 280, 386, 190, 30, "#a63d40"); E(ctx, 280, 386, 158, 22, "#c65d4e"); E(ctx, 280, 386, 112, 15, "#e8b04b");
  // hanging lamps (middle shade is a difference)
  lamp(ctx, 112, 58, "#2e6f6a", true);
  lamp(ctx, 280, 44, alt ? "#b84a39" : "#2e6f6a", true);
  lamp(ctx, 448, 58, "#2e6f6a", true);
  // big side plants
  plant(ctx, 62, 318, 1.25, "#b84a39", "#2f7d4f", alt ? 2 : 4);
  plant(ctx, 502, 322, 1.15, "#38618c", "#35915c", 3);
  // branch + bird (bird vanishes in altered)
  curve(ctx, 356, 150, 420, 128, 512, 138, "#6b4226", 7);
  leaf(ctx, 430, 132, 44, -0.7, "#2f7d4f"); leaf(ctx, 478, 136, 40, -2.4, "#35915c");
  if (!alt) bird(ctx, 452, 112, 0.95, "#4a90c2", "#2c5f8a");
  // butterflies (left one changes colour)
  butterfly(ctx, 168, 128, 1, alt ? "#7d4a7e" : "#f28482");
  butterfly(ctx, 356, 206, 0.8, "#f6bd60");
  // tea table
  E(ctx, 280, 316, 118, 20, "#7a4a21"); R(ctx, 196, 300, 168, 14, "#8a5a2b");
  L(ctx, 216, 314, 206, 372, "#6b4226", 8); L(ctx, 344, 314, 354, 372, "#6b4226", 8);
  R(ctx, 206, 296, 148, 8, "#f3e5cf");
  // teapot (lid knob colour differs)
  E(ctx, 258, 272, 34, 25, "#2e6f6a");
  P(ctx, [[228, 266], [204, 252], [226, 282]], "#2e6f6a");
  curve(ctx, 290, 258, 316, 264, 292, 288, "#2e6f6a", 7);
  C(ctx, 258, 244, 7, alt ? "#ffd166" : "#b84a39");
  E(ctx, 258, 250, 16, 6, "#25655f");
  // cups (right cup missing in altered)
  rr(ctx, 196, 282, 26, 16, 4, "#f7ede2"); curve(ctx, 222, 284, 234, 290, 222, 296, "#f7ede2", 4);
  if (!alt) { rr(ctx, 318, 282, 26, 16, 4, "#f7ede2"); curve(ctx, 344, 284, 356, 290, 344, 296, "#f7ede2", 4); }
  // steam
  curve(ctx, 250, 232, 242, 216, 252, 202, "rgba(255,255,255,0.8)", 3);
  curve(ctx, 266, 232, 274, 216, 264, 202, "rgba(255,255,255,0.8)", 3);
  // watering can (colour differs)
  const can = alt ? "#e0a458" : "#4a90c2";
  rr(ctx, 96, 352, 52, 36, 6, can);
  P(ctx, [[96, 362], [66, 344], [74, 336], [98, 352]], can);
  curve(ctx, 148, 356, 172, 362, 148, 384, can, 6);
  // cat (stripes vanish in altered)
  cat(ctx, 420, 330, 1.05, "#e8a15c", alt ? null : "#b96a2e", "#a63d40");
  // small stool + book
  R(ctx, 128, 300, 54, 10, "#7a4a21"); L(ctx, 136, 310, 132, 348, "#6b4226", 6); L(ctx, 174, 310, 178, 348, "#6b4226", 6);
  rr(ctx, 136, 284, 38, 16, 3, "#7d4a7e"); R(ctx, 140, 288, 30, 3, "#f3e5cf");
}

/* ---------------- Scene 2: Rainy Bookshop ---------------- */
function drawBookshop(ctx, alt) {
  R(ctx, 0, 0, W, H, grad(ctx, 0, 0, 0, H, [[0, "#4a3b47"], [1, "#6b4a3f"]]));
  R(ctx, 0, 344, W, 76, "#5a3d2b");
  for (let i = 0; i < 9; i++) L(ctx, i * 70, 344, i * 70 - 24, 420, "rgba(30,18,10,0.4)", 3);
  E(ctx, 270, 388, 200, 28, "#7d4a7e"); E(ctx, 270, 388, 164, 20, "#96639a");
  // shelves left + right
  for (const sx of [26, 392]) {
    R(ctx, sx, 40, 142, 300, "#3d2b1f");
    for (let s = 0; s < 4; s++) {
      const y = 108 + s * 72;
      if (sx === 26 && s === 1) bookRow(ctx, sx + 8, y, 6, 3, alt ? 2 : -1, "#ffd166");
      else bookRow(ctx, sx + 8, y, 6, sx + s * 2, -1, "#fff");
      R(ctx, sx + 4, y, 134, 7, "#2c1e14");
    }
  }
  // arched rainy window centre
  rr(ctx, 196, 36, 168, 236, 70, "#20303e");
  rr(ctx, 206, 46, 148, 216, 60, grad(ctx, 0, 46, 0, 262, [[0, "#33566b"], [1, "#7fa8b8"]]));
  C(ctx, 318, 92, 20, "#e8e4c9"); C(ctx, 310, 86, 17, "#33566b");
  E(ctx, 250, 252, 90, 26, "#2c4a3e"); E(ctx, 340, 256, 80, 22, "#24402f");
  ctx.strokeStyle = "rgba(220,240,250,0.55)"; ctx.lineWidth = 2;
  for (let i = 0; i < 34; i++) { const x = 214 + (i * 37) % 140, y = 56 + (i * 43) % 190; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 14); ctx.stroke(); }
  L(ctx, 280, 46, 280, 262, "#20303e", 6); L(ctx, 206, 154, 354, 154, "#20303e", 6);
  // umbrella silhouette outside (colour differs)
  const umb = alt ? "#e0a458" : "#b84a39";
  ctx.fillStyle = umb; ctx.beginPath(); ctx.moveTo(222, 218);
  ctx.quadraticCurveTo(252, 182, 282, 218); ctx.quadraticCurveTo(267, 208, 252, 218);
  ctx.quadraticCurveTo(237, 208, 222, 218); ctx.closePath(); ctx.fill();
  L(ctx, 252, 214, 252, 244, "#1c1c26", 4);
  // clock (hands move in altered)
  C(ctx, 280, 312, 30, "#f3e5cf"); ring(ctx, 280, 312, 30, "#7a4a21", 6);
  L(ctx, 280, 312, 280, 292, "#333", 4);
  if (alt) L(ctx, 280, 312, 298, 320, "#333", 4); else L(ctx, 280, 312, 264, 324, "#333", 4);
  C(ctx, 280, 312, 4, "#b84a39");
  // ladder (a rung goes missing)
  L(ctx, 168, 350, 196, 60, "#8a5a2b", 7); L(ctx, 206, 350, 234, 60, "#8a5a2b", 7);
  for (let i = 0; i < 7; i++) {
    if (alt && i === 3) continue;
    const t = i / 6; L(ctx, 172 + t * 26, 322 - t * 238, 210 + t * 26, 322 - t * 238, "#a06a35", 5);
  }
  // armchair + cat (collar colour differs)
  rr(ctx, 356, 262, 96, 92, 22, "#2e6f6a"); rr(ctx, 346, 300, 28, 58, 12, "#25655f"); rr(ctx, 434, 300, 28, 58, 12, "#25655f");
  rr(ctx, 368, 316, 72, 34, 10, "#35915c");
  cat(ctx, 404, 292, 0.8, "#5b5b6e", "#3d3d4c", alt ? "#ffd166" : "#b84a39");
  // floor lamp (shade colour differs)
  L(ctx, 92, 356, 92, 238, "#2b2b3a", 6); E(ctx, 92, 360, 26, 7, "#2b2b3a");
  ctx.globalAlpha = 0.2; C(ctx, 92, 222, 52, "#ffd98a"); ctx.globalAlpha = 1;
  P(ctx, [[62, 238], [122, 238], [106, 196], [78, 196]], alt ? "#7d4a7e" : "#e0a458");
  // globe (extra continent blob in altered)
  C(ctx, 150, 300, 30, "#4a90c2");
  E(ctx, 138, 288, 13, 9, "#5d8a4a"); E(ctx, 160, 312, 11, 8, "#5d8a4a");
  if (alt) E(ctx, 166, 284, 9, 7, "#5d8a4a");
  curve(ctx, 124, 322, 150, 344, 178, 320, "#7a4a21", 5); L(ctx, 150, 336, 150, 358, "#7a4a21", 6);
  // plant on shelf-side table (flower appears in altered)
  plant(ctx, 512, 330, 0.72, "#b84a39", "#2f7d4f", alt ? 3 : 0);
  // framed picture (art changes)
  rr(ctx, 452, 44, 0, 0, 0, "#000"); // no-op keep layout honest
  rr(ctx, 238, 8, 84, 0, 0, "#000");
  // sign
  rr(ctx, 216, 282, 0, 0, 0, "#000");
  T(ctx, "BOOKS", 97, 30, 17, "#f3e5cf");
  T(ctx, "RARE", 463, 30, 17, "#f3e5cf");
  // teacup on side table (steam swirl extra in altered -> use cup colour)
  R(ctx, 300, 356, 64, 8, "#3d2b1f"); L(ctx, 308, 364, 304, 396, "#3d2b1f", 6); L(ctx, 356, 364, 360, 396, "#3d2b1f", 6);
  rr(ctx, 318, 338, 28, 18, 4, alt ? "#b84a39" : "#f7ede2");
  curve(ctx, 332, 330, 324, 318, 334, 306, "rgba(255,255,255,0.75)", 3);
}

/* ---------------- Scene 3: Seaside Bakery ---------------- */
function drawBakery(ctx, alt) {
  R(ctx, 0, 0, W, H, grad(ctx, 0, 0, 0, H, [[0, "#f7e8c9"], [1, "#f2d5a7"]]));
  // sea window right
  rr(ctx, 384, 54, 150, 150, 12, "#7a4a21");
  rr(ctx, 392, 62, 134, 134, 8, grad(ctx, 0, 62, 0, 196, [[0, "#a8d8ea"], [0.55, "#a8d8ea"], [0.56, "#3d8fa8"], [1, "#2e6f8e"]]));
  C(ctx, 492, 96, alt ? 13 : 19, "#ffd166");
  // sailboat (sail colour differs)
  P(ctx, [[430, 150], [462, 150], [454, 162], [436, 162]], "#7a4a21");
  P(ctx, [[446, 148], [446, 118], [464, 148]], alt ? "#b84a39" : "#ffffff");
  P(ctx, [[443, 148], [443, 124], [430, 148]], "#f3e5cf");
  for (let i = 0; i < 5; i++) curve(ctx, 398 + i * 26, 182, 410 + i * 26, 174, 422 + i * 26, 182, "rgba(255,255,255,0.8)", 3);
  // seagull (vanishes)
  if (!alt) bird(ctx, 424, 92, 0.7, "#ffffff", "#b8c4cc");
  // striped awning (one stripe colour differs)
  for (let i = 0; i < 9; i++) {
    const x = 18 + i * 40;
    const c = i % 2 ? "#f7ede2" : (alt && i === 4 ? "#2e6f6a" : "#c65d4e");
    P(ctx, [[x, 96], [x + 40, 96], [x + 34, 140], [x + 6, 140]], c);
    E(ctx, x + 20, 140, 17, 8, c);
  }
  R(ctx, 14, 84, 368, 14, "#7a4a21");
  T(ctx, "BAKERY", 196, 66, 34, "#7a3b2e");
  // menu board (a line of writing vanishes)
  rr(ctx, 34, 158, 104, 132, 8, "#2f3e46");
  T(ctx, "MENU", 86, 184, 19, "#f3e5cf");
  const lines = alt ? 3 : 4;
  for (let i = 0; i < lines; i++) { R(ctx, 48, 200 + i * 22, 52, 5, "#e8e4c9"); R(ctx, 108, 200 + i * 22, 18, 5, "#ffd166"); }
  // shelves with jars (jar lid colour differs)
  R(ctx, 158, 196, 206, 9, "#8a5a2b"); R(ctx, 158, 262, 206, 9, "#8a5a2b");
  const jarCols = ["#e8b04b", "#c65d4e", "#5d8a4a", "#e0a458"];
  for (let i = 0; i < 4; i++) {
    const x = 168 + i * 50;
    rr(ctx, x, 158, 34, 38, 7, jarCols[i]);
    R(ctx, x + 3, 150, 28, 10, i === 1 && alt ? "#2e6f6a" : "#7a4a21");
    E(ctx, x + 12, 172, 6, 12, "rgba(255,255,255,0.45)");
  }
  // loaves row (one loaf missing)
  for (let i = 0; i < 4; i++) {
    if (alt && i === 2) continue;
    const x = 182 + i * 50;
    E(ctx, x, 248, 23, 15, "#d99a4e");
    curve(ctx, x - 12, 240, x, 232, x + 12, 240, "#a96a2c", 3);
    curve(ctx, x - 8, 248, x + 2, 241, x + 13, 247, "#a96a2c", 3);
  }
  // counter + cake stand (cherry count differs)
  R(ctx, 0, 330, W, 90, "#8a5a2b"); R(ctx, 0, 318, W, 16, "#a06a35");
  for (let i = 0; i < 7; i++) R(ctx, 26 + i * 78, 348, 56, 54, "#7a4a21");
  L(ctx, 120, 318, 120, 292, "#c9c9c9", 6); E(ctx, 120, 320, 34, 7, "#d9d9d9"); E(ctx, 120, 292, 52, 9, "#e8e8e8");
  rr(ctx, 82, 252, 76, 38, 8, "#f7ede2"); rr(ctx, 82, 252, 76, 14, 7, "#f28482");
  const cherries = alt ? 2 : 4;
  for (let i = 0; i < cherries; i++) C(ctx, 94 + i * 18, 248, 7, "#b81f3a");
  // croissants plate
  E(ctx, 268, 314, 56, 10, "#e8e8e8");
  for (let i = 0; i < 3; i++) {
    if (alt && i === 2) continue;
    const x = 238 + i * 32;
    curve(ctx, x - 16, 306, x, 288, x + 16, 306, "#d99a4e", 11);
    curve(ctx, x - 16, 306, x, 292, x + 16, 306, "#b87a34", 4);
  }
  // till + bell (bell colour differs)
  rr(ctx, 404, 272, 84, 46, 8, "#38618c"); rr(ctx, 418, 248, 56, 28, 6, "#2c4a6e");
  T(ctx, "$", 446, 270, 20, "#ffd166");
  for (let r2 = 0; r2 < 2; r2++) for (let i = 0; i < 4; i++) C(ctx, 420 + i * 18, 288 + r2 * 15, 5, "#f3e5cf");
  E(ctx, 520, 306, 17, 12, alt ? "#c0c0c0" : "#ffd166"); C(ctx, 520, 292, 5, "#7a4a21");
  // bunting (one flag colour differs)
  curve(ctx, 20, 210, 90, 244, 160, 214, "#7a4a21", 2.5);
  const flagCols = ["#c65d4e", "#e8b04b", "#2e6f6a", "#4a90c2", "#f28482"];
  for (let i = 0; i < 5; i++) {
    const x = 34 + i * 28, y = 220 + Math.sin(i / 4 * 3.14) * 12;
    P(ctx, [[x, y], [x + 20, y + 3], [x + 10, y + 24]], flagCols[i]);
  }
  // cat in window basket (tail stripe -> collar)
  E(ctx, 470, 300, 52, 18, "#b87a34");
  cat(ctx, 466, 252, 0.78, "#8a8a96", "#5b5b6e", alt ? null : "#b84a39");
  // plant by door
  plant(ctx, 52, 356, 0.8, "#2e6f6a", "#2f7d4f", 2);
}

/* ---------------- Scene 4: Moonlit Observatory ---------------- */
function drawObservatory(ctx, alt) {
  R(ctx, 0, 0, W, H, grad(ctx, 0, 0, 0, H, [[0, "#141a33"], [0.7, "#24304f"], [1, "#33415e"]]));
  stars(ctx, 90, 7, 330);
  // big arched window
  ctx.strokeStyle = "#0d1122"; ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(150, 330); ctx.lineTo(150, 150);
  ctx.quadraticCurveTo(150, 30, 280, 30); ctx.quadraticCurveTo(410, 30, 410, 150);
  ctx.lineTo(410, 330); ctx.stroke();
  L(ctx, 280, 36, 280, 330, "rgba(13,17,34,0.8)", 7);
  L(ctx, 152, 190, 408, 190, "rgba(13,17,34,0.8)", 7);
  // moon (crescent flips / extra crater)
  C(ctx, 348, 96, 30, "#f2ead0");
  C(ctx, 336, 88, 7, "#ddd2ae"); C(ctx, 358, 108, 5, "#ddd2ae");
  if (alt) C(ctx, 352, 84, 5, "#ddd2ae");
  ctx.globalAlpha = 0.18; C(ctx, 348, 96, 46, "#f2ead0"); ctx.globalAlpha = 1;
  // comet (tail length differs)
  C(ctx, 196, 84, 7, "#bfe3ff");
  const tail = alt ? 34 : 62;
  P(ctx, [[192, 78], [196 - tail, 52], [200, 92]], "rgba(140,200,255,0.65)");
  // ringed planet (ring colour differs)
  C(ctx, 238, 150, 17, "#e0a458");
  E(ctx, 238, 150, 34, 9, "rgba(0,0,0,0)");
  ctx.strokeStyle = alt ? "#f28482" : "#e8d8a8"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(238, 150, 34, 10, 0, 0, 6.2832); ctx.stroke();
  C(ctx, 232, 144, 5, "#c9853e");
  // hills + floor
  E(ctx, 280, 352, 300, 52, "#1b2742");
  R(ctx, 0, 344, W, 76, "#2a2138");
  for (let i = 0; i < 8; i++) L(ctx, i * 80, 344, i * 80 - 26, 420, "rgba(0,0,0,0.35)", 3);
  E(ctx, 280, 392, 196, 26, "#3d3a6e"); E(ctx, 280, 392, 156, 19, "#4a4a86");
  // telescope (lens glint / band colour differs)
  P(ctx, [[236, 300], [352, 196], [372, 216], [262, 322]], "#8a6a3b");
  P(ctx, [[340, 188], [382, 228], [364, 244], [326, 204]], alt ? "#b84a39" : "#38618c");
  E(ctx, 374, 234, 13, 13, "#bfe3ff");
  P(ctx, [[238, 298], [262, 322], [246, 336], [226, 312]], "#6b4f2a");
  L(ctx, 268, 318, 236, 394, "#54402a", 8); L(ctx, 268, 318, 306, 394, "#54402a", 8); L(ctx, 268, 318, 272, 396, "#6b5436", 8);
  C(ctx, 268, 318, 10, "#8a6a3b");
  // desk with charts (star chart constellation differs)
  R(ctx, 36, 308, 150, 12, "#5a4030"); L(ctx, 48, 320, 44, 382, "#4a3428", 8); L(ctx, 172, 320, 178, 382, "#4a3428", 8);
  rr(ctx, 56, 272, 84, 38, 4, "#f3e5cf");
  const pts = [[68, 296], [84, 284], [100, 292], [116, 280], [128, 290]];
  for (let i = 0; i < pts.length - 1; i++) L(ctx, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], "#4a5d8f", 2);
  pts.forEach((p, i) => { if (alt && i === 3) return; C(ctx, p[0], p[1], 3.4, "#e8b04b"); });
  // candle (flame size differs) + books
  R(ctx, 158, 282, 14, 28, "#f7ede2");
  E(ctx, 165, alt ? 264 : 272, alt ? 7 : 5, alt ? 13 : 9, "#ffb703");
  ctx.globalAlpha = 0.2; C(ctx, 165, 272, 34, "#ffd98a"); ctx.globalAlpha = 1;
  bookRow(ctx, 40, 308, 0, 1, -1, "#fff");
  rr(ctx, 44, 296, 44, 12, 3, "#7d4a7e"); rr(ctx, 50, 284, 36, 12, 3, "#2e6f6a");
  // orrery: sun + planets (one planet missing)
  L(ctx, 452, 356, 452, 306, "#8a6a3b", 6); E(ctx, 452, 360, 40, 10, "#6b4f2a");
  C(ctx, 452, 296, 13, "#ffd166");
  ring(ctx, 452, 296, 34, "rgba(220,210,180,0.6)", 2); ring(ctx, 452, 296, 56, "rgba(220,210,180,0.45)", 2);
  C(ctx, 486, 296, 7, "#4a90c2");
  if (!alt) C(ctx, 414, 262, 9, "#c65d4e");
  C(ctx, 500, 330, 6, "#5d8a4a");
  L(ctx, 452, 296, 486, 296, "#8a6a3b", 3); L(ctx, 452, 296, 414, 262, "#8a6a3b", 3);
  // owl on perch (eye wink differs)
  L(ctx, 470, 150, 540, 142, "#54402a", 7);
  E(ctx, 506, 112, 24, 30, "#8a6a4a"); E(ctx, 506, 120, 15, 19, "#e8d8b8");
  C(ctx, 506, 84, 19, "#9a7a54");
  P(ctx, [[490, 72], [486, 56], [500, 66]], "#8a6a4a"); P(ctx, [[522, 72], [526, 56], [512, 66]], "#8a6a4a");
  C(ctx, 498, 84, 6, "#fff"); C(ctx, 498, 84, 3, "#18222a");
  if (alt) L(ctx, 508, 84, 520, 84, "#18222a", 3.5);
  else { C(ctx, 514, 84, 6, "#fff"); C(ctx, 514, 84, 3, "#18222a"); }
  P(ctx, [[502, 92], [510, 92], [506, 99]], "#f4a259");
  E(ctx, 484, 112, 9, 20, "#77593a"); E(ctx, 528, 112, 9, 20, "#77593a");
  // bookshelf left (book colour swap)
  R(ctx, 18, 60, 104, 150, "#241c30");
  bookRow(ctx, 26, 128, 4, 5, alt ? 1 : -1, "#ffd166"); R(ctx, 22, 128, 96, 6, "#171221");
  bookRow(ctx, 26, 200, 4, 9, -1, "#fff"); R(ctx, 22, 200, 96, 6, "#171221");
  // hanging star lantern (colour differs)
  L(ctx, 64, 0, 64, 238, "rgba(220,210,180,0.6)", 2.5);
  ctx.globalAlpha = 0.2; C(ctx, 64, 258, 36, "#ffd98a"); ctx.globalAlpha = 1;
  const starC = alt ? "#f28482" : "#ffd166";
  P(ctx, [[64, 232], [71, 250], [90, 250], [75, 261], [80, 280], [64, 269], [48, 280], [53, 261], [38, 250], [57, 250]], starC);
  // rug cat sleeping (extra stripe)
  E(ctx, 392, 384, 34, 16, "#5b5b6e"); C(ctx, 362, 378, 14, "#5b5b6e");
  P(ctx, [[352, 368], [350, 356], [360, 364]], "#5b5b6e");
  curve(ctx, 420, 388, 444, 384, 438, 368, "#5b5b6e", 8);
  L(ctx, 388, 374, 388, 394, "#3d3d4c", 4); L(ctx, 404, 374, 404, 394, "#3d3d4c", 4);
  if (alt) L(ctx, 372, 376, 372, 394, "#3d3d4c", 4);
  curve(ctx, 354, 380, 360, 384, 366, 380, "#2b2b3a", 2.5);
}

const SCENES = [
  { id: "conservatory", name: "1 · Conservatory Dawn", sub: "Rain on the glass, tea going cold", par: 90, draw: drawConservatory,
    diffs: [
      { x: 196, y: 80, r: 40, label: "The sun shrank" },
      { x: 280, y: 62, r: 38, label: "The middle lamp turned red" },
      { x: 62, y: 262, r: 46, label: "Two pink blooms vanished" },
      { x: 452, y: 112, r: 40, label: "The bluebird flew away" },
      { x: 168, y: 128, r: 34, label: "The butterfly turned purple" },
      { x: 258, y: 244, r: 30, label: "The teapot knob turned gold" },
      { x: 331, y: 290, r: 32, label: "A teacup is missing" },
      { x: 104, y: 364, r: 50, label: "The watering can turned amber" },
      { x: 420, y: 338, r: 44, label: "The cat lost its stripes" },
    ] },
  { id: "bookshop", name: "2 · Rainy Bookshop", sub: "Someone is sheltering outside", par: 110, draw: drawBookshop,
    diffs: [
      { x: 78, y: 150, r: 38, label: "A book turned gold" },
      { x: 252, y: 202, r: 40, label: "The umbrella turned amber" },
      { x: 280, y: 312, r: 36, label: "The clock tells a different time" },
      { x: 186, y: 200, r: 40, label: "A ladder rung is missing" },
      { x: 404, y: 300, r: 40, label: "The cat's collar turned gold" },
      { x: 92, y: 218, r: 42, label: "The lamp shade turned purple" },
      { x: 162, y: 292, r: 38, label: "The globe grew a continent" },
      { x: 512, y: 292, r: 40, label: "The plant burst into flower" },
      { x: 332, y: 346, r: 32, label: "The teacup turned red" },
    ] },
  { id: "bakery", name: "3 · Seaside Bakery", sub: "First loaves, last gull", par: 110, draw: drawBakery,
    diffs: [
      { x: 492, y: 96, r: 34, label: "The sun shrank" },
      { x: 452, y: 134, r: 36, label: "The sail turned red" },
      { x: 424, y: 92, r: 36, label: "The gull flew off" },
      { x: 198, y: 118, r: 38, label: "An awning stripe turned teal" },
      { x: 74, y: 268, r: 40, label: "A menu line was erased" },
      { x: 235, y: 156, r: 34, label: "A jar lid turned teal" },
      { x: 282, y: 248, r: 38, label: "A loaf is missing" },
      { x: 120, y: 248, r: 40, label: "Two cherries were eaten" },
      { x: 520, y: 302, r: 34, label: "The till bell turned silver" },
      { x: 302, y: 300, r: 36, label: "A croissant was taken" },
      { x: 466, y: 262, r: 40, label: "The cat lost its collar" },
    ] },
  { id: "observatory", name: "4 · Moonlit Observatory", sub: "The owl is watching you back", par: 130, draw: drawObservatory,
    diffs: [
      { x: 348, y: 92, r: 40, label: "The moon gained a crater" },
      { x: 172, y: 68, r: 44, label: "The comet's tail shrank" },
      { x: 238, y: 150, r: 40, label: "The planet's ring turned pink" },
      { x: 354, y: 216, r: 42, label: "The telescope band turned red" },
      { x: 116, y: 282, r: 34, label: "A chart star went out" },
      { x: 165, y: 268, r: 32, label: "The candle flame grew" },
      { x: 414, y: 262, r: 36, label: "A planet left its orbit" },
      { x: 514, y: 84, r: 34, label: "The owl is winking" },
      { x: 58, y: 104, r: 38, label: "A book turned gold" },
      { x: 64, y: 256, r: 40, label: "The star lantern turned pink" },
      { x: 388, y: 384, r: 40, label: "The sleeping cat gained a stripe" },
    ] },
];
const SPOT = { W, H, SCENES };
if (typeof module !== "undefined" && module.exports) module.exports = SPOT;
if (typeof window !== "undefined") window.SPOT = SPOT;
