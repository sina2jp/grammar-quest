/* Grammar & Spelling Quest games (host contract: see src/games/README.md) */
/* forge.js */
/* Grammar & Spelling Quest — forge.js (generated from src/ by build.mjs; plain ES2017, no modules) */
(function () {
'use strict';
/* ---- shared game core (inlined into each game file by build.mjs) ---- */
var FONT_T = "Cinzel, Georgia, 'Times New Roman', serif";
var FONT_B = "Nunito, system-ui, -apple-system, 'Segoe UI', sans-serif";
var COL = {
  ink: '#1b1a17', ink7: '#3a352c', parch: '#f6ecd2', parch2: '#eedfba', parch3: '#e3cf9f',
  gold7: '#9a7224', gold6: '#b88a2e', gold5: '#d4a73c', gold3: '#f0d58a', gold1: '#fbefc8',
  forest9: '#0f2a1d', forest7: '#1f4a2e', forest5: '#3f7a3a', correct: '#3f9b4a', amber: '#d9892b',
  wood8: '#3e2716', wood7: '#5a3a22', wood5: '#8a5a33', stone6: '#5c6470', stone3: '#b9bfc6'
};
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, t) { return a + (b - a) * t; }
function easeOut(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
function easeInOut(t) { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function easeBack(t) { t = clamp(t, 0, 1); var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
function rand(a, b) { return a + Math.random() * (b - a); }
function pick(a) { return a[(Math.random() * a.length) | 0]; }
function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0; var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function mk(tag, cls, parent, text) {
  var e = document.createElement(tag); if (cls) e.className = cls;
  if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e;
}
function rrect(ctx, x, y, w, h, r) {
  if (w < 0) { x += w; w = -w; } if (h < 0) { y += h; h = -h; }
  r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function font(w, px, fam) { return w + ' ' + Math.round(px) + 'px ' + fam; }
function wrapText(ctx, text, maxW) {
  var words = String(text).split(/\s+/), lines = [], cur = '';
  for (var i = 0; i < words.length; i++) {
    var t = cur ? cur + ' ' + words[i] : words[i];
    if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = words[i]; } else cur = t;
  }
  if (cur) lines.push(cur); return lines;
}
/* parchment panel with a gold double frame, painted look */
function drawParchment(ctx, x, y, w, h, r, alpha) {
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  rrect(ctx, x - 1, y + 4, w + 2, h + 4, r + 2); ctx.fillStyle = 'rgba(8,20,12,.22)'; ctx.fill();
  rrect(ctx, x, y + 2, w, h + 1, r); ctx.fillStyle = 'rgba(8,20,12,.25)'; ctx.fill();
  rrect(ctx, x, y, w, h, r); var g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#fbf3dc'); g.addColorStop(0.55, COL.parch); g.addColorStop(1, COL.parch3);
  ctx.fillStyle = g; ctx.fill();
  var rg = ctx.createRadialGradient(x + w / 2, y + h / 2, Math.max(0.01,Math.min(w, h) * 0.2), x + w / 2, y + h / 2, Math.max(0.02,Math.max(w, h) * 0.75));
  rg.addColorStop(0, 'rgba(255,255,255,0)'); rg.addColorStop(1, 'rgba(150,105,40,.22)');
  ctx.fillStyle = rg; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = COL.gold6; ctx.stroke();
  rrect(ctx, x + 5, y + 5, w - 10, h - 10, Math.max(2, r - 4)); ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(154,114,36,.7)'; ctx.stroke();
  ctx.restore();
}
function drawCover(ctx, img, W, H, focusY) {
  if (!img || !img.complete || !img.naturalWidth) return false;
  var iw = img.naturalWidth, ih = img.naturalHeight, s = Math.max(W / iw, H / ih);
  var dw = iw * s, dh = ih * s, fy = focusY == null ? 0.5 : focusY;
  ctx.drawImage(img, (W - dw) / 2, (H - dh) * fy, dw, dh); return true;
}
function ok(img) { return img && img.complete && img.naturalWidth > 0; }
function speakerIcon(parent) {
  var c = mk('canvas', 'gq-ico', parent); c.width = 56; c.height = 56; c.setAttribute('aria-hidden', 'true');
  var x = c.getContext('2d'); x.scale(2, 2); x.fillStyle = COL.ink7; x.strokeStyle = COL.ink7; x.lineCap = 'round';
  x.beginPath(); x.moveTo(4, 11); x.lineTo(9, 11); x.lineTo(15, 6); x.lineTo(15, 22); x.lineTo(9, 17); x.lineTo(4, 17); x.closePath(); x.fill();
  x.lineWidth = 2.2; x.beginPath(); x.arc(15, 14, 5, -0.9, 0.9); x.stroke(); x.beginPath(); x.arc(15, 14, 9.5, -0.9, 0.9); x.stroke();
  return c;
}

function makeCore(el, opts, cfg) {
  opts = opts || {};
  var C = {};
  C.id = cfg.id; C.opts = opts;
  C.mode = opts.mode === 'demo' ? 'demo' : 'play';
  C.level = clamp(Math.round(+opts.level || 1), 1, 5);
  C.items = Array.isArray(opts.items) ? opts.items.slice() : [];
  C.skin = opts.skin === 'grove' ? 'grove' : 'hyrule';
  C.art = opts.art || {};
  C.speed = (+opts.speed > 0) ? +opts.speed : 1;
  C.reduced = !!opts.reducedMotion;
  C.total = C.items.length; C.index = 0; C.score = 0; C.hearts = 3; C.done = false;
  C.itemDemo = C.mode === 'demo'; C.anyDemo = C.itemDemo;
  C.t = 0; C.realT = 0; C.paused = false; C.pauseWhy = ''; C.destroyed = false;
  C.W = 300; C.H = 200; C.dpr = 1; C.shake = 0; C.game = null;
  var tasks = [], listeners = [], parts = [], raf = 0, last = 0, ro = null, speakTok = 0, toastUntil = 0, demoNagAt = -99;
  C.words = C.skin === 'grove' ? { cur: 'gem', curs: 'gems' } : { cur: 'rupee', curs: 'rupees' };

  /* ---------- DOM ---------- */
  var root = mk('div', 'gq-game gq-' + cfg.id + (C.reduced ? ' gq-reduced' : ''));
  root.tabIndex = 0; root.setAttribute('role', 'application');
  root.setAttribute('aria-label', cfg.title + (cfg.help ? '. ' + cfg.help : ''));
  var canvas = mk('canvas', 'gq-canvas', root); canvas.setAttribute('aria-hidden', 'true');
  var ctx = canvas.getContext('2d');
  var hud = mk('div', 'gq-hud', root);
  var hl = mk('div', 'gq-hud__l', hud);
  var titleEl = mk('span', 'gq-chip gq-chip--title', hl, cfg.title);
  var progEl = mk('span', 'gq-chip gq-chip--prog', hl, '');
  var hr = mk('div', 'gq-hud__r', hud);
  var scoreEl = mk('span', 'gq-chip gq-chip--score', hr);
  scoreEl.setAttribute('aria-label', C.words.curs);
  if (C.art.rupee) { var ri = mk('img', 'gq-chip__img', scoreEl); ri.alt = ''; ri.src = C.art.rupee; ri.draggable = false; }
  else mk('span', 'gq-gem', scoreEl);
  var scoreNum = mk('span', 'gq-chip__num', scoreEl, '0');
  var heartsEl = null;
  if (cfg.hearts) { heartsEl = mk('span', 'gq-chip gq-chip--hearts', hr); heartsEl.setAttribute('aria-label', 'hearts'); }
  var speakBtn = null;
  if (cfg.speakBtn) {
    speakBtn = mk('button', 'gq-btn gq-btn--icon gq-speak', hr); speakBtn.type = 'button';
    speakBtn.setAttribute('aria-label', 'Hear it again'); speakBtn.title = 'Hear it again'; speakerIcon(speakBtn);
  }
  var pauseBtn = mk('button', 'gq-btn gq-btn--icon gq-pausebtn', hr); pauseBtn.type = 'button';
  pauseBtn.setAttribute('aria-label', 'Pause'); pauseBtn.title = 'Pause (Esc)'; mk('span', 'gq-pauseico', pauseBtn);
  var ribbon = mk('div', 'gq-ribbon', root, 'DEMO');
  var toastEl = mk('div', 'gq-toast', root); toastEl.setAttribute('aria-live', 'polite');
  var sr = mk('div', 'gq-sr', root); sr.setAttribute('aria-live', 'polite');
  var overlay = mk('div', 'gq-overlay', root);
  C.root = root; C.canvas = canvas; C.ctx = ctx; C.hud = hud; C.sr = sr; C.speakBtn = speakBtn; C.overlay = overlay;
  if (C.W < 520) titleEl.style.display = 'none';

  /* ---------- images ---------- */
  var imgs = {};
  C.img = function (key, url) {
    if (!url) return null;
    var k = key + '|' + url; if (imgs[k]) return imgs[k];
    var im = new Image(); im.decoding = 'async'; im.src = url; imgs[k] = im; return im;
  };
  C.artImg = function (name) { return C.img(name, C.art[name]); };
  C.extraImg = function (name) { return C.img('x_' + name, C.art.extra && C.art.extra[name]); };
  C.bgImg = function () {
    var tall = C.H > C.W * 1.05;
    return (tall && C.art.bgTall) ? C.img('bgTall', C.art.bgTall) : C.img('bg', C.art.bg || C.art.bgTall);
  };

  /* ---------- listeners ---------- */
  function on(t, type, fn, o) { t.addEventListener(type, fn, o || false); listeners.push([t, type, fn, o || false]); }
  C.on = on;

  /* ---------- scheduler in game time (respects speed + pause) ---------- */
  C.after = function (sec, fn, tag) { var tk = { at: C.t + Math.max(0, sec), fn: fn, tag: tag || '' }; tasks.push(tk); return tk; };
  C.cancel = function (tag) { for (var i = tasks.length - 1; i >= 0; i--) if (tasks[i] === tag || tasks[i].tag === tag) tasks.splice(i, 1); };
  function runTasks() {
    for (var i = 0; i < tasks.length; i++) {
      var tk = tasks[i];
      if (tk.at <= C.t) { tasks.splice(i, 1); i--; tk.fn(); if (C.destroyed) return; }
    }
  }

  /* ---------- particles ---------- */
  C.particles = parts;
  C.burst = function (x, y, kind, n, o) {
    o = o || {}; var slow = C.reduced ? 0.55 : 1;
    if (C.reduced) n = Math.ceil(n * 0.6);
    for (var i = 0; i < n; i++) {
      var a = o.angle != null ? o.angle + rand(-(o.spread || 0.6), o.spread || 0.6) : rand(0, Math.PI * 2);
      var sp = rand(o.min || 80, o.max || 260) * slow * (o.scale || 1);
      parts.push({
        kind: kind, x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: o.g != null ? o.g : 300,
        life: 0, max: rand(o.lmin || 0.5, o.lmax || 1.0) / slow, size: rand(o.smin || 3, o.smax || 6) * (o.scale || 1),
        rot: rand(0, 6.28), vr: rand(-6, 6), color: o.colors ? pick(o.colors) : '#f6d36b', img: o.img || null,
        tx: o.tx, ty: o.ty, drag: o.drag || 0.9, onArrive: o.onArrive
      });
    }
  };
  /* currency burst that flies to the score chip */
  C.rupeeBurst = function (x, y, n) {
    var r = scoreEl.getBoundingClientRect(), cr = canvas.getBoundingClientRect();
    var tx = r.left - cr.left + 22, ty = r.top - cr.top + r.height / 2;
    var im = C.artImg('rupee'); n = n || 7; var first = true;
    C.burst(x, y, 'rupee', n, { min: 160, max: 340, g: 260, lmin: 1.3, lmax: 1.6, smin: 26, smax: 34, img: ok(im) ? im : null,
      colors: ['#3fae5a', '#4fbf6a'], tx: tx, ty: ty, scale: Math.max(0.7, Math.min(1.2, C.W / 900)),
      onArrive: function () { if (first) { first = false; bumpScore(); } } });
    C.burst(x, y, 'spark', 14, { min: 60, max: 220, g: 120, colors: ['#ffe39a', '#f4c35a', '#fff4d0'], lmin: 0.4, lmax: 0.8 });
  };
  function bumpScore() { scoreEl.classList.remove('gq-bump'); void scoreEl.offsetWidth; scoreEl.classList.add('gq-bump'); }
  function updateParticles(dt) {
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i]; p.life += dt;
      if (p.tx != null && p.life > 0.45) {
        var k = clamp((p.life - 0.45) / (p.max - 0.45), 0, 1), e = k * k;
        p.x = lerp(p.x, p.tx, e * 0.35 + 0.02); p.y = lerp(p.y, p.ty, e * 0.35 + 0.02);
        if (Math.abs(p.x - p.tx) < 8 && Math.abs(p.y - p.ty) < 8) { p.life = p.max; if (p.onArrive) p.onArrive(); }
      } else {
        p.vy += p.g * dt; var d = Math.pow(p.drag, dt * 6); p.vx *= d; p.vy *= d; p.x += p.vx * dt; p.y += p.vy * dt;
      }
      p.rot += p.vr * dt;
      if (p.life >= p.max) { if (p.tx != null && p.onArrive) p.onArrive(); parts.splice(i, 1); }
    }
  }
  function drawParticles() {
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i], a = 1 - p.life / p.max; ctx.save();
      if (p.kind === 'spark') {
        ctx.globalAlpha = clamp(a * 1.4, 0, 1); ctx.strokeStyle = p.color; ctx.lineWidth = Math.max(1.5, p.size * 0.5); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03); ctx.stroke();
      } else if (p.kind === 'puff') {
        ctx.globalAlpha = a * 0.45; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1.6 - a), 0, 6.283); ctx.fill();
      } else if (p.kind === 'leaf') {
        ctx.globalAlpha = clamp(a * 2, 0, 0.9); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, 6.283); ctx.fill();
      } else if (p.kind === 'rupee') {
        ctx.globalAlpha = clamp(a * 3, 0, 1); ctx.translate(p.x, p.y); ctx.rotate(Math.sin(p.rot) * 0.4);
        if (p.img) ctx.drawImage(p.img, -p.size / 2, -p.size / 2, p.size, p.size);
        else { ctx.fillStyle = p.color; ctx.beginPath(); ctx.moveTo(0, -p.size / 2); ctx.lineTo(p.size * 0.3, -p.size * 0.2); ctx.lineTo(p.size * 0.3, p.size * 0.2); ctx.lineTo(0, p.size / 2); ctx.lineTo(-p.size * 0.3, p.size * 0.2); ctx.lineTo(-p.size * 0.3, -p.size * 0.2); ctx.closePath(); ctx.fill(); }
      } else { /* dot */
        ctx.globalAlpha = a; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 6.283); ctx.fill();
      }
      ctx.restore();
    }
  }
  C.drawParticles = drawParticles;
  /* static layers rendered once per size into an offscreen canvas (cheap redraw every frame) */
  var layers = {};
  C.layer = function (name, key, w, h, fn) {
    var L = layers[name]; key = key + '|' + w + 'x' + h + '@' + C.dpr;
    if (!L || L.key !== key) {
      var c = L ? L.c : document.createElement('canvas'); c.width = Math.max(1, Math.round(w * C.dpr)); c.height = Math.max(1, Math.round(h * C.dpr));
      var x = c.getContext('2d'); x.setTransform(C.dpr, 0, 0, C.dpr, 0, 0); fn(x, w, h); L = layers[name] = { c: c, key: key };
    }
    return L.c;
  };
  C.addShake = function (amt) { if (!C.reduced) C.shake = Math.max(C.shake, amt); };

  /* ---------- feedback ---------- */
  C.sfx = function (name) { try { if (typeof opts.sfx === 'function') opts.sfx(name); } catch (e) { /* host sfx is optional */ } };
  function speakOne(text, o) {
    return new Promise(function (res) {
      var done = false; function fin() { if (!done) { done = true; res(); } }
      var limit = Math.min(9, 1.2 + String(text).length * 0.09); var startedAt = C.realT;
      var w = { check: function () { return done || C.destroyed || C.realT - startedAt > limit; } };
      waiters.push({ w: w, fin: fin });
      try {
        var p = typeof opts.speak === 'function' ? opts.speak(text, o || {}) : null;
        if (p && typeof p.then === 'function') p.then(fin, fin); else fin();
      } catch (e) { fin(); }
    });
  }
  var waiters = [];
  function checkWaiters() { for (var i = waiters.length - 1; i >= 0; i--) { if (waiters[i].w.check()) { var f = waiters[i].fin; waiters.splice(i, 1); f(); } } }
  /* speak a sequence; a newer say() cancels the rest of an older one */
  C.say = function (list, gapMs) {
    var tok = ++speakTok, i = 0;
    function next() {
      if (tok !== speakTok || C.destroyed || i >= list.length) return;
      var it = list[i++]; speakOne(it.text, it.opts).then(function () { if (tok === speakTok && !C.destroyed) next(); });
    }
    next();
  };
  C.stopSpeech = function () { speakTok++; };
  C.toast = function (text, kind, ms) {
    if (C.game && C.game.toastTop) toastEl.style.top = Math.round(C.game.toastTop()) + 'px';
    toastEl.textContent = text; toastEl.className = 'gq-toast is-on' + (kind ? ' gq-toast--' + kind : '');
    toastUntil = C.realT + (ms || 1800) / 1000; sr.textContent = text;
  };
  C.hideToast = function () { toastUntil = 0; toastEl.className = 'gq-toast'; };
  C.announce = function (t) { sr.textContent = t; };

  /* ---------- HUD ---------- */
  C.setProgress = function (label) { progEl.textContent = label; };
  C.updateHud = function () {
    scoreNum.textContent = String(C.score);
    if (heartsEl) {
      heartsEl.innerHTML = '';
      for (var i = 0; i < 3; i++) {
        var hcls = 'gq-heart' + (i < C.hearts ? '' : ' is-empty');
        if (C.art.heart) { var im = mk('img', hcls + ' gq-heart--img', heartsEl); im.alt = ''; im.src = C.art.heart; im.draggable = false; }
        else mk('span', hcls, heartsEl);
      }
    }
  };
  C.updateHud();

  /* ---------- events ---------- */
  function emit(ev) {
    if (typeof opts.onEvent !== 'function') return;
    try { opts.onEvent(ev); } catch (e) { if (window.console) console.warn('[gq] onEvent handler threw', e); }
  }
  C.emitStart = function () { emit({ type: 'start', game: cfg.id, total: C.total, level: C.level, demo: C.mode === 'demo' }); };
  /* a result counts as demo if any part of that item was played by the demo */
  C.emitResult = function (ev) { ev.demo = C.mode === 'demo' || C.itemDemo; emit(ev); };
  C.nextItem = function () { C.index++; C.itemDemo = C.mode === 'demo'; };
  C.stars = function () { var r = C.total ? C.score / C.total : 0; return r >= 0.85 ? 3 : r >= 0.5 ? 2 : 1; };
  C.finish = function (o) {
    if (C.done) return; o = o || {};
    C.done = true;
    var stars = C.stars();
    emit({ type: 'finish', score: C.score, total: C.total, stars: stars, demo: C.mode === 'demo' || C.anyDemo });
    C.sfx(o.kindEnd ? 'page' : 'levelup');
    showFinish(stars, o);
  };
  function starRow(parent, n) {
    var row = mk('div', 'gq-stars', parent); row.setAttribute('aria-label', n + ' of 3 stars');
    for (var i = 0; i < 3; i++) { var s = mk('span', 'gq-star' + (i < n ? ' is-on' : ''), row); s.style.animationDelay = (0.25 + i * 0.22) + 's'; }
  }
  function showFinish(stars, o) {
    overlay.innerHTML = ''; overlay.className = 'gq-overlay is-on';
    var card = mk('div', 'gq-card gq-card--finish', overlay);
    var img = C.art.heroCheer || C.art.hero;
    if (img) { var im = mk('img', 'gq-card__hero', card); im.alt = ''; im.src = img; im.draggable = false; }
    var body = mk('div', 'gq-card__body', card);
    var title = o.kindEnd ? 'Great try!' : C.mode === 'demo' ? 'Demo complete' : stars === 3 ? 'Amazing!' : stars === 2 ? 'Well done!' : 'Nice work!';
    mk('h2', 'gq-card__title', body, title);
    starRow(body, stars);
    var line = o.kindEnd ? "Great try! Let's practice and run again." : (o.line || ('You got ' + C.score + ' of ' + C.total + '.'));
    mk('p', 'gq-card__text', body, line);
    if (!o.kindEnd && o.sub) mk('p', 'gq-card__sub', body, o.sub);
    C.announce(title + ' ' + line);
  }
  C.showPauseCard = function () {
    overlay.innerHTML = ''; overlay.className = 'gq-overlay is-on';
    var card = mk('div', 'gq-card gq-card--pause', overlay); var body = mk('div', 'gq-card__body', card);
    mk('h2', 'gq-card__title', body, 'Paused');
    mk('p', 'gq-card__text', body, 'Take a breath. Ready when you are!');
    var b = mk('button', 'gq-btn gq-btn--primary', body, 'Keep going'); b.type = 'button';
    on(b, 'click', function (e) { e.stopPropagation(); api.resume(); });
  };

  /* ---------- pause / mode ---------- */
  function pause(why) {
    if (C.paused || C.done || C.destroyed) return; C.paused = true; C.pauseWhy = why || 'user';
    C.stopSpeech(); C.showPauseCard(); pauseBtn.setAttribute('aria-label', 'Resume');
    if (C.game && C.game.onPause) C.game.onPause();
  }
  function resume() {
    if (!C.paused || C.destroyed) return; C.paused = false; C.pauseWhy = '';
    if (!C.done) { overlay.className = 'gq-overlay'; overlay.innerHTML = ''; }
    pauseBtn.setAttribute('aria-label', 'Pause'); last = 0;
    if (C.game && C.game.onResume) C.game.onResume();
  }
  function setMode(m) {
    m = m === 'demo' ? 'demo' : 'play';
    if (m === C.mode || C.destroyed) return;
    C.mode = m; if (m === 'demo') { C.itemDemo = true; C.anyDemo = true; }
    root.classList.toggle('is-demo', m === 'demo');
    if (C.game && C.game.onMode) C.game.onMode(m);
    try { root.focus({ preventScroll: true }); } catch (e) { /* old browsers */ }
  }
  root.classList.toggle('is-demo', C.mode === 'demo');

  /* ---------- input ---------- */
  function keyAllowed(e) {
    var ae = document.activeElement;
    if (!ae || ae === document.body || ae === document.documentElement || root.contains(ae)) return true;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) || ae.isContentEditable) return false;
    if ((e.key === ' ' || e.key === 'Enter') && /^(BUTTON|A)$/.test(ae.tagName)) return false;
    var other = ae.closest && ae.closest('.gq-game'); if (other && other !== root) return false;
    return true;
  }
  on(window, 'keydown', function (e) {
    if (C.destroyed || e.metaKey || e.ctrlKey || e.altKey || !keyAllowed(e)) return;
    if (e.key === 'Escape' || e.key === 'Esc') { if (C.paused) resume(); else pause('user'); e.preventDefault(); return; }
    if (C.paused) { if (e.key === 'Enter' || e.key === ' ') { resume(); e.preventDefault(); } return; }
    if (C.done) return;
    if (C.mode === 'demo') { if (e.key.length === 1 || /^Arrow|Enter|Backspace/.test(e.key)) demoNag(); return; }
    if (C.game && C.game.onKey && C.game.onKey(e.key, e, true)) e.preventDefault();
  });
  on(window, 'keyup', function (e) {
    if (C.destroyed || C.paused || C.done || C.mode === 'demo') return;
    if (C.game && C.game.onKeyUp) C.game.onKeyUp(e.key, e);
  });
  function demoNag() {
    if (C.realT - demoNagAt < 3) return; demoNagAt = C.realT;
    C.toast('This is the demo. Press \u25B6 Play to take over!', 'info', 2200);
  }
  function pt(e) { var r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  var activePtr = null;
  on(canvas, 'pointerdown', function (e) {
    if (C.destroyed || C.paused || C.done) return;
    try { root.focus({ preventScroll: true }); } catch (er) { /* ignore */ }
    if (C.mode === 'demo') { demoNag(); return; }
    if (activePtr != null && activePtr !== e.pointerId) return;
    activePtr = e.pointerId; try { canvas.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    var p = pt(e); if (C.game && C.game.onPointer) C.game.onPointer('down', p.x, p.y, e); e.preventDefault();
  });
  on(canvas, 'pointermove', function (e) {
    if (C.destroyed || C.paused || C.mode === 'demo') return;
    var p = pt(e); if (C.game && C.game.onPointer) C.game.onPointer(activePtr === e.pointerId ? 'move' : 'hover', p.x, p.y, e);
  });
  function up(e) {
    if (activePtr !== e.pointerId) return; activePtr = null;
    if (C.destroyed || C.paused || C.mode === 'demo') { if (C.game && C.game.onPointer) C.game.onPointer('cancel', 0, 0, e); return; }
    var p = pt(e); if (C.game && C.game.onPointer) C.game.onPointer(e.type === 'pointercancel' ? 'cancel' : 'up', p.x, p.y, e);
  }
  on(canvas, 'pointerup', up); on(canvas, 'pointercancel', up);
  on(canvas, 'contextmenu', function (e) { e.preventDefault(); });
  on(pauseBtn, 'click', function (e) { e.stopPropagation(); if (C.paused) resume(); else pause('user'); });
  if (speakBtn) on(speakBtn, 'click', function (e) { e.stopPropagation(); C.sfx('tap'); if (C.game && C.game.onSpeak) C.game.onSpeak(); });
  on(document, 'visibilitychange', function () {
    if (document.hidden) pause('hidden');
    else if (C.paused && C.pauseWhy === 'hidden' && C.mode === 'demo') resume();
  });

  /* ---------- size ---------- */
  function measure() {
    var r = root.getBoundingClientRect();
    var W = Math.max(200, Math.round(r.width)), H = Math.max(200, Math.round(r.height));
    var dpr = clamp(window.devicePixelRatio || 1, 1, 2.5);
    if (W === C.W && H === C.H && dpr === C.dpr) return;
    C.W = W; C.H = H; C.dpr = dpr; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    C.phone = W < 600; titleEl.style.display = W < 560 ? 'none' : '';
    root.classList.toggle('gq-narrow', W < 600);
    if (C.game && C.game.layout) C.game.layout();
  }
  C.measure = measure;

  /* ---------- loop ---------- */
  function frame(ts) {
    if (C.destroyed) return; raf = requestAnimationFrame(frame);
    var dtR = last ? Math.min(0.1, Math.max(0, (ts - last) / 1000)) : 0.016; last = ts; C.realT += dtR;
    checkWaiters();
    if (toastUntil && C.realT > toastUntil) C.hideToast();
    if (!C.paused) {
      var dt = dtR * C.speed, n = Math.max(1, Math.ceil(dt / 0.034)), sd = dt / n;
      for (var i = 0; i < n && !C.destroyed; i++) {
        C.t += sd; runTasks(); if (C.destroyed) return;
        if (C.game && C.game.update) C.game.update(sd); updateParticles(sd);
      }
      C.shake = Math.max(0, C.shake - dt * 30);
    }
    if (C.destroyed) return;
    ctx.setTransform(C.dpr, 0, 0, C.dpr, 0, 0);
    if (C.shake > 0.1) ctx.translate(rand(-C.shake, C.shake), rand(-C.shake, C.shake));
    if (C.game && C.game.draw) C.game.draw(ctx);
  }

  var api = {
    setMode: setMode,
    getState: function () { return { mode: C.mode, index: Math.min(C.index, C.total), total: C.total, score: C.score, hearts: C.hearts, done: C.done }; },
    pause: function () { pause('api'); },
    resume: resume,
    destroy: function () {
      if (C.destroyed) return; C.destroyed = true; cancelAnimationFrame(raf); C.stopSpeech();
      tasks.length = 0; parts.length = 0; waiters.length = 0;
      for (var i = 0; i < listeners.length; i++) listeners[i][0].removeEventListener(listeners[i][1], listeners[i][2], listeners[i][3]);
      listeners.length = 0; if (ro) { ro.disconnect(); ro = null; }
      if (C.game && C.game.destroy) C.game.destroy();
      if (root.parentNode) root.parentNode.removeChild(root);
      C.game = null; imgs = {}; layers = {};
    }
  };
  if (opts.debug) api.debug = function () { return C.debug ? C.debug() : null; };
  C.api = api;
  C.start = function (game) {
    C.game = game; el.appendChild(root);
    canvas.style.position = 'absolute'; canvas.style.left = '0'; canvas.style.top = '0'; canvas.style.width = '100%'; canvas.style.height = '100%';
    if (window.getComputedStyle(root).position === 'static') { // games.css missing: keep a sane box
      root.style.position = 'relative'; root.style.display = 'block'; root.style.width = '100%'; root.style.height = 'min(70vh, 640px)'; root.style.overflow = 'hidden';
    }
    measure();
    if (typeof ResizeObserver === 'function') { ro = new ResizeObserver(function () { measure(); }); ro.observe(root); }
    else on(window, 'resize', measure);
    try { root.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    raf = requestAnimationFrame(frame);
    C.emitStart();
    if (game.begin) game.begin();
    if (!C.total) C.finish({ line: 'No items yet.' });
    return api;
  };
  return C;
}

/* ---- Goron Word Forge (grove: Rockling Word Forge) ---- */
var WF_PRE = { un: 'not', re: 'again', dis: 'not, opposite', pre: 'before', mis: 'wrongly', non: 'not', over: 'too much', under: 'too little',
  sub: 'under', 'in': 'not', im: 'not', il: 'not', ir: 'not', inter: 'between', trans: 'across', 'super': 'above', semi: 'half', anti: 'against',
  tele: 'far', bio: 'life', geo: 'earth', auto: 'self', micro: 'small', de: 'undo', ex: 'out', co: 'together', mid: 'middle', fore: 'before', out: 'more than' };
var WF_SUF = { ful: 'full of', less: 'without', ness: 'being', ment: 'act, result', able: 'can be', ible: 'can be', ly: 'in a way', er: 'more, one who',
  est: 'most', ed: 'in the past', ing: 'doing now', ion: 'act of', tion: 'act of', sion: 'act of', ous: 'full of', ive: 'likes to', ity: 'being',
  ize: 'make', ify: 'make', en: 'make', al: 'about', s: 'more than one', es: 'more than one', y: 'full of', ish: 'a bit', ward: 'toward',
  ship: 'being', hood: 'being', ist: 'one who', or: 'one who', ance: 'being', ence: 'being', ant: 'one who', ent: 'one who', ery: 'place of' };
var WF_CONF = { un: ['dis', 'non', 'in'], dis: ['un', 'mis'], re: ['pre', 'de'], pre: ['re', 'fore'], mis: ['dis', 'un'], 'in': ['un', 'im'], im: ['in', 'un'],
  il: ['ir', 'in'], ir: ['il', 'in'], non: ['un', 'dis'], over: ['under', 'out'], under: ['over', 'sub'], sub: ['super', 'under'], 'super': ['sub', 'over'],
  inter: ['trans', 'sub'], trans: ['inter', 'tele'], semi: ['micro', 'sub'], anti: ['non', 'dis'], tele: ['micro', 'auto'], auto: ['tele', 'bio'],
  ful: ['less', 'ly'], less: ['ful', 'ness'], ness: ['ment', 'less'], ment: ['ness', 'tion'], able: ['ible', 'ful'], ible: ['able', 'ive'], ly: ['ful', 'y'],
  er: ['est', 'or'], est: ['er', 'ist'], ed: ['ing', 's'], ing: ['ed', 'er'], tion: ['sion', 'ment'], sion: ['tion', 'ment'], ion: ['tion', 'ous'],
  ous: ['ful', 'ive'], ive: ['ous', 'able'], ity: ['ness', 'ment'], ize: ['ify', 'en'], ify: ['ize', 'en'], en: ['er', 'ize'], al: ['ful', 'ly'],
  s: ['es', 'ed'], es: ['s', 'ed'], y: ['ly', 'ful'] };
var WF_ROOTS = ['play', 'help', 'kind', 'care', 'hope', 'use', 'read', 'view', 'agree', 'move', 'fair', 'act', 'form', 'port', 'joy', 'pay',
  'paint', 'teach', 'fear', 'power', 'color', 'safe', 'build', 'rest', 'thank', 'cook', 'sleep', 'loud', 'bright', 'cover'];
var WF_CHANGE = { 'double': 'Double the last letter', 'drop-e': 'Drop the silent e', 'y-to-i': 'y changes to i', 'f-to-v': 'f changes to v',
  apostrophe: 'An apostrophe takes the place of missing letters', other: 'The spelling changes a little' };
var WF_HINTS = ['Check the meaning of each part.', 'Look for the golden ring \u2014 that part belongs!', "Here's how it goes. Watch!"];

function wfTypes(parts) {
  var n = parts.length, t = [], rootSeen = false;
  for (var i = 0; i < n; i++) {
    var p = String(parts[i]).toLowerCase();
    if (i === 0 && n > 1 && WF_PRE.hasOwnProperty(p)) t.push('prefix');
    else if (i > 0 && rootSeen && WF_SUF.hasOwnProperty(p)) t.push('suffix');
    else { t.push('root'); rootSeen = true; }
  }
  return t;
}
function wfDecoys(parts, types, count, feed) {
  var need = {}, out = [], i;
  parts.forEach(function (p) { need[String(p).toLowerCase()] = 1; });
  var feedRoots = [];
  (feed || []).forEach(function (it) {
    if (!it || !Array.isArray(it.parts)) return; var ty = wfTypes(it.parts);
    it.parts.forEach(function (p, j) { if (ty[j] === 'root') feedRoots.push(String(p).toLowerCase()); });
  });
  function ok2(x) { return x && !need[x] && out.indexOf(x) < 0; }
  var pools = parts.map(function (p, j) {
    p = String(p).toLowerCase(); var ty = types[j], pool = (WF_CONF[p] || []).slice();
    if (ty === 'prefix') pool = pool.concat(shuffle(Object.keys(WF_PRE).filter(function (k) { return k.length <= 5; })));
    else if (ty === 'suffix') pool = pool.concat(shuffle(Object.keys(WF_SUF).filter(function (k) { return k.length >= 2; })));
    else pool = shuffle(feedRoots.slice()).concat(shuffle(WF_ROOTS.slice()));
    return pool;
  });
  var guard = 0;
  while (out.length < count && guard++ < 200) {
    for (i = 0; i < pools.length && out.length < count; i++) {
      var pool = pools[i]; while (pool.length && !ok2(pool[0])) pool.shift();
      if (pool.length) out.push(pool.shift());
    }
    if (pools.every(function (p) { return !p.length; })) break;
  }
  var fb = shuffle(Object.keys(WF_SUF).concat(Object.keys(WF_PRE)));
  for (i = 0; out.length < count && i < fb.length; i++) if (ok2(fb[i])) out.push(fb[i]);
  return out;
}

function mountForge(el, opts) {
  var grove = opts && opts.skin === 'grove';
  var C = makeCore(el, opts, { id: 'forge', title: grove ? 'Rockling Word Forge' : 'Goron Word Forge', speakBtn: true,
    help: 'Build the word that matches the meaning. Drag or tap part stones into the slots, keys 1 to 9 pick stones, Enter forges, Backspace takes back.' });
  var L = C.level, P = { decoys: [2, 3, 4, 6, 7][L - 1], spoken: L <= 3 };
  var g = {};
  var item = null, parts = [], types = [], stones = [], slots = [], placed = [], tries = 0, showMeanings = false, hintStone = null;
  var phase = 'idle', locked = false, heat = 0, cool = 0, fuse = 0, hammer = null, result = null, resultT = 0, answerShown = false;
  var drag = null, cursor = { x: 0, y: 0, vis: false, press: 0, anim: null, busy: false };
  var cx = 0, top = 160, slotW = 160, slotH = 80, slotsY = 260, anvil = { x: 0, y: 0, w: 300, h: 100 }, trayTop = 380, trayBot = 560, stoneW = 140, stoneH = 64, cols = 4;
  var embers = 0;

  /* DOM */
  var card = mk('div', 'gq-meaning', C.root), cardTxt = mk('div', 'gq-meaning__txt', card);
  var cardK = mk('span', 'gq-meaning__k', cardTxt, 'Forge a word that means:'), cardM = mk('span', '', cardTxt, '');
  var forgeBtn = mk('button', 'gq-btn gq-btn--primary gq-forgebtn', C.root, 'Forge!'); forgeBtn.type = 'button';
  var srStones = mk('div', 'gq-sr gq-sr-stones', C.root);
  C.on(forgeBtn, 'click', function (e) { e.stopPropagation(); if (C.mode === 'play' && !C.paused) forge(); });

  /* ---------- layout ---------- */
  g.layout = function () {
    var W = C.W, H = C.H; cx = W / 2;
    top = card.offsetTop + card.offsetHeight + 8;
    if (!card.offsetHeight) top = 160;
    var n = Math.max(1, slots.length || 3);
    slotW = C.phone ? Math.min(124, (W - 28 - (n - 1) * 8) / n) : clamp(W * 0.15, 130, 200);
    slotH = C.phone ? 66 : 82;
    var labelH = 26;
    slotsY = top + labelH + slotH / 2 + 4;
    var totalW = n * slotW + (n - 1) * (C.phone ? 8 : 14);
    anvil.w = Math.min(W - 20, totalW + (C.phone ? 24 : 80)); anvil.h = C.phone ? 46 : 84;
    anvil.x = cx - anvil.w / 2; anvil.y = slotsY + slotH / 2 - 4;
    var btnInline = !C.phone && (cx + anvil.w / 2 + 200 < W);
    trayTop = anvil.y + anvil.h + (btnInline ? 22 : 74); trayBot = H - 34;
    var N = Math.max(1, stones.length || 6);
    cols = C.phone ? (N > 9 ? 4 : 3) : Math.min(5, Math.max(3, Math.ceil(N / 2)));
    var rowsN = Math.ceil(N / cols);
    stoneW = Math.min(C.phone ? 118 : 176, (W - 24) / cols - 12);
    stoneH = clamp((trayBot - trayTop) / rowsN - 10, 48, C.phone ? 66 : 76);
    if (btnInline) { forgeBtn.style.left = Math.round(cx + anvil.w / 2 + 100) + 'px'; forgeBtn.style.top = Math.round(slotsY) + 'px'; }
    else { forgeBtn.style.left = Math.round(cx) + 'px'; forgeBtn.style.top = Math.round(anvil.y + anvil.h + 36) + 'px'; }
    for (var i = 0; i < slots.length; i++) { var sp = slotPos(i); slots[i].x = sp.x; slots[i].y = sp.y; }
    stones.forEach(function (s, k) { var hp = homePos(k); s.hx = hp.x; s.hy = hp.y; if (s.state === 'tray' && phase === 'idle') { s.x = hp.x; s.y = hp.y; } });
  };
  function slotPos(i) {
    var n = slots.length, gap = C.phone ? 8 : 14, w = n * slotW + (n - 1) * gap;
    return { x: cx - w / 2 + i * (slotW + gap) + slotW / 2, y: slotsY };
  }
  function homePos(k) {
    var rowsN = Math.ceil(stones.length / cols), r = Math.floor(k / cols), c = k % cols;
    var inRow = Math.min(cols, stones.length - r * cols), rowW = inRow * stoneW + (inRow - 1) * 12;
    var gy = (trayBot - trayTop - rowsN * (stoneH + 10)) / 2;
    return { x: cx - rowW / 2 + c * (stoneW + 12) + stoneW / 2, y: trayTop + Math.max(0, gy) + r * (stoneH + 10) + stoneH / 2 + 4 };
  }

  /* ---------- item flow ---------- */
  function startItem() {
    item = C.items[C.index] || {};
    parts = (Array.isArray(item.parts) && item.parts.length ? item.parts : [String(item.w || '')]).map(function (p) { return String(p); });
    types = wfTypes(parts);
    slots = parts.map(function (p, i) { return { type: types[i], stone: null, x: 0, y: 0, shake: 0 }; });
    var dec = wfDecoys(parts, types, P.decoys, C.items);
    var texts = parts.map(function (p, i) { return { text: p, need: i }; }).concat(dec.map(function (d) { return { text: d, need: -1 }; }));
    shuffle(texts);
    stones = texts.map(function (t, k) {
      var low = t.text.toLowerCase();
      return { id: k, text: t.text, need: t.need, state: 'tray', slot: -1, x: 0, y: 0, hx: 0, hy: 0, pop: 0, key: k + 1,
        meaning: WF_PRE[low] && (t.need < 0 ? true : types[t.need] === 'prefix') ? WF_PRE[low] : (WF_SUF[low] || WF_PRE[low] || '') };
    });
    placed = []; tries = 0; showMeanings = false; hintStone = null; heat = 0; cool = 0; fuse = 0; hammer = null; result = null; answerShown = false; locked = false; drag = null;
    cardK.textContent = 'Forge a word that means:'; cardM.textContent = item.d || item.w || '';
    phase = 'idle'; g.layout();
    stones.forEach(function (s, k) { s.x = s.hx + rand(-30, 30); s.y = s.hy + 60; s.pop = 1 - k * 0.05; });
    phase = 'build';
    srStones.innerHTML = '';
    stones.forEach(function (s) { var e = mk('span', '', srStones, s.key + ': ' + s.text + '. '); e.setAttribute('data-key', String(s.key % 10)); e.setAttribute('data-text', s.text); });
    srStones.setAttribute('data-index', String(C.index));
    C.setProgress('Word ' + (C.index + 1) + ' of ' + C.total);
    C.announce('Forge a word that means: ' + (item.d || '') + '. ' + slots.length + ' slots.');
    updateBtn();
    if (P.spoken) C.after(0.4, function () { C.say([{ text: item.w }]); }, 'f');
    cursor.busy = false; C.cancel('ai');
  }
  g.onSpeak = function () { if (!item) return; if (P.spoken) C.say([{ text: item.w }]); else C.say([{ text: 'Forge a word that means: ' + (item.d || '') }]); };
  function updateBtn() {
    var full = phase === 'build' && slots.every(function (s) { return s.stone; });
    forgeBtn.classList.toggle('is-on', phase === 'build');
    forgeBtn.classList.toggle('is-ready', full && !locked);
    forgeBtn.disabled = locked || C.mode === 'demo';
  }
  function placeStone(s, si) {
    if (locked || phase !== 'build') return;
    if (si == null) { si = -1; for (var i = 0; i < slots.length; i++) if (!slots[i].stone) { si = i; break; } }
    if (si < 0) { C.toast('The slots are full. Tap a stone in a slot to take it back.', 'info', 1800); s.state = 'tray'; return; }
    var cur = slots[si].stone; if (cur && cur !== s) unplace(cur, true);
    if (s.slot >= 0) { slots[s.slot].stone = null; placed = placed.filter(function (x) { return x !== s; }); }
    slots[si].stone = s; s.slot = si; s.state = 'slot'; s.pop = 1; placed.push(s);
    C.sfx('select'); updateBtn();
    C.burst(slots[si].x, slots[si].y, 'spark', 6, { min: 40, max: 140, g: 200, colors: ['#ffcf7a', '#ff9f43', '#fff1c7'], lmin: 0.3, lmax: 0.6 });
  }
  function unplace(s, quiet) {
    if (s.slot >= 0) slots[s.slot].stone = null;
    s.slot = -1; s.state = 'tray'; placed = placed.filter(function (x) { return x !== s; });
    if (!quiet) C.sfx('back'); updateBtn();
  }
  function forge() {
    if (locked || phase !== 'build') return;
    if (!slots.every(function (s) { return s.stone; })) { C.toast('Fill every slot first!', 'info', 1500); return; }
    locked = true; updateBtn(); tries++; phase = 'forging'; heat = 0; cool = 0;
    var t = 0.35;
    for (var k = 0; k < 3; k++) (function (k) { C.after(t + k * 0.42, function () { strike(k); }, 'f'); })(k);
    C.after(t + 3 * 0.42 + 0.25, evaluate, 'f');
  }
  function strike(k) {
    hammer = { t: 0 }; C.sfx(k === 2 ? 'item' : 'tap'); C.addShake(4);
    slots.forEach(function (s) { C.burst(s.x, s.y - slotH * 0.25, 'spark', 9, { angle: -Math.PI / 2, spread: 1.3, min: 120, max: 340, g: 520, colors: ['#ffcf7a', '#ff9f43', '#ffe9b0', '#f46b2a'], lmin: 0.35, lmax: 0.75, smin: 3, smax: 5 }); });
  }
  function isRight() { for (var i = 0; i < slots.length; i++) { var st = slots[i].stone; if (!st || st.text.toLowerCase() !== parts[i].toLowerCase()) return false; } return true; }
  function evaluate() {
    if (isRight()) { success(); return; }
    phase = 'cool'; cool = 0.01; C.sfx('wrong');
    slots.forEach(function (s) { C.burst(s.x, s.y - 10, 'puff', 4, { angle: -Math.PI / 2, spread: 0.8, min: 20, max: 70, g: -40, colors: ['#bdb6aa', '#9d968a', '#d8d2c6'], smin: 8, smax: 14, lmin: 0.7, lmax: 1.1 }); });
    slots.forEach(function (s) { if (s.stone && s.stone.text.toLowerCase() !== parts[slots.indexOf(s)].toLowerCase()) s.shake = 1; });
    if (tries >= 3) {
      C.toast(WF_HINTS[2], 'wrong', 2200);
      C.after(1.0, function () { returnAll(); }, 'f');
      C.after(1.5, function () { answerShown = true; autoPlace(0); }, 'f');
      return;
    }
    if (tries === 1) { showMeanings = true; C.toast(WF_HINTS[0], 'wrong', 2400); }
    else {
      var cand = stones.filter(function (s) { return s.need >= 0; });
      var rootIdx = types.indexOf('root'); hintStone = cand.filter(function (s) { return s.need === rootIdx; })[0] || cand[0];
      C.toast(WF_HINTS[1], 'wrong', 2400);
    }
    C.after(1.0, function () { returnAll(); phase = 'build'; locked = false; cool = 0; heat = 0; updateBtn(); }, 'f');
  }
  function returnAll() { slots.forEach(function (s) { if (s.stone) unplace(s.stone, true); }); C.sfx('back'); }
  function autoPlace(i) {
    if (i >= slots.length) { phase = 'build'; locked = false; cool = 0; heat = 0; C.after(0.35, function () { locked = false; phase = 'build'; forgeAuto(); }, 'f'); return; }
    var st = stones.filter(function (s) { return s.state === 'tray' && s.text.toLowerCase() === parts[i].toLowerCase(); })[0];
    if (st) { locked = false; phase = 'build'; placeStone(st, i); locked = true; phase = 'cool'; }
    C.after(0.4, function () { autoPlace(i + 1); }, 'f');
  }
  function forgeAuto() { locked = false; phase = 'build'; forge(); tries = 3; }
  function success() {
    phase = 'fuse'; fuse = 0; var correct = !answerShown; praiseNow = pick(praise); updateBtn();
    var ev = { type: 'forge', w: item.w, correct: correct, tries: answerShown ? 3 : tries };
    C.emitResult(ev);
    if (correct) { C.score++; C.updateHud(); C.sfx('correct'); C.after(0.45, function () { C.rupeeBurst(cx, slotsY, 6); C.sfx('rupee'); }, 'f'); }
    else C.sfx('page');
    result = buildResult(); resultT = 0;
    C.announce((correct ? 'You forged it! ' : 'Now you know it! ') + parts.join(' plus ') + ' makes ' + item.w + '. ' + (result.rule || ''));
    C.after(0.6, function () { C.say([{ text: item.w }]); }, 'f');
    C.after(C.mode === 'demo' ? 3.6 : 4.4, nextItem, 'f');
  }
  function nextItem() {
    if (phase !== 'fuse') return; C.cancel('f'); C.cancel('ai'); cursor.busy = false; cursor.anim = null; cursor.grab = null;
    C.nextItem();
    if (C.index >= C.total) { phase = 'done'; C.index = C.total; updateBtn(); C.finish({ line: 'You forged ' + C.score + ' of ' + C.total + (C.total === 1 ? ' word!' : ' words!') }); return; }
    startItem();
  }
  function buildResult() {
    var w = String(item.w || ''), naive = parts.join(''), disp = '', map = [], i, j;
    for (i = 0; i < parts.length; i++) { if (i) disp += ' + '; for (j = 0; j < parts[i].length; j++) { map.push(disp.length); disp += parts[i][j]; } }
    var a = naive.toLowerCase(), b = w.toLowerCase(), pre = 0;
    while (pre < a.length && pre < b.length && a[pre] === b[pre]) pre++;
    var suf = 0; while (suf < a.length - pre && suf < b.length - pre && a[a.length - 1 - suf] === b[b.length - 1 - suf]) suf++;
    var oldHi = {}, newHi = {};
    if (a !== b) { for (i = pre; i < a.length - suf; i++) oldHi[map[i]] = 1; for (i = pre; i < b.length - suf; i++) newHi[i] = 1; }
    var ch = item.change && WF_CHANGE[item.change] ? WF_CHANGE[item.change] : (a !== b ? WF_CHANGE.other : '');
    return { disp: disp, oldHi: oldHi, word: w, newHi: newHi, rule: ch, changed: a !== b };
  }

  /* ---------- input ---------- */
  function stoneAt(x, y) {
    for (var i = stones.length - 1; i >= 0; i--) {
      var s = stones[i], w = s.state === 'slot' ? slotW - 10 : stoneW, h = s.state === 'slot' ? slotH - 14 : stoneH;
      if (Math.abs(x - s.x) < w / 2 + 6 && Math.abs(y - s.y) < h / 2 + 6) return s;
    }
    return null;
  }
  function slotAt(x, y) {
    for (var i = 0; i < slots.length; i++) if (Math.abs(x - slots[i].x) < slotW / 2 + 14 && Math.abs(y - slots[i].y) < slotH / 2 + 30) return i;
    return -1;
  }
  g.onPointer = function (type, x, y) {
    if (phase === 'fuse') { if (type === 'down' && resultT > 1.0) nextItem(); return; }
    if (phase !== 'build' || locked) { if (drag && type !== 'move') { drag.s.state = drag.s.slot >= 0 ? 'slot' : 'tray'; drag = null; } return; }
    if (type === 'down') {
      var s = stoneAt(x, y); if (!s) { var si = slotAt(x, y); if (si >= 0 && slots[si].stone) s = slots[si].stone; }
      if (s) { drag = { s: s, ox: s.x - x, oy: s.y - y, sx: x, sy: y, moved: false, from: s.state }; s.state = 'drag'; stones.splice(stones.indexOf(s), 1); stones.push(s); C.sfx('tap'); }
    } else if (type === 'move' && drag) {
      if (Math.hypot(x - drag.sx, y - drag.sy) > 8) drag.moved = true;
      drag.s.x = x + drag.ox; drag.s.y = y + drag.oy;
    } else if ((type === 'up' || type === 'cancel') && drag) {
      var d = drag, st = d.s; drag = null;
      if (type === 'cancel') { st.state = st.slot >= 0 ? 'slot' : 'tray'; return; }
      if (!d.moved) { if (d.from === 'slot') unplace(st); else { st.state = 'tray'; placeStone(st, null); } return; }
      var target = slotAt(x, y);
      if (target >= 0) { st.state = 'tray'; placeStone(st, target); }
      else if (st.slot >= 0) unplace(st); else st.state = 'tray';
    }
  };
  g.onKey = function (key) {
    if (phase === 'fuse') { if ((key === 'Enter' || key === ' ') && resultT > 1.0) nextItem(); return key === ' ' || key === 'Enter'; }
    if (phase !== 'build' || locked) return /^[0-9]$|Enter|Backspace| /.test(key);
    if (/^[0-9]$/.test(key)) {
      var n = key === '0' ? 10 : +key, s = stones.filter(function (x) { return x.key === n; })[0];
      if (s) { if (s.state === 'slot') unplace(s); else placeStone(s, null); }
      return true;
    }
    if (key === 'Backspace' || key === 'Delete') { var last = placed[placed.length - 1]; if (last) unplace(last); return true; }
    if (key === 'Enter' || key === ' ') { forge(); return true; }
    return false;
  };
  g.onMode = function (m) {
    C.cancel('ai'); cursor.busy = false; cursor.anim = null;
    if (cursor.grab) { var s = cursor.grab; cursor.grab = null; if (s.state === 'drag') s.state = s.slot >= 0 ? 'slot' : 'tray'; }
    if (drag) { drag.s.state = drag.s.slot >= 0 ? 'slot' : 'tray'; drag = null; }
    if (m === 'play') cursor.vis = false; else { cursor.vis = true; if (!cursor.x) { cursor.x = cx; cursor.y = C.H * 0.8; } }
    updateBtn();
  };

  /* ---------- demo ---------- */
  function moveCursor(x, y, dur, done) { cursor.vis = true; cursor.anim = { x0: cursor.x, y0: cursor.y, x1: x, y1: y, t: 0, dur: dur, done: done }; }
  function aiStep() {
    cursor.busy = true;
    for (var i = 0; i < slots.length; i++) {
      var st = slots[i].stone;
      if (st && st.text.toLowerCase() !== parts[i].toLowerCase()) {
        moveCursor(slots[i].x, slots[i].y, rand(0.45, 0.65), function () { cursor.press = 1; unplace(st); C.after(rand(0.25, 0.45), function () { cursor.busy = false; }, 'ai'); });
        return;
      }
    }
    for (var j = 0; j < slots.length; j++) {
      if (slots[j].stone) continue;
      var want = parts[j].toLowerCase(), s = stones.filter(function (x) { return x.state === 'tray' && x.text.toLowerCase() === want; })[0];
      if (!s) { cursor.busy = false; return; }
      (function (s, j) {
        moveCursor(s.x, s.y, rand(0.5, 0.8), function () {
          cursor.press = 1; s.state = 'drag'; cursor.grab = s; C.sfx('tap');
          C.after(0.15, function () {
            moveCursor(slots[j].x, slots[j].y, rand(0.45, 0.65), function () {
              cursor.grab = null; s.state = 'tray'; placeStone(s, j); C.after(rand(0.2, 0.45), function () { cursor.busy = false; }, 'ai');
            });
          }, 'ai');
        });
      })(s, j);
      return;
    }
    var bx = parseFloat(forgeBtn.style.left) || cx, by = parseFloat(forgeBtn.style.top) || slotsY;
    moveCursor(bx, by, rand(0.5, 0.7), function () { cursor.press = 1; forge(); C.after(0.3, function () { cursor.busy = false; }, 'ai'); });
  }

  /* ---------- update ---------- */
  g.update = function (dt) {
    stones.forEach(function (s) {
      if (s.state === 'drag') { if (cursor.grab === s) { s.x = cursor.x; s.y = cursor.y; } }
      else {
        var tx = s.state === 'slot' ? slots[s.slot].x : s.hx, ty = s.state === 'slot' ? slots[s.slot].y : s.hy, k = Math.min(1, dt * 14);
        s.x += (tx - s.x) * k; s.y += (ty - s.y) * k;
      }
      if (s.pop > 0) s.pop = Math.max(0, s.pop - dt * 3.5);
    });
    slots.forEach(function (s) { if (s.shake > 0) s.shake = Math.max(0, s.shake - dt * 1.8); });
    if (phase === 'forging') heat = Math.min(1, heat + dt * 2.5);
    else if (phase === 'cool') { heat = Math.max(0, heat - dt * 2); cool = Math.min(1, cool + dt * 2); }
    if (phase === 'fuse') { fuse = Math.min(1, fuse + dt * 2); resultT += dt; }
    if (hammer) { hammer.t += dt; if (hammer.t > 0.42) hammer = null; }
    if (cursor.anim) {
      var a = cursor.anim; a.t += dt; var k2 = easeInOut(a.t / a.dur);
      cursor.x = lerp(a.x0, a.x1, k2) + Math.sin(k2 * Math.PI) * 18; cursor.y = lerp(a.y0, a.y1, k2) - Math.sin(k2 * Math.PI) * 24;
      if (a.t >= a.dur) { cursor.anim = null; cursor.x = a.x1; cursor.y = a.y1; if (a.done) a.done(); }
    }
    if (cursor.press > 0) cursor.press = Math.max(0, cursor.press - dt * 4);
    if (C.mode === 'demo' && phase === 'build' && !locked && !cursor.busy && !cursor.anim) aiStep();
    embers += dt;
    if (Math.random() < dt * (C.reduced ? 2 : 6)) {
      C.particles.push({ kind: 'dot', x: rand(0, C.W), y: C.H + 4, vx: rand(-10, 10), vy: rand(-60, -30), g: -5, life: 0, max: rand(3, 6), size: rand(1, 2.4), rot: 0, vr: 0, color: pick(['#ffb347', '#ff8c3a', '#ffd27a']), drag: 1 });
    }
  };

  /* ---------- draw ---------- */
  function drawBg(ctx) {
    var im = C.bgImg(), lay = C.layer('bg', (ok(im) ? im.src : '-') + anvil.y + anvil.h, C.W, C.H, drawBgStatic);
    ctx.drawImage(lay, 0, 0, C.W, C.H);
    if (heat > 0) { var lg = ctx.createRadialGradient(cx, slotsY, 20, cx, slotsY, Math.max(C.W, C.H) * 0.5); lg.addColorStop(0, 'rgba(255,150,60,' + (heat * 0.14) + ')'); lg.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, C.W, C.H); }
  }
  function drawBgStatic(ctx) {
    var W = C.W, H = C.H;
    ctx.fillStyle = '#2a1810'; ctx.fillRect(0, 0, W, H);
    drawCover(ctx, C.bgImg(), W, H, 0.4);
    var vg = ctx.createLinearGradient(0, 0, 0, H); vg.addColorStop(0, 'rgba(20,10,4,.35)'); vg.addColorStop(0.45, 'rgba(20,10,4,.15)'); vg.addColorStop(1, 'rgba(20,10,4,.55)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    // stone floor + tray shelf
    var fy = anvil.y + anvil.h * 0.75;
    var fg = ctx.createLinearGradient(0, fy, 0, H); fg.addColorStop(0, '#5b4434'); fg.addColorStop(0.12, '#4a3628'); fg.addColorStop(1, '#2a1c12');
    ctx.fillStyle = fg; ctx.fillRect(0, fy, W, H - fy);
    ctx.strokeStyle = 'rgba(20,10,4,.35)'; ctx.lineWidth = 2;
    for (var r = 0, yy = fy + 26; yy < H; yy += 34, r++) {
      ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke();
      for (var xx = (r % 2) * 60; xx < W; xx += 120) { ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy + 34); ctx.stroke(); }
    }
    ctx.fillStyle = 'rgba(255,170,90,.10)'; ctx.fillRect(0, fy, W, 3);
    // warm firelight from the forge
    var lg = ctx.createRadialGradient(cx, slotsY, Math.max(0.01,20), cx, slotsY, Math.max(0.02,Math.max(W, H) * 0.6));
    lg.addColorStop(0, 'rgba(255,150,60,0.16)'); lg.addColorStop(1, 'rgba(255,150,60,0)');
    ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
  }
  function drawFurnace(ctx) {
    if (C.phone) return;
    var x = C.W - 120, y = anvil.y + anvil.h * 0.75, w = 170, h = 190; if (x + w / 2 > C.W + 40) return;
    var sg = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); sg.addColorStop(0, '#6e5a4a'); sg.addColorStop(1, '#3a2c22');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w / 2, y - h * 0.7); ctx.quadraticCurveTo(x, y - h * 1.15, x + w / 2, y - h * 0.7); ctx.lineTo(x + w / 2, y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(20,10,4,.4)'; ctx.lineWidth = 2; for (var i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2, y - i * h * 0.15); ctx.lineTo(x + w / 2, y - i * h * 0.15); ctx.stroke(); }
    var mw = w * 0.56, mh = h * 0.5, my = y - 10;
    ctx.fillStyle = '#1a0d06'; ctx.beginPath(); ctx.moveTo(x - mw / 2, my); ctx.lineTo(x - mw / 2, my - mh * 0.6); ctx.quadraticCurveTo(x, my - mh * 1.2, x + mw / 2, my - mh * 0.6); ctx.lineTo(x + mw / 2, my); ctx.closePath(); ctx.fill();
    for (var k = 0; k < 5; k++) {
      var fx = x + (k - 2) * mw * 0.16, fh = mh * (0.5 + 0.25 * Math.sin(C.t * 6 + k * 1.7)), fw = mw * 0.16;
      var fgr = ctx.createLinearGradient(0, my, 0, my - fh); fgr.addColorStop(0, '#ffd27a'); fgr.addColorStop(0.5, '#ff8c3a'); fgr.addColorStop(1, 'rgba(200,60,20,0)');
      ctx.fillStyle = fgr; ctx.beginPath(); ctx.moveTo(fx - fw, my); ctx.quadraticCurveTo(fx - fw * 0.8, my - fh * 0.6, fx + Math.sin(C.t * 4 + k) * fw * 0.3, my - fh); ctx.quadraticCurveTo(fx + fw * 0.8, my - fh * 0.6, fx + fw, my); ctx.closePath(); ctx.fill();
    }
  }
  function drawSmith(ctx) {
    var im = C.extraImg('smith'); if (!ok(im) || C.phone) return;
    var h = Math.min(220, anvil.h * 2.3), w = h * im.naturalWidth / im.naturalHeight;
    var x = anvil.x - w * 0.75, y = anvil.y + anvil.h * 0.75 - h; if (x < -w * 0.3) return;
    var bob = phase === 'fuse' && !answerShown ? -Math.abs(Math.sin(C.t * 8)) * 8 : 0;
    ctx.drawImage(im, x, y + bob, w, h);
  }
  function drawAnvil(ctx) {
    var a = anvil, x = a.x, y = a.y, w = a.w, h = a.h;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(cx, y + h * 0.95, w * 0.42, 10, 0, 0, 6.283); ctx.fill();
    var bg = ctx.createLinearGradient(0, y, 0, y + h); bg.addColorStop(0, '#5c6470'); bg.addColorStop(0.18, '#3a4048'); bg.addColorStop(1, '#1d2126');
    ctx.fillStyle = bg; ctx.beginPath();
    ctx.moveTo(x - 30, y); ctx.lineTo(x + w + 10, y); ctx.lineTo(x + w, y + h * 0.3); ctx.lineTo(x + w * 0.72, y + h * 0.42);
    ctx.lineTo(x + w * 0.78, y + h * 0.9); ctx.lineTo(x + w * 0.22, y + h * 0.9); ctx.lineTo(x + w * 0.28, y + h * 0.42);
    ctx.quadraticCurveTo(x + 10, y + h * 0.3, x - 30, y + 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,170,90,.55)'; ctx.fillRect(x - 24, y, w + 30, 3);
    ctx.fillStyle = 'rgba(255,200,150,.12)'; ctx.fillRect(x - 24, y + 3, w + 30, 6);
    ctx.restore();
  }
  function drawSlots(ctx) {
    slots.forEach(function (s, i) {
      var sx = s.x + (s.shake ? Math.sin(s.shake * 26) * 7 * s.shake : 0), sy = s.y, w = slotW, h = slotH;
      ctx.save();
      // label plaque
      var lbl = s.type === 'prefix' ? 'PREFIX' : s.type === 'suffix' ? 'SUFFIX' : 'ROOT';
      ctx.font = font(700, 20, FONT_T); var lw = ctx.measureText(lbl).width + 22;
      rrect(ctx, sx - lw / 2, sy - h / 2 - 28, lw, 26, 8); ctx.fillStyle = 'rgba(40,24,12,.88)'; ctx.fill(); ctx.strokeStyle = COL.gold7; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = COL.gold3; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(lbl, sx, sy - h / 2 - 14);
      // mould
      rrect(ctx, sx - w / 2, sy - h / 2, w, h, 12);
      var fg = ctx.createLinearGradient(0, sy - h / 2, 0, sy + h / 2); fg.addColorStop(0, '#4a4f56'); fg.addColorStop(1, '#22262b');
      ctx.fillStyle = fg; ctx.fill(); ctx.strokeStyle = '#15181c'; ctx.lineWidth = 2; ctx.stroke();
      rrect(ctx, sx - w / 2 + 7, sy - h / 2 + 7, w - 14, h - 14, 8);
      var hot = ctx.createRadialGradient(sx, sy, Math.max(0.01,4), sx, sy, Math.max(0.02,w * 0.6));
      var c1 = cool > 0 ? 'rgba(140,130,120,1)' : '#ffc46b', c2 = cool > 0 ? '#5c5650' : '#c2410c';
      hot.addColorStop(0, c1); hot.addColorStop(1, c2); ctx.fillStyle = hot; ctx.fill();
      ctx.strokeStyle = 'rgba(255,220,160,.5)'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.restore();
    });
  }
  function drawIngot(ctx, s, x, y, w, h, inSlot) {
    ctx.save(); ctx.translate(x, y); var sc = 1 + s.pop * 0.18 * Math.sin(s.pop * Math.PI); if (s.state === 'drag') sc *= 1.06; ctx.scale(sc, sc);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(3, h * 0.48, w * 0.46, 6, 0, 0, 6.283); ctx.fill();
    var tw = w * 0.86;
    ctx.beginPath(); ctx.moveTo(-tw / 2, -h / 2); ctx.lineTo(tw / 2, -h / 2); ctx.lineTo(w / 2, h / 2 - 4); ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - 4, h / 2);
    ctx.lineTo(-w / 2 + 4, h / 2); ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 4); ctx.closePath();
    var hk = inSlot ? heat : 0, ck = inSlot ? cool : 0;
    var gr = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
    if (ck > 0) { gr.addColorStop(0, '#a9a49a'); gr.addColorStop(1, '#5e5a54'); }
    else if (hk > 0.3) { gr.addColorStop(0, '#ffd08a'); gr.addColorStop(0.5, '#f08a3c'); gr.addColorStop(1, '#a8431a'); }
    else { gr.addColorStop(0, '#e2b06a'); gr.addColorStop(0.45, '#b9813f'); gr.addColorStop(1, '#7a4a22'); }
    ctx.fillStyle = gr; ctx.fill(); ctx.strokeStyle = 'rgba(50,25,8,.85)'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-tw / 2 + 4, -h / 2 + 3); ctx.lineTo(tw / 2 - 4, -h / 2 + 3); ctx.strokeStyle = 'rgba(255,240,205,.7)'; ctx.lineWidth = 2; ctx.stroke();
    var meaningOn = showMeanings && s.meaning && !inSlot && h >= 52;
    var fs = Math.min(h * (meaningOn ? 0.4 : 0.48), 34); ctx.font = font(900, fs, FONT_B);
    while (ctx.measureText(s.text).width > w - 22 && fs > 14) { fs -= 1; ctx.font = font(900, fs, FONT_B); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; var ty = meaningOn ? -h * 0.12 : 2;
    ctx.fillStyle = 'rgba(255,236,200,.55)'; ctx.fillText(s.text, 0, ty + 1.5);
    ctx.fillStyle = '#2b1606'; ctx.fillText(s.text, 0, ty);
    if (meaningOn) { ctx.font = font(800, Math.max(13, h * 0.22), FONT_B); ctx.fillStyle = '#3a1f0a'; var mt = s.meaning; while (ctx.measureText(mt).width > w - 12 && mt.length > 4) mt = mt.slice(0, -2); ctx.fillText(mt, 0, h * 0.27); }
    if (!inSlot && s.key <= 10 && !C.phone) {
      var bx = -w / 2 + 4, by = -h / 2 - 2;
      ctx.fillStyle = '#3e2716'; ctx.beginPath(); ctx.arc(bx, by, 12, 0, 6.283); ctx.fill(); ctx.strokeStyle = COL.gold5; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = COL.parch; ctx.font = font(800, 16, FONT_B); ctx.fillText(String(s.key % 10), bx, by + 1);
    }
    if (hintStone === s && !inSlot) {
      var p = 0.6 + 0.4 * Math.sin(C.t * 4); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(240,213,138,' + p + ')';
      rrect(ctx, -w / 2 - 7, -h / 2 - 7, w + 14, h + 14, 12); ctx.stroke();
    }
    ctx.restore();
  }
  function drawStones(ctx) {
    // tray shelf
    if (stones.length) {
      var ty0 = trayTop - 4, ty1 = trayBot + 4, tw = Math.min(C.W - 12, cols * (stoneW + 12) + 28);
      var wg = ctx.createLinearGradient(0, ty0, 0, ty1); wg.addColorStop(0, 'rgba(90,58,34,.82)'); wg.addColorStop(1, 'rgba(50,30,16,.86)');
      rrect(ctx, cx - tw / 2, ty0, tw, ty1 - ty0, 14); ctx.fillStyle = wg; ctx.fill(); ctx.strokeStyle = 'rgba(184,138,46,.7)'; ctx.lineWidth = 2; ctx.stroke();
    }
    var dragging = null;
    stones.forEach(function (s) {
      if (s.state === 'drag') { dragging = s; return; }
      if (phase === 'fuse' && s.state === 'slot') return;
      var inSlot = s.state === 'slot';
      drawIngot(ctx, s, s.x, s.y, inSlot ? slotW - 14 : stoneW, inSlot ? slotH - 16 : stoneH, inSlot);
    });
    if (dragging) drawIngot(ctx, dragging, dragging.x, dragging.y, stoneW, stoneH, false);
  }
  function drawHammer(ctx) {
    if (phase !== 'forging' && !hammer) return;
    var t = hammer ? hammer.t : 0.42, down = t < 0.1 ? t / 0.1 : 1 - clamp((t - 0.1) / 0.3, 0, 1);
    var ang = lerp(-1.0, 0.05, easeInOut(down));
    var px = cx + Math.min(260, anvil.w * 0.55), py = slotsY - slotH * 0.2;
    ctx.save(); ctx.translate(px, py); ctx.rotate(ang);
    var len = Math.min(260, anvil.w * 0.55);
    ctx.fillStyle = '#7a4a22'; rrect(ctx, -len, -6, len, 12, 5); ctx.fill(); ctx.strokeStyle = '#3e2716'; ctx.lineWidth = 1.5; ctx.stroke();
    var hg = ctx.createLinearGradient(0, -40, 0, 40); hg.addColorStop(0, '#9aa1a8'); hg.addColorStop(0.5, '#5c6470'); hg.addColorStop(1, '#2b3036');
    ctx.fillStyle = hg; rrect(ctx, -len - 30, -34, 50, 68, 8); ctx.fill(); ctx.strokeStyle = '#1d2126'; ctx.stroke();
    ctx.fillStyle = 'rgba(255,180,110,.6)'; ctx.fillRect(-len - 28, -32, 4, 64);
    ctx.restore();
  }
  function drawResult(ctx) {
    if (phase !== 'fuse' || !result) return;
    var k = easeOut(fuse), w = Math.min(C.W - 24, 680), h = Math.max(150, Math.min(C.phone ? 250 : 230, C.H - top - 20)), x = cx - w / 2, y = Math.max(top - 6, slotsY - h * 0.42);
    ctx.save(); ctx.globalAlpha = k; drawParchment(ctx, x, y, w, h, 16);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    var line = y + 34;
    ctx.fillStyle = answerShown ? '#8a5a10' : '#2f7a39'; ctx.font = font(800, C.phone ? 21 : 23, FONT_B);
    ctx.fillText(answerShown ? 'Now you know it!' : pick2(), cx, line);
    // step: parts with changes marked
    var fs1 = C.phone ? 24 : 30; ctx.font = font(800, fs1, FONT_B);
    while (ctx.measureText(result.disp).width > w - 40 && fs1 > 16) { fs1--; ctx.font = font(800, fs1, FONT_B); }
    var showHi = resultT > 0.7;
    drawMarked(ctx, result.disp, result.oldHi, cx, line + 42, showHi ? COL.amber : COL.ink7, COL.ink7, showHi && result.changed, true);
    var p2 = clamp((resultT - 1.0) / 0.4, 0, 1);
    if (p2 > 0) {
      ctx.globalAlpha = k * p2;
      ctx.fillStyle = COL.gold7; ctx.beginPath(); ctx.moveTo(cx - 3, line + 62); ctx.lineTo(cx + 3, line + 62); ctx.lineTo(cx + 3, line + 72); ctx.lineTo(cx + 9, line + 72); ctx.lineTo(cx, line + 82); ctx.lineTo(cx - 9, line + 72); ctx.lineTo(cx - 3, line + 72); ctx.closePath(); ctx.fill();
      var fs2 = C.phone ? 36 : 46; ctx.font = font(900, fs2, FONT_B);
      while (ctx.measureText(result.word).width > w - 40 && fs2 > 20) { fs2--; ctx.font = font(900, fs2, FONT_B); }
      drawMarked(ctx, result.word, result.newHi, cx, line + 72 + fs2 * 0.85, '#2f7a39', COL.ink, true, false);
      var ry = line + 72 + fs2 * 0.85 + 34;
      ctx.font = font(700, C.phone ? 20 : 21, FONT_B); ctx.fillStyle = COL.ink7;
      var txt = result.rule ? result.rule + (item.d ? ' \u2022 ' + item.d : '') : (item.d || '');
      var lines = wrapText(ctx, txt, w - 40);
      for (var i = 0; i < lines.length && i < 2; i++) ctx.fillText(lines[i], cx, ry + i * 25);
    }
    ctx.restore();
  }
  var praise = ['You forged it!', 'Strong work!', 'Perfect fit!', 'Hot and ready!'], praiseNow = praise[0];
  function pick2() { return praiseNow; }
  function drawMarked(ctx, text, hi, x, y, hiCol, col, under, fade) {
    var tw = ctx.measureText(text).width, sx = x - tw / 2;
    ctx.textAlign = 'left';
    for (var i = 0; i < text.length; i++) {
      var pre = ctx.measureText(text.slice(0, i)).width, cw = ctx.measureText(text[i]).width, on = hi[i];
      ctx.fillStyle = on ? hiCol : col; ctx.fillText(text[i], sx + pre, y);
      if (on && under) { ctx.fillStyle = hiCol; ctx.fillRect(sx + pre, y + 14, cw, 3); if (fade) { ctx.strokeStyle = hiCol; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(sx + pre - 1, y + 4); ctx.lineTo(sx + pre + cw + 1, y - 6); ctx.stroke(); } }
    }
    ctx.textAlign = 'center';
  }
  function drawCursor(ctx) {
    if (C.mode !== 'demo' || !cursor.vis) return;
    var x = cursor.x, y = cursor.y, s = 1 - cursor.press * 0.15;
    ctx.save(); ctx.translate(x + 6, y + 8); ctx.scale(s, s); ctx.rotate(-0.35);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(6, 30, 14, 6, 0, 0, 6.283); ctx.fill();
    var gg = ctx.createLinearGradient(-12, 0, 14, 0); gg.addColorStop(0, '#c98a4b'); gg.addColorStop(1, '#8a5a33');
    ctx.fillStyle = gg; ctx.strokeStyle = '#3e2716'; ctx.lineWidth = 2;
    rrect(ctx, -4, -26, 10, 30, 5); ctx.fill(); ctx.stroke();
    rrect(ctx, -12, -2, 28, 26, 9); ctx.fill(); ctx.stroke();
    rrect(ctx, 6, -8, 8, 14, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = COL.gold5; ctx.fillRect(-12, 18, 28, 5);
    ctx.restore();
  }
  g.draw = function (ctx) {
    drawBg(ctx); drawFurnace(ctx); drawSmith(ctx); drawAnvil(ctx); drawSlots(ctx); drawStones(ctx); drawHammer(ctx);
    C.drawParticles(); drawResult(ctx); drawCursor(ctx);
  };
  C.debug = function () {
    return { phase: phase, locked: locked, index: C.index, parts: parts.slice(), slots: slots.map(function (s) { return { x: s.x, y: s.y, text: s.stone ? s.stone.text : null }; }),
      stones: stones.map(function (s) { return { text: s.text, x: s.x, y: s.y, state: s.state, key: s.key }; }) };
  };
  g.toastTop = function () { return Math.max(70, C.H - 64); };
  g.begin = function () { if (!C.total) return; startItem(); if (C.mode === 'demo') g.onMode('demo'); };
  g.destroy = function () { stones = []; slots = []; };
  return C.start(g);
}

window.GQ = window.GQ || {}; window.GQ.games = window.GQ.games || {};
window.GQ.games.forge = {
  id: 'forge',
  title: function (skin) { return skin === 'grove' ? 'Rockling Word Forge' : 'Goron Word Forge'; },
  mount: function (el, opts) { return mountForge(el, opts || {}); }
};

})();

/* gauntlet.js */
/* Grammar & Spelling Quest — gauntlet.js (generated from src/ by build.mjs; plain ES2017, no modules) */
(function () {
'use strict';
/* ---- shared game core (inlined into each game file by build.mjs) ---- */
var FONT_T = "Cinzel, Georgia, 'Times New Roman', serif";
var FONT_B = "Nunito, system-ui, -apple-system, 'Segoe UI', sans-serif";
var COL = {
  ink: '#1b1a17', ink7: '#3a352c', parch: '#f6ecd2', parch2: '#eedfba', parch3: '#e3cf9f',
  gold7: '#9a7224', gold6: '#b88a2e', gold5: '#d4a73c', gold3: '#f0d58a', gold1: '#fbefc8',
  forest9: '#0f2a1d', forest7: '#1f4a2e', forest5: '#3f7a3a', correct: '#3f9b4a', amber: '#d9892b',
  wood8: '#3e2716', wood7: '#5a3a22', wood5: '#8a5a33', stone6: '#5c6470', stone3: '#b9bfc6'
};
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, t) { return a + (b - a) * t; }
function easeOut(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
function easeInOut(t) { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function easeBack(t) { t = clamp(t, 0, 1); var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
function rand(a, b) { return a + Math.random() * (b - a); }
function pick(a) { return a[(Math.random() * a.length) | 0]; }
function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0; var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function mk(tag, cls, parent, text) {
  var e = document.createElement(tag); if (cls) e.className = cls;
  if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e;
}
function rrect(ctx, x, y, w, h, r) {
  if (w < 0) { x += w; w = -w; } if (h < 0) { y += h; h = -h; }
  r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function font(w, px, fam) { return w + ' ' + Math.round(px) + 'px ' + fam; }
function wrapText(ctx, text, maxW) {
  var words = String(text).split(/\s+/), lines = [], cur = '';
  for (var i = 0; i < words.length; i++) {
    var t = cur ? cur + ' ' + words[i] : words[i];
    if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = words[i]; } else cur = t;
  }
  if (cur) lines.push(cur); return lines;
}
/* parchment panel with a gold double frame, painted look */
function drawParchment(ctx, x, y, w, h, r, alpha) {
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  rrect(ctx, x - 1, y + 4, w + 2, h + 4, r + 2); ctx.fillStyle = 'rgba(8,20,12,.22)'; ctx.fill();
  rrect(ctx, x, y + 2, w, h + 1, r); ctx.fillStyle = 'rgba(8,20,12,.25)'; ctx.fill();
  rrect(ctx, x, y, w, h, r); var g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#fbf3dc'); g.addColorStop(0.55, COL.parch); g.addColorStop(1, COL.parch3);
  ctx.fillStyle = g; ctx.fill();
  var rg = ctx.createRadialGradient(x + w / 2, y + h / 2, Math.max(0.01,Math.min(w, h) * 0.2), x + w / 2, y + h / 2, Math.max(0.02,Math.max(w, h) * 0.75));
  rg.addColorStop(0, 'rgba(255,255,255,0)'); rg.addColorStop(1, 'rgba(150,105,40,.22)');
  ctx.fillStyle = rg; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = COL.gold6; ctx.stroke();
  rrect(ctx, x + 5, y + 5, w - 10, h - 10, Math.max(2, r - 4)); ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(154,114,36,.7)'; ctx.stroke();
  ctx.restore();
}
function drawCover(ctx, img, W, H, focusY) {
  if (!img || !img.complete || !img.naturalWidth) return false;
  var iw = img.naturalWidth, ih = img.naturalHeight, s = Math.max(W / iw, H / ih);
  var dw = iw * s, dh = ih * s, fy = focusY == null ? 0.5 : focusY;
  ctx.drawImage(img, (W - dw) / 2, (H - dh) * fy, dw, dh); return true;
}
function ok(img) { return img && img.complete && img.naturalWidth > 0; }
function speakerIcon(parent) {
  var c = mk('canvas', 'gq-ico', parent); c.width = 56; c.height = 56; c.setAttribute('aria-hidden', 'true');
  var x = c.getContext('2d'); x.scale(2, 2); x.fillStyle = COL.ink7; x.strokeStyle = COL.ink7; x.lineCap = 'round';
  x.beginPath(); x.moveTo(4, 11); x.lineTo(9, 11); x.lineTo(15, 6); x.lineTo(15, 22); x.lineTo(9, 17); x.lineTo(4, 17); x.closePath(); x.fill();
  x.lineWidth = 2.2; x.beginPath(); x.arc(15, 14, 5, -0.9, 0.9); x.stroke(); x.beginPath(); x.arc(15, 14, 9.5, -0.9, 0.9); x.stroke();
  return c;
}

function makeCore(el, opts, cfg) {
  opts = opts || {};
  var C = {};
  C.id = cfg.id; C.opts = opts;
  C.mode = opts.mode === 'demo' ? 'demo' : 'play';
  C.level = clamp(Math.round(+opts.level || 1), 1, 5);
  C.items = Array.isArray(opts.items) ? opts.items.slice() : [];
  C.skin = opts.skin === 'grove' ? 'grove' : 'hyrule';
  C.art = opts.art || {};
  C.speed = (+opts.speed > 0) ? +opts.speed : 1;
  C.reduced = !!opts.reducedMotion;
  C.total = C.items.length; C.index = 0; C.score = 0; C.hearts = 3; C.done = false;
  C.itemDemo = C.mode === 'demo'; C.anyDemo = C.itemDemo;
  C.t = 0; C.realT = 0; C.paused = false; C.pauseWhy = ''; C.destroyed = false;
  C.W = 300; C.H = 200; C.dpr = 1; C.shake = 0; C.game = null;
  var tasks = [], listeners = [], parts = [], raf = 0, last = 0, ro = null, speakTok = 0, toastUntil = 0, demoNagAt = -99;
  C.words = C.skin === 'grove' ? { cur: 'gem', curs: 'gems' } : { cur: 'rupee', curs: 'rupees' };

  /* ---------- DOM ---------- */
  var root = mk('div', 'gq-game gq-' + cfg.id + (C.reduced ? ' gq-reduced' : ''));
  root.tabIndex = 0; root.setAttribute('role', 'application');
  root.setAttribute('aria-label', cfg.title + (cfg.help ? '. ' + cfg.help : ''));
  var canvas = mk('canvas', 'gq-canvas', root); canvas.setAttribute('aria-hidden', 'true');
  var ctx = canvas.getContext('2d');
  var hud = mk('div', 'gq-hud', root);
  var hl = mk('div', 'gq-hud__l', hud);
  var titleEl = mk('span', 'gq-chip gq-chip--title', hl, cfg.title);
  var progEl = mk('span', 'gq-chip gq-chip--prog', hl, '');
  var hr = mk('div', 'gq-hud__r', hud);
  var scoreEl = mk('span', 'gq-chip gq-chip--score', hr);
  scoreEl.setAttribute('aria-label', C.words.curs);
  if (C.art.rupee) { var ri = mk('img', 'gq-chip__img', scoreEl); ri.alt = ''; ri.src = C.art.rupee; ri.draggable = false; }
  else mk('span', 'gq-gem', scoreEl);
  var scoreNum = mk('span', 'gq-chip__num', scoreEl, '0');
  var heartsEl = null;
  if (cfg.hearts) { heartsEl = mk('span', 'gq-chip gq-chip--hearts', hr); heartsEl.setAttribute('aria-label', 'hearts'); }
  var speakBtn = null;
  if (cfg.speakBtn) {
    speakBtn = mk('button', 'gq-btn gq-btn--icon gq-speak', hr); speakBtn.type = 'button';
    speakBtn.setAttribute('aria-label', 'Hear it again'); speakBtn.title = 'Hear it again'; speakerIcon(speakBtn);
  }
  var pauseBtn = mk('button', 'gq-btn gq-btn--icon gq-pausebtn', hr); pauseBtn.type = 'button';
  pauseBtn.setAttribute('aria-label', 'Pause'); pauseBtn.title = 'Pause (Esc)'; mk('span', 'gq-pauseico', pauseBtn);
  var ribbon = mk('div', 'gq-ribbon', root, 'DEMO');
  var toastEl = mk('div', 'gq-toast', root); toastEl.setAttribute('aria-live', 'polite');
  var sr = mk('div', 'gq-sr', root); sr.setAttribute('aria-live', 'polite');
  var overlay = mk('div', 'gq-overlay', root);
  C.root = root; C.canvas = canvas; C.ctx = ctx; C.hud = hud; C.sr = sr; C.speakBtn = speakBtn; C.overlay = overlay;
  if (C.W < 520) titleEl.style.display = 'none';

  /* ---------- images ---------- */
  var imgs = {};
  C.img = function (key, url) {
    if (!url) return null;
    var k = key + '|' + url; if (imgs[k]) return imgs[k];
    var im = new Image(); im.decoding = 'async'; im.src = url; imgs[k] = im; return im;
  };
  C.artImg = function (name) { return C.img(name, C.art[name]); };
  C.extraImg = function (name) { return C.img('x_' + name, C.art.extra && C.art.extra[name]); };
  C.bgImg = function () {
    var tall = C.H > C.W * 1.05;
    return (tall && C.art.bgTall) ? C.img('bgTall', C.art.bgTall) : C.img('bg', C.art.bg || C.art.bgTall);
  };

  /* ---------- listeners ---------- */
  function on(t, type, fn, o) { t.addEventListener(type, fn, o || false); listeners.push([t, type, fn, o || false]); }
  C.on = on;

  /* ---------- scheduler in game time (respects speed + pause) ---------- */
  C.after = function (sec, fn, tag) { var tk = { at: C.t + Math.max(0, sec), fn: fn, tag: tag || '' }; tasks.push(tk); return tk; };
  C.cancel = function (tag) { for (var i = tasks.length - 1; i >= 0; i--) if (tasks[i] === tag || tasks[i].tag === tag) tasks.splice(i, 1); };
  function runTasks() {
    for (var i = 0; i < tasks.length; i++) {
      var tk = tasks[i];
      if (tk.at <= C.t) { tasks.splice(i, 1); i--; tk.fn(); if (C.destroyed) return; }
    }
  }

  /* ---------- particles ---------- */
  C.particles = parts;
  C.burst = function (x, y, kind, n, o) {
    o = o || {}; var slow = C.reduced ? 0.55 : 1;
    if (C.reduced) n = Math.ceil(n * 0.6);
    for (var i = 0; i < n; i++) {
      var a = o.angle != null ? o.angle + rand(-(o.spread || 0.6), o.spread || 0.6) : rand(0, Math.PI * 2);
      var sp = rand(o.min || 80, o.max || 260) * slow * (o.scale || 1);
      parts.push({
        kind: kind, x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: o.g != null ? o.g : 300,
        life: 0, max: rand(o.lmin || 0.5, o.lmax || 1.0) / slow, size: rand(o.smin || 3, o.smax || 6) * (o.scale || 1),
        rot: rand(0, 6.28), vr: rand(-6, 6), color: o.colors ? pick(o.colors) : '#f6d36b', img: o.img || null,
        tx: o.tx, ty: o.ty, drag: o.drag || 0.9, onArrive: o.onArrive
      });
    }
  };
  /* currency burst that flies to the score chip */
  C.rupeeBurst = function (x, y, n) {
    var r = scoreEl.getBoundingClientRect(), cr = canvas.getBoundingClientRect();
    var tx = r.left - cr.left + 22, ty = r.top - cr.top + r.height / 2;
    var im = C.artImg('rupee'); n = n || 7; var first = true;
    C.burst(x, y, 'rupee', n, { min: 160, max: 340, g: 260, lmin: 1.3, lmax: 1.6, smin: 26, smax: 34, img: ok(im) ? im : null,
      colors: ['#3fae5a', '#4fbf6a'], tx: tx, ty: ty, scale: Math.max(0.7, Math.min(1.2, C.W / 900)),
      onArrive: function () { if (first) { first = false; bumpScore(); } } });
    C.burst(x, y, 'spark', 14, { min: 60, max: 220, g: 120, colors: ['#ffe39a', '#f4c35a', '#fff4d0'], lmin: 0.4, lmax: 0.8 });
  };
  function bumpScore() { scoreEl.classList.remove('gq-bump'); void scoreEl.offsetWidth; scoreEl.classList.add('gq-bump'); }
  function updateParticles(dt) {
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i]; p.life += dt;
      if (p.tx != null && p.life > 0.45) {
        var k = clamp((p.life - 0.45) / (p.max - 0.45), 0, 1), e = k * k;
        p.x = lerp(p.x, p.tx, e * 0.35 + 0.02); p.y = lerp(p.y, p.ty, e * 0.35 + 0.02);
        if (Math.abs(p.x - p.tx) < 8 && Math.abs(p.y - p.ty) < 8) { p.life = p.max; if (p.onArrive) p.onArrive(); }
      } else {
        p.vy += p.g * dt; var d = Math.pow(p.drag, dt * 6); p.vx *= d; p.vy *= d; p.x += p.vx * dt; p.y += p.vy * dt;
      }
      p.rot += p.vr * dt;
      if (p.life >= p.max) { if (p.tx != null && p.onArrive) p.onArrive(); parts.splice(i, 1); }
    }
  }
  function drawParticles() {
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i], a = 1 - p.life / p.max; ctx.save();
      if (p.kind === 'spark') {
        ctx.globalAlpha = clamp(a * 1.4, 0, 1); ctx.strokeStyle = p.color; ctx.lineWidth = Math.max(1.5, p.size * 0.5); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03); ctx.stroke();
      } else if (p.kind === 'puff') {
        ctx.globalAlpha = a * 0.45; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1.6 - a), 0, 6.283); ctx.fill();
      } else if (p.kind === 'leaf') {
        ctx.globalAlpha = clamp(a * 2, 0, 0.9); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, 6.283); ctx.fill();
      } else if (p.kind === 'rupee') {
        ctx.globalAlpha = clamp(a * 3, 0, 1); ctx.translate(p.x, p.y); ctx.rotate(Math.sin(p.rot) * 0.4);
        if (p.img) ctx.drawImage(p.img, -p.size / 2, -p.size / 2, p.size, p.size);
        else { ctx.fillStyle = p.color; ctx.beginPath(); ctx.moveTo(0, -p.size / 2); ctx.lineTo(p.size * 0.3, -p.size * 0.2); ctx.lineTo(p.size * 0.3, p.size * 0.2); ctx.lineTo(0, p.size / 2); ctx.lineTo(-p.size * 0.3, p.size * 0.2); ctx.lineTo(-p.size * 0.3, -p.size * 0.2); ctx.closePath(); ctx.fill(); }
      } else { /* dot */
        ctx.globalAlpha = a; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 6.283); ctx.fill();
      }
      ctx.restore();
    }
  }
  C.drawParticles = drawParticles;
  /* static layers rendered once per size into an offscreen canvas (cheap redraw every frame) */
  var layers = {};
  C.layer = function (name, key, w, h, fn) {
    var L = layers[name]; key = key + '|' + w + 'x' + h + '@' + C.dpr;
    if (!L || L.key !== key) {
      var c = L ? L.c : document.createElement('canvas'); c.width = Math.max(1, Math.round(w * C.dpr)); c.height = Math.max(1, Math.round(h * C.dpr));
      var x = c.getContext('2d'); x.setTransform(C.dpr, 0, 0, C.dpr, 0, 0); fn(x, w, h); L = layers[name] = { c: c, key: key };
    }
    return L.c;
  };
  C.addShake = function (amt) { if (!C.reduced) C.shake = Math.max(C.shake, amt); };

  /* ---------- feedback ---------- */
  C.sfx = function (name) { try { if (typeof opts.sfx === 'function') opts.sfx(name); } catch (e) { /* host sfx is optional */ } };
  function speakOne(text, o) {
    return new Promise(function (res) {
      var done = false; function fin() { if (!done) { done = true; res(); } }
      var limit = Math.min(9, 1.2 + String(text).length * 0.09); var startedAt = C.realT;
      var w = { check: function () { return done || C.destroyed || C.realT - startedAt > limit; } };
      waiters.push({ w: w, fin: fin });
      try {
        var p = typeof opts.speak === 'function' ? opts.speak(text, o || {}) : null;
        if (p && typeof p.then === 'function') p.then(fin, fin); else fin();
      } catch (e) { fin(); }
    });
  }
  var waiters = [];
  function checkWaiters() { for (var i = waiters.length - 1; i >= 0; i--) { if (waiters[i].w.check()) { var f = waiters[i].fin; waiters.splice(i, 1); f(); } } }
  /* speak a sequence; a newer say() cancels the rest of an older one */
  C.say = function (list, gapMs) {
    var tok = ++speakTok, i = 0;
    function next() {
      if (tok !== speakTok || C.destroyed || i >= list.length) return;
      var it = list[i++]; speakOne(it.text, it.opts).then(function () { if (tok === speakTok && !C.destroyed) next(); });
    }
    next();
  };
  C.stopSpeech = function () { speakTok++; };
  C.toast = function (text, kind, ms) {
    if (C.game && C.game.toastTop) toastEl.style.top = Math.round(C.game.toastTop()) + 'px';
    toastEl.textContent = text; toastEl.className = 'gq-toast is-on' + (kind ? ' gq-toast--' + kind : '');
    toastUntil = C.realT + (ms || 1800) / 1000; sr.textContent = text;
  };
  C.hideToast = function () { toastUntil = 0; toastEl.className = 'gq-toast'; };
  C.announce = function (t) { sr.textContent = t; };

  /* ---------- HUD ---------- */
  C.setProgress = function (label) { progEl.textContent = label; };
  C.updateHud = function () {
    scoreNum.textContent = String(C.score);
    if (heartsEl) {
      heartsEl.innerHTML = '';
      for (var i = 0; i < 3; i++) {
        var hcls = 'gq-heart' + (i < C.hearts ? '' : ' is-empty');
        if (C.art.heart) { var im = mk('img', hcls + ' gq-heart--img', heartsEl); im.alt = ''; im.src = C.art.heart; im.draggable = false; }
        else mk('span', hcls, heartsEl);
      }
    }
  };
  C.updateHud();

  /* ---------- events ---------- */
  function emit(ev) {
    if (typeof opts.onEvent !== 'function') return;
    try { opts.onEvent(ev); } catch (e) { if (window.console) console.warn('[gq] onEvent handler threw', e); }
  }
  C.emitStart = function () { emit({ type: 'start', game: cfg.id, total: C.total, level: C.level, demo: C.mode === 'demo' }); };
  /* a result counts as demo if any part of that item was played by the demo */
  C.emitResult = function (ev) { ev.demo = C.mode === 'demo' || C.itemDemo; emit(ev); };
  C.nextItem = function () { C.index++; C.itemDemo = C.mode === 'demo'; };
  C.stars = function () { var r = C.total ? C.score / C.total : 0; return r >= 0.85 ? 3 : r >= 0.5 ? 2 : 1; };
  C.finish = function (o) {
    if (C.done) return; o = o || {};
    C.done = true;
    var stars = C.stars();
    emit({ type: 'finish', score: C.score, total: C.total, stars: stars, demo: C.mode === 'demo' || C.anyDemo });
    C.sfx(o.kindEnd ? 'page' : 'levelup');
    showFinish(stars, o);
  };
  function starRow(parent, n) {
    var row = mk('div', 'gq-stars', parent); row.setAttribute('aria-label', n + ' of 3 stars');
    for (var i = 0; i < 3; i++) { var s = mk('span', 'gq-star' + (i < n ? ' is-on' : ''), row); s.style.animationDelay = (0.25 + i * 0.22) + 's'; }
  }
  function showFinish(stars, o) {
    overlay.innerHTML = ''; overlay.className = 'gq-overlay is-on';
    var card = mk('div', 'gq-card gq-card--finish', overlay);
    var img = C.art.heroCheer || C.art.hero;
    if (img) { var im = mk('img', 'gq-card__hero', card); im.alt = ''; im.src = img; im.draggable = false; }
    var body = mk('div', 'gq-card__body', card);
    var title = o.kindEnd ? 'Great try!' : C.mode === 'demo' ? 'Demo complete' : stars === 3 ? 'Amazing!' : stars === 2 ? 'Well done!' : 'Nice work!';
    mk('h2', 'gq-card__title', body, title);
    starRow(body, stars);
    var line = o.kindEnd ? "Great try! Let's practice and run again." : (o.line || ('You got ' + C.score + ' of ' + C.total + '.'));
    mk('p', 'gq-card__text', body, line);
    if (!o.kindEnd && o.sub) mk('p', 'gq-card__sub', body, o.sub);
    C.announce(title + ' ' + line);
  }
  C.showPauseCard = function () {
    overlay.innerHTML = ''; overlay.className = 'gq-overlay is-on';
    var card = mk('div', 'gq-card gq-card--pause', overlay); var body = mk('div', 'gq-card__body', card);
    mk('h2', 'gq-card__title', body, 'Paused');
    mk('p', 'gq-card__text', body, 'Take a breath. Ready when you are!');
    var b = mk('button', 'gq-btn gq-btn--primary', body, 'Keep going'); b.type = 'button';
    on(b, 'click', function (e) { e.stopPropagation(); api.resume(); });
  };

  /* ---------- pause / mode ---------- */
  function pause(why) {
    if (C.paused || C.done || C.destroyed) return; C.paused = true; C.pauseWhy = why || 'user';
    C.stopSpeech(); C.showPauseCard(); pauseBtn.setAttribute('aria-label', 'Resume');
    if (C.game && C.game.onPause) C.game.onPause();
  }
  function resume() {
    if (!C.paused || C.destroyed) return; C.paused = false; C.pauseWhy = '';
    if (!C.done) { overlay.className = 'gq-overlay'; overlay.innerHTML = ''; }
    pauseBtn.setAttribute('aria-label', 'Pause'); last = 0;
    if (C.game && C.game.onResume) C.game.onResume();
  }
  function setMode(m) {
    m = m === 'demo' ? 'demo' : 'play';
    if (m === C.mode || C.destroyed) return;
    C.mode = m; if (m === 'demo') { C.itemDemo = true; C.anyDemo = true; }
    root.classList.toggle('is-demo', m === 'demo');
    if (C.game && C.game.onMode) C.game.onMode(m);
    try { root.focus({ preventScroll: true }); } catch (e) { /* old browsers */ }
  }
  root.classList.toggle('is-demo', C.mode === 'demo');

  /* ---------- input ---------- */
  function keyAllowed(e) {
    var ae = document.activeElement;
    if (!ae || ae === document.body || ae === document.documentElement || root.contains(ae)) return true;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) || ae.isContentEditable) return false;
    if ((e.key === ' ' || e.key === 'Enter') && /^(BUTTON|A)$/.test(ae.tagName)) return false;
    var other = ae.closest && ae.closest('.gq-game'); if (other && other !== root) return false;
    return true;
  }
  on(window, 'keydown', function (e) {
    if (C.destroyed || e.metaKey || e.ctrlKey || e.altKey || !keyAllowed(e)) return;
    if (e.key === 'Escape' || e.key === 'Esc') { if (C.paused) resume(); else pause('user'); e.preventDefault(); return; }
    if (C.paused) { if (e.key === 'Enter' || e.key === ' ') { resume(); e.preventDefault(); } return; }
    if (C.done) return;
    if (C.mode === 'demo') { if (e.key.length === 1 || /^Arrow|Enter|Backspace/.test(e.key)) demoNag(); return; }
    if (C.game && C.game.onKey && C.game.onKey(e.key, e, true)) e.preventDefault();
  });
  on(window, 'keyup', function (e) {
    if (C.destroyed || C.paused || C.done || C.mode === 'demo') return;
    if (C.game && C.game.onKeyUp) C.game.onKeyUp(e.key, e);
  });
  function demoNag() {
    if (C.realT - demoNagAt < 3) return; demoNagAt = C.realT;
    C.toast('This is the demo. Press \u25B6 Play to take over!', 'info', 2200);
  }
  function pt(e) { var r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  var activePtr = null;
  on(canvas, 'pointerdown', function (e) {
    if (C.destroyed || C.paused || C.done) return;
    try { root.focus({ preventScroll: true }); } catch (er) { /* ignore */ }
    if (C.mode === 'demo') { demoNag(); return; }
    if (activePtr != null && activePtr !== e.pointerId) return;
    activePtr = e.pointerId; try { canvas.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    var p = pt(e); if (C.game && C.game.onPointer) C.game.onPointer('down', p.x, p.y, e); e.preventDefault();
  });
  on(canvas, 'pointermove', function (e) {
    if (C.destroyed || C.paused || C.mode === 'demo') return;
    var p = pt(e); if (C.game && C.game.onPointer) C.game.onPointer(activePtr === e.pointerId ? 'move' : 'hover', p.x, p.y, e);
  });
  function up(e) {
    if (activePtr !== e.pointerId) return; activePtr = null;
    if (C.destroyed || C.paused || C.mode === 'demo') { if (C.game && C.game.onPointer) C.game.onPointer('cancel', 0, 0, e); return; }
    var p = pt(e); if (C.game && C.game.onPointer) C.game.onPointer(e.type === 'pointercancel' ? 'cancel' : 'up', p.x, p.y, e);
  }
  on(canvas, 'pointerup', up); on(canvas, 'pointercancel', up);
  on(canvas, 'contextmenu', function (e) { e.preventDefault(); });
  on(pauseBtn, 'click', function (e) { e.stopPropagation(); if (C.paused) resume(); else pause('user'); });
  if (speakBtn) on(speakBtn, 'click', function (e) { e.stopPropagation(); C.sfx('tap'); if (C.game && C.game.onSpeak) C.game.onSpeak(); });
  on(document, 'visibilitychange', function () {
    if (document.hidden) pause('hidden');
    else if (C.paused && C.pauseWhy === 'hidden' && C.mode === 'demo') resume();
  });

  /* ---------- size ---------- */
  function measure() {
    var r = root.getBoundingClientRect();
    var W = Math.max(200, Math.round(r.width)), H = Math.max(200, Math.round(r.height));
    var dpr = clamp(window.devicePixelRatio || 1, 1, 2.5);
    if (W === C.W && H === C.H && dpr === C.dpr) return;
    C.W = W; C.H = H; C.dpr = dpr; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    C.phone = W < 600; titleEl.style.display = W < 560 ? 'none' : '';
    root.classList.toggle('gq-narrow', W < 600);
    if (C.game && C.game.layout) C.game.layout();
  }
  C.measure = measure;

  /* ---------- loop ---------- */
  function frame(ts) {
    if (C.destroyed) return; raf = requestAnimationFrame(frame);
    var dtR = last ? Math.min(0.1, Math.max(0, (ts - last) / 1000)) : 0.016; last = ts; C.realT += dtR;
    checkWaiters();
    if (toastUntil && C.realT > toastUntil) C.hideToast();
    if (!C.paused) {
      var dt = dtR * C.speed, n = Math.max(1, Math.ceil(dt / 0.034)), sd = dt / n;
      for (var i = 0; i < n && !C.destroyed; i++) {
        C.t += sd; runTasks(); if (C.destroyed) return;
        if (C.game && C.game.update) C.game.update(sd); updateParticles(sd);
      }
      C.shake = Math.max(0, C.shake - dt * 30);
    }
    if (C.destroyed) return;
    ctx.setTransform(C.dpr, 0, 0, C.dpr, 0, 0);
    if (C.shake > 0.1) ctx.translate(rand(-C.shake, C.shake), rand(-C.shake, C.shake));
    if (C.game && C.game.draw) C.game.draw(ctx);
  }

  var api = {
    setMode: setMode,
    getState: function () { return { mode: C.mode, index: Math.min(C.index, C.total), total: C.total, score: C.score, hearts: C.hearts, done: C.done }; },
    pause: function () { pause('api'); },
    resume: resume,
    destroy: function () {
      if (C.destroyed) return; C.destroyed = true; cancelAnimationFrame(raf); C.stopSpeech();
      tasks.length = 0; parts.length = 0; waiters.length = 0;
      for (var i = 0; i < listeners.length; i++) listeners[i][0].removeEventListener(listeners[i][1], listeners[i][2], listeners[i][3]);
      listeners.length = 0; if (ro) { ro.disconnect(); ro = null; }
      if (C.game && C.game.destroy) C.game.destroy();
      if (root.parentNode) root.parentNode.removeChild(root);
      C.game = null; imgs = {}; layers = {};
    }
  };
  if (opts.debug) api.debug = function () { return C.debug ? C.debug() : null; };
  C.api = api;
  C.start = function (game) {
    C.game = game; el.appendChild(root);
    canvas.style.position = 'absolute'; canvas.style.left = '0'; canvas.style.top = '0'; canvas.style.width = '100%'; canvas.style.height = '100%';
    if (window.getComputedStyle(root).position === 'static') { // games.css missing: keep a sane box
      root.style.position = 'relative'; root.style.display = 'block'; root.style.width = '100%'; root.style.height = 'min(70vh, 640px)'; root.style.overflow = 'hidden';
    }
    measure();
    if (typeof ResizeObserver === 'function') { ro = new ResizeObserver(function () { measure(); }); ro.observe(root); }
    else on(window, 'resize', measure);
    try { root.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    raf = requestAnimationFrame(frame);
    C.emitStart();
    if (game.begin) game.begin();
    if (!C.total) C.finish({ line: 'No items yet.' });
    return api;
  };
  return C;
}

/* ---- Grammar Gauntlet ---- */
function mountGauntlet(el, opts) {
  var C = makeCore(el, opts, { id: 'gauntlet', title: 'Grammar Gauntlet', hearts: true,
    help: 'Run through the gate with the right word. Use the left and right arrow keys, A and D, 1 and 2, or tap the left or right side.' });
  var L = C.level;
  var P = { v: [3.0, 3.6, 4.3, 5.1, 6.0][L - 1], T: [8.2, 6.8, 5.6, 4.6, 3.8][L - 1], gap: [2.0, 1.8, 1.6, 1.4, 1.2][L - 1] };
  var g = {};
  var R = 2.2, LANE = 1.1, ZH = 1.35, ZFAR = 46;
  var hY = 250, f = 200, camH = 2, camX = 0, cx = 0;
  var v = 0, vTarget = P.v, boost = 0, dist = 0;
  var lane = Math.random() < 0.5 ? 0 : 1, heroX = lane ? LANE : -LANE, lean = 0, runPh = 0, stumble = 0;
  var gate = null, state = 'intro', streak = 0, decor = [], hills = [];
  var bannerEl, bannerQ, bannerK, explainEl, explainTxt, gateSr;
  var pal = C.skin === 'grove'
    ? { tunic: '#2a8f88', tunicDk: '#1a5f5b', hair: '#6b4428', hairDk: '#4a2e18', cap: null, scarf: '#e5843a', tights: '#3b3a4a', boot: '#5a3820', skin: '#f0c8a0', pack: '#8a5a33' }
    : { tunic: '#3f8a3a', tunicDk: '#25562a', hair: '#e2b24a', hairDk: '#b8862e', cap: '#3a7f36', scarf: null, tights: '#efe6d2', boot: '#6b4428', skin: '#f2c9a2', pack: null };

  /* ---------- DOM bits ---------- */
  bannerEl = mk('div', 'gq-banner', C.root); bannerK = mk('span', 'gq-banner__k', bannerEl, 'Get ready to run!'); bannerQ = mk('span', 'gq-banner__q', bannerEl, '');
  explainEl = mk('div', 'gq-explain', C.root); explainEl.setAttribute('aria-live', 'polite');
  var exImgUrl = (C.art.extra && C.art.extra.heroBust) || C.art.heroThink || C.art.hero;
  if (exImgUrl) { var exi = mk('img', '', explainEl); exi.alt = ''; exi.src = exImgUrl; exi.draggable = false; }
  explainTxt = mk('div', '', explainEl);
  gateSr = mk('div', 'gq-sr gq-sr-gate', C.root);

  function setBanner(q, fill, cls) {
    bannerQ.innerHTML = '';
    var parts = String(q).split(/_{2,}/);
    bannerQ.appendChild(document.createTextNode(parts[0]));
    if (parts.length > 1) {
      var b = mk('span', 'gq-blank' + (cls ? ' ' + cls : ''), bannerQ, fill || '\u00A0');
      bannerQ.appendChild(document.createTextNode(parts.slice(1).join(' ')));
      return b;
    }
    if (fill) bannerQ.appendChild(document.createTextNode(' (' + fill + ')'));
  }

  /* ---------- projection ---------- */
  function SX(X, z) { return cx + (X - camX) * f / z; }
  function SY(Y, z) { return hY + (camH - Y) * f / z; }
  g.layout = function () {
    var W = C.W, H = C.H; cx = W / 2;
    hY = H * (C.phone ? 0.40 : 0.42);
    f = (C.phone ? 1.32 : 0.72) * W / (2 * R);
    camH = (H - hY) / f;
    makeHills();
  };
  function makeHills() {
    hills = [];
    for (var l = 0; l < 3; l++) {
      var pts = [], n = 9, seed = l * 17 + 3;
      for (var i = 0; i <= n; i++) { seed = (seed * 9301 + 49297) % 233280; pts.push(seed / 233280); }
      hills.push(pts);
    }
  }
  function initDecor() {
    decor = [];
    for (var i = 0; i < 56; i++) decor.push(newDecor(rand(1.2, ZFAR)));
  }
  function newDecor(z) {
    var side = Math.random() < 0.5 ? -1 : 1, r = Math.random(), d = { z: z, side: side, seed: Math.random() };
    if (r < 0.45) { d.type = 'flower'; d.X = side * (R + rand(0.3, 5)); d.col = pick(['#f2d14a', '#e9796c', '#f6ecd2', '#c58fd6', '#f29a4a']); }
    else if (r < 0.7) { d.type = 'tuft'; d.X = side * (R + rand(0.15, 6)); }
    else if (r < 0.82) { d.type = 'bush'; d.X = side * (R + rand(1.6, 6)); }
    else if (r < 0.92) { d.type = 'rock'; d.X = side * (R + rand(0.6, 5)); }
    else { d.type = 'tree'; d.X = side * (R + rand(4, 10)); }
    return d;
  }

  /* ---------- flow ---------- */
  function spawnGate() {
    var item = C.items[C.index] || {}, map = Math.random() < 0.5 ? [0, 1] : [1, 0];
    var a = +item.a || 0, okLane = map[0] === a ? 0 : 1;
    gate = { z: ZH + 0.9 + P.v * P.T, rise: 0, item: item, map: map, okLane: okLane, resolved: false, picked: -1, ok: false, glow: 0, t: 0 };
    state = 'approach';
    C.setProgress('Gate ' + (C.index + 1) + ' of ' + C.total);
    bannerK.textContent = C.phone ? 'Pick the right gate' : 'Gate ' + (C.index + 1) + ' of ' + C.total + ' \u2014 pick the right gate';
    setBanner(item.q || '', '', '');
    var c = item.c || ['', ''];
    gateSr.setAttribute('data-left', String(c[map[0]])); gateSr.setAttribute('data-right', String(c[map[1]]));
    gateSr.setAttribute('data-index', String(C.index));
    gateSr.textContent = 'Left gate: ' + c[map[0]] + '. Right gate: ' + c[map[1]] + '.';
    C.announce((item.q || '').replace(/_{2,}/, 'blank') + ' Left gate: ' + c[map[0]] + '. Right gate: ' + c[map[1]] + '.');
    C.burst(SX(-LANE, gate.z), SY(0, gate.z), 'puff', 4, { min: 10, max: 30, g: -10, colors: ['#d9c9a3'], smin: 4, smax: 8 });
    if (C.mode === 'demo') planDemo(false);
  }
  function setLane(l) {
    if (state !== 'approach' && state !== 'run' && state !== 'intro') return;
    if (gate && gate.resolved) return;
    l = l ? 1 : 0; if (l === lane) return;
    lane = l; C.sfx('tap');
  }
  function resolve() {
    var gt = gate; gt.resolved = true; gt.picked = gt.map[lane]; gt.ok = lane === gt.okLane;
    var item = gt.item, c = item.c || ['', ''];
    var px = SX(lane ? LANE : -LANE, gt.z), py = SY(1.5, gt.z);
    if (gt.ok) {
      C.score++; streak++; C.updateHud(); C.sfx('correct'); C.after(0.15, function () { C.sfx('rupee'); }, 'g');
      C.emitResult({ type: 'gate', id: item.id, correct: true, picked: gt.picked });
      boost = 1; C.rupeeBurst(px, py, 6);
      setBanner(item.q || '', c[gt.picked], 'is-good'); bannerK.textContent = pick(['You got it!', 'Great running!', 'Yes! Right gate!', 'Speedy and smart!']);
      C.say([{ text: fillQ(item.q, c[gt.picked]) }]);
      if (streak >= 3 && C.hearts < 3) { streak = 0; C.hearts++; C.updateHud(); C.after(0.5, function () { C.sfx('heart'); C.toast('A heart came back!', 'good', 1500); }, 'g'); }
      afterGate();
    } else {
      streak = 0; C.hearts = Math.max(0, C.hearts - 1); C.updateHud(); C.sfx('wrong');
      C.emitResult({ type: 'gate', id: item.id, correct: false, picked: gt.picked });
      stumble = 1; vTarget = 0; state = 'explain'; gt.glow = 0.01;
      C.burst(SX(heroX, ZH), SY(0, ZH), 'puff', 8, { min: 30, max: 90, g: -30, colors: ['#d9c9a3', '#c7b48a'], smin: 6, smax: 12, lmin: 0.6, lmax: 1 });
      setBanner(item.q || '', c[item.a | 0], 'is-wrong'); bannerK.textContent = C.phone ? 'So close!' : 'So close! The glowing gate is the one.';
      explainTxt.innerHTML = ''; mk('b', '', explainTxt, 'So close! '); explainTxt.appendChild(document.createTextNode(item.x || ('The answer is ' + c[item.a | 0] + '.')));
      explainEl.classList.add('is-on'); C.announce('So close! ' + (item.x || ''));
      C.after(2.5, function () {
        explainEl.classList.remove('is-on');
        if (C.hearts <= 0 && C.index >= 2) { endKind(); return; }
        lane = gt.okLane; vTarget = P.v; state = 'approach';
        C.say([{ text: fillQ(item.q, c[item.a | 0]) }]);
        afterGate();
      }, 'g');
    }
  }
  function fillQ(q, w) { return String(q || '').replace(/_{2,}/, w); }
  function afterGate() {
    var wait = function () {
      if (!gate || gate.z > 0.5) { C.after(0.1, wait, 'g'); return; }
      gate = null; C.nextItem();
      if (C.index >= C.total) { state = 'end'; C.after(0.6, function () { C.index = C.total; C.finish({ line: 'You ran through ' + C.score + ' of ' + C.total + (C.total === 1 ? ' gate!' : ' gates!') }); }, 'g'); return; }
      state = 'run'; C.after(P.gap, spawnGate, 'g');
    };
    C.after(0.1, wait, 'g');
  }
  function endKind() {
    state = 'end'; vTarget = 0; C.index = Math.min(C.total, C.index + 1);
    C.finish({ kindEnd: true });
  }

  /* ---------- demo ---------- */
  function planDemo(quick) {
    C.cancel('ai'); if (!gate || gate.resolved) return;
    var ok = gate.okLane, react = quick ? rand(0.3, 0.6) : rand(0.7, 1.3);
    react = Math.min(react, P.T * 0.55);
    if (!quick && Math.random() < 0.25 && lane === ok) C.after(react * 0.6, function () { if (C.mode === 'demo') setLane(1 - ok); }, 'ai');
    C.after(react + (lane === ok ? 0.45 : 0), function () { if (C.mode === 'demo') setLane(ok); }, 'ai');
    C.after(P.T * 0.8, function () { if (C.mode === 'demo') setLane(ok); }, 'ai');
  }
  g.onMode = function (m) { if (m === 'demo') planDemo(true); else C.cancel('ai'); };

  /* ---------- input ---------- */
  g.onKey = function (key) {
    var k = key.length === 1 ? key.toLowerCase() : key;
    if (k === 'ArrowLeft' || k === 'a' || k === '1') { setLane(0); return true; }
    if (k === 'ArrowRight' || k === 'd' || k === '2') { setLane(1); return true; }
    if (k === ' ' || k === 'Enter') { if (state === 'explain') return true; return k === ' '; }
    return false;
  };
  var downX = 0;
  g.onPointer = function (type, x, y) {
    if (type === 'down') { downX = x; setLane(x < C.W / 2 ? 0 : 1); }
    else if (type === 'move' && Math.abs(x - downX) > 40) { setLane(x > downX ? 1 : 0); downX = x; }
  };

  /* ---------- update ---------- */
  g.update = function (dt) {
    var vt = vTarget * (1 + boost * 0.7);
    v += (vt - v) * Math.min(1, dt * (vTarget === 0 ? 7 : 2.5));
    if (v < 0.02 && vTarget === 0) v = 0;
    boost = Math.max(0, boost - dt * 0.9);
    var dz = v * dt; dist += dz;
    for (var i = 0; i < decor.length; i++) { decor[i].z -= dz; if (decor[i].z < 0.5) decor[i] = newDecor(decor[i].z + ZFAR); }
    if (gate) {
      gate.z -= dz; gate.t += dt; gate.rise = Math.min(1, gate.rise + dt * 2.2);
      if (!gate.resolved && gate.z <= ZH + 0.9) { gate.z = ZH + 0.9; resolve(); }
      if (gate && gate.glow > 0) gate.glow = Math.min(1, gate.glow + dt * 3);
    }
    var tx = lane ? LANE : -LANE, dx = tx - heroX;
    heroX += dx * Math.min(1, dt * 11); lean = clamp(dx * 0.5, -0.3, 0.3);
    camX = heroX * 0.3;
    runPh += dt * (4 + v * 1.6);
    stumble = Math.max(0, stumble - dt * 1.3);
    if (state === 'intro' && C.t > 1.2) { state = 'run'; spawnGate(); }
    if (v > 0.5 && Math.random() < dt * v * 0.8) {
      C.particles.push({ kind: 'puff', x: SX(heroX, ZH) + rand(-10, 10), y: SY(0, ZH) - 2, vx: rand(-20, 20), vy: rand(-20, -5), g: 0, life: 0, max: 0.6, size: rand(3, 6), rot: 0, vr: 0, color: '#d9c39a', drag: 0.9 });
    }
  };

  /* ---------- draw ---------- */
  function drawSky(ctx) {
    var im = C.bgImg(), M = 40, lay = C.layer('sky', (ok(im) ? im.src : '-') + hY, C.W + 2 * M, hY + 8, function (x) { x.translate(M, 0); drawSkyStatic(x); });
    ctx.drawImage(lay, -M - clamp(camX * 12, -M, M), 0, C.W + 2 * M, hY + 8);
  }
  function drawSkyStatic(ctx) {
    var W = C.W, H = C.H, im = C.bgImg();
    var sg = ctx.createLinearGradient(0, 0, 0, hY); sg.addColorStop(0, '#7fb6dc'); sg.addColorStop(1, '#e7efd9');
    ctx.fillStyle = sg; ctx.fillRect(-40, 0, W + 80, hY + 8);
    if (ok(im)) {
      var iw = im.naturalWidth, ih = im.naturalHeight, s = Math.max(W / iw, (hY + 30) / (ih * 0.55));
      var dw = iw * s, dh = ih * s, oy = hY - dh * 0.55;
      if (oy > 0) { s = (hY + 30) / (ih * 0.55) * 1.0; dw = iw * s; dh = ih * s; oy = hY - dh * 0.55; }
      ctx.save(); ctx.beginPath(); ctx.rect(-40, 0, W + 80, hY + 2); ctx.clip();
      ctx.drawImage(im, (W - dw) / 2, Math.min(0, oy), dw, dh); ctx.restore();
    }
    var cols = [null, ['#7fae4e', '#93bd5e'], ['#6aa04a', '#86b35a']];
    for (var l = 1; l < hills.length; l++) {
      var pts = hills[l], base = hY + 2, amp = (l === 1 ? 0.035 : 0.02) * H, par = (l + 1) * 14;
      var hg = ctx.createLinearGradient(0, base - amp * 1.4, 0, base); hg.addColorStop(0, cols[l][1]); hg.addColorStop(1, cols[l][0]);
      ctx.fillStyle = hg; ctx.beginPath(); ctx.moveTo(-60, base);
      for (var i = 0; i <= 40; i++) {
        var u = i / 40, x = -60 + u * (W + 120), k = u * (pts.length - 1), i0 = Math.floor(k), fr = k - i0;
        var hv = lerp(pts[i0], pts[Math.min(pts.length - 1, i0 + 1)], (1 - Math.cos(fr * Math.PI)) / 2);
        ctx.lineTo(x, base - amp * (0.35 + hv * 0.9));
      }
      ctx.lineTo(W + 60, base); ctx.closePath(); ctx.fill();
    }
  }
  function drawGround(ctx) {
    var W = C.W, H = C.H;
    ctx.drawImage(C.layer('ground', 'g' + hY, W, H - hY, function (x, w, h) {
      var gg = x.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#a9c46e'); gg.addColorStop(0.25, '#7fae4e'); gg.addColorStop(1, '#3f7a3a');
      x.fillStyle = gg; x.fillRect(0, 0, w, h);
    }), 0, hY, W, H - hY);
    // soft mowing bands (low contrast, no strobe)
    var band = 2.4, off = dist % (band * 2);
    ctx.fillStyle = 'rgba(30,70,20,.07)';
    for (var z = band * 2 - off + 0.6; z < ZFAR; z += band * 2) {
      var y1 = SY(0, z), y2 = SY(0, z + band); if (y1 < hY) break; ctx.fillRect(0, y2, W, y1 - y2);
    }
    // road
    var zn = 0.7, zf = ZFAR;
    var rg = ctx.createLinearGradient(0, hY, 0, H); rg.addColorStop(0, '#d8bf8a'); rg.addColorStop(0.4, '#c49b62'); rg.addColorStop(1, '#a37748');
    ctx.fillStyle = rg; ctx.beginPath();
    ctx.moveTo(SX(-R, zf), SY(0, zf)); ctx.lineTo(SX(R, zf), SY(0, zf)); ctx.lineTo(SX(R, zn), SY(0, zn)); ctx.lineTo(SX(-R, zn), SY(0, zn)); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(90,55,25,.08)';
    for (var z2 = band * 2 - off + 0.6; z2 < ZFAR; z2 += band * 2) {
      var za = z2, zb = z2 + band; ctx.beginPath(); ctx.moveTo(SX(-R, za), SY(0, za)); ctx.lineTo(SX(R, za), SY(0, za)); ctx.lineTo(SX(R, zb), SY(0, zb)); ctx.lineTo(SX(-R, zb), SY(0, zb)); ctx.closePath(); ctx.fill();
    }
    // grassy road edges
    [-1, 1].forEach(function (s) {
      ctx.fillStyle = 'rgba(70,110,40,.55)'; ctx.beginPath();
      ctx.moveTo(SX(s * R, zf), SY(0, zf)); ctx.lineTo(SX(s * (R - 0.12), zf), SY(0, zf)); ctx.lineTo(SX(s * (R - 0.12), zn), SY(0, zn)); ctx.lineTo(SX(s * R, zn), SY(0, zn)); ctx.closePath(); ctx.fill();
    });
    // centre stepping stones between the lanes
    var sp = 1.6, so = dist % sp;
    for (var z3 = sp - so + 0.7; z3 < 30; z3 += sp) {
      var sx = SX(0, z3), sy = SY(0, z3), r = 0.16 * f / z3;
      ctx.fillStyle = 'rgba(60,40,20,.25)'; ctx.beginPath(); ctx.ellipse(sx, sy + r * 0.12, r * 1.1, r * 0.42, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#e3d3ae'; ctx.beginPath(); ctx.ellipse(sx, sy, r, r * 0.36, 0, 0, 6.283); ctx.fill();
    }
    // fences
    var fp = 1.8, fo = dist % fp, prev = { l: null, r: null };
    for (var kf = Math.floor((ZFAR + fo) / fp); kf > 0; kf--) {
      var z4 = kf * fp - fo; if (z4 < 0.75) break;
      [-1, 1].forEach(function (s) {
        var X = s * (R + 0.55), x = SX(X, z4), yb = SY(0, z4), yt = SY(0.75, z4), w = Math.max(1.5, 0.09 * f / z4);
        var key = s < 0 ? 'l' : 'r', p = prev[key];
        if (p) {
          ctx.strokeStyle = '#7a5532'; ctx.lineWidth = Math.max(1, 0.05 * f / z4);
          ctx.beginPath(); ctx.moveTo(p.x, p.y1); ctx.lineTo(x, SY(0.6, z4)); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(p.x, p.y2); ctx.lineTo(x, SY(0.32, z4)); ctx.stroke();
        }
        var pg = ctx.createLinearGradient(x - w, 0, x + w, 0); pg.addColorStop(0, '#9a6a3c'); pg.addColorStop(1, '#5a3a22');
        ctx.fillStyle = pg; ctx.fillRect(x - w / 2, yt, w, yb - yt);
        prev[key] = { x: x, y1: SY(0.6, z4), y2: SY(0.32, z4) };
      });
    }
  }
  function drawDecor(ctx, d) {
    var x = SX(d.X, d.z), y = SY(0, d.z), s = f / d.z; if (y < hY - 2 || x < -s * 3 || x > C.W + s * 3) return;
    if ((d.type === 'flower' || d.type === 'tuft') && s < 14) return;
    if (d.type === 'flower') {
      ctx.strokeStyle = '#4f7a2e'; ctx.lineWidth = Math.max(1, s * 0.02); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - s * 0.22); ctx.stroke();
      ctx.fillStyle = d.col; var r = Math.max(1.2, s * 0.05);
      for (var i = 0; i < 5; i++) { var a = i * 1.2566 + d.seed; ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, y - s * 0.22 + Math.sin(a) * r, r * 0.8, 0, 6.283); ctx.fill(); }
      ctx.fillStyle = '#f6d36b'; ctx.beginPath(); ctx.arc(x, y - s * 0.22, r * 0.6, 0, 6.283); ctx.fill();
    } else if (d.type === 'tuft') {
      ctx.strokeStyle = '#5f8f3a'; ctx.lineWidth = Math.max(1, s * 0.025); ctx.lineCap = 'round';
      for (var j = -2; j <= 2; j++) { ctx.beginPath(); ctx.moveTo(x + j * s * 0.03, y); ctx.quadraticCurveTo(x + j * s * 0.05, y - s * 0.12, x + j * s * 0.09, y - s * (0.16 + (j & 1) * 0.05)); ctx.stroke(); }
    } else if (d.type === 'bush') {
      ctx.fillStyle = '#4a7a32'; ctx.beginPath(); ctx.arc(x - s * 0.22, y - s * 0.22, s * 0.28, 0, 6.283); ctx.arc(x + s * 0.2, y - s * 0.24, s * 0.3, 0, 6.283); ctx.arc(x, y - s * 0.42, s * 0.32, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#7fae4e'; ctx.beginPath(); ctx.arc(x - s * 0.08, y - s * 0.5, s * 0.17, 0, 6.283); ctx.arc(x - s * 0.28, y - s * 0.3, s * 0.12, 0, 6.283); ctx.fill();
    } else if (d.type === 'rock') {
      var rg2 = ctx.createLinearGradient(x - s * 0.2, y - s * 0.3, x + s * 0.2, y); rg2.addColorStop(0, '#c9c4b4'); rg2.addColorStop(1, '#7a776c');
      ctx.fillStyle = rg2; ctx.beginPath(); ctx.ellipse(x, y - s * 0.1, s * 0.26, s * 0.16, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
    } else if (d.type === 'tree') {
      var tw = s * 0.22, th = s * 1.6;
      ctx.fillStyle = '#5a3a22'; ctx.fillRect(x - tw / 2, y - th, tw, th);
      ctx.fillStyle = '#3a6f2e'; ctx.beginPath(); ctx.arc(x, y - th - s * 0.2, s * 0.9, 0, 6.283); ctx.arc(x - s * 0.6, y - th + s * 0.2, s * 0.6, 0, 6.283); ctx.arc(x + s * 0.6, y - th + s * 0.15, s * 0.65, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#6f9f4a'; ctx.beginPath(); ctx.arc(x - s * 0.25, y - th - s * 0.45, s * 0.45, 0, 6.283); ctx.arc(x - s * 0.7, y - th + s * 0.05, s * 0.3, 0, 6.283); ctx.fill();
    }
  }
  function drawGate(ctx, gt) {
    var z = gt.z, s = f / z, rise = easeOut(gt.rise);
    var c = gt.item.c || ['', ''], minF = C.phone ? 22 : 28, maxF = C.phone ? 30 : 44;
    var plaques = [];
    for (var l = 0; l < 2; l++) {
      var lx = l ? LANE : -LANE, isOk = l === gt.okLane, hl = gt.glow > 0 && isOk;
      var x0 = SX(lx - 0.95, z), x1 = SX(lx + 0.95, z), yb = SY(0, z), ph = 2.1 * rise, yt = SY(ph, z), pw = 0.3 * s;
      if (hl) {
        var gg = ctx.createLinearGradient(0, yt, 0, yb); gg.addColorStop(0, 'rgba(255,226,140,' + (0.45 * gt.glow) + ')'); gg.addColorStop(1, 'rgba(255,226,140,' + (0.1 * gt.glow) + ')');
        ctx.fillStyle = gg; ctx.fillRect(x0 + pw, yt, x1 - x0 - 2 * pw, yb - yt);
        if (Math.random() < 0.3) C.burst(rand(x0 + pw, x1 - pw), yb - rand(0, yb - yt) * 0.5, 'dot', 1, { min: 10, max: 30, g: -50, colors: ['#fff4d0', '#f0d58a'], smin: 1.5, smax: 3, lmin: 0.7, lmax: 1.2 });
      }
      [x0, x1 - pw].forEach(function (px, side) {
        var sg = ctx.createLinearGradient(px, 0, px + pw, 0);
        sg.addColorStop(0, side ? '#a9a394' : '#d8d0bc'); sg.addColorStop(0.6, '#a29a88'); sg.addColorStop(1, '#6f6a5e');
        ctx.fillStyle = sg; ctx.fillRect(px, yt, pw, yb - yt);
        ctx.strokeStyle = 'rgba(60,55,45,.35)'; ctx.lineWidth = Math.max(1, s * 0.012);
        for (var k = 1; k < 6; k++) { var yy = yb - (yb - yt) * k / 6; ctx.beginPath(); ctx.moveTo(px, yy); ctx.lineTo(px + pw, yy); ctx.stroke(); }
        ctx.fillStyle = 'rgba(90,140,60,.6)'; ctx.beginPath(); ctx.ellipse(px + pw / 2, yb, pw * 0.7, pw * 0.22, 0, Math.PI, 0); ctx.fill();
      });
      // arched lintel
      var lh = 0.38 * s, ly = yt - lh * rise;
      var lg = ctx.createLinearGradient(0, ly - lh * 0.3, 0, yt); lg.addColorStop(0, '#d8d0bc'); lg.addColorStop(1, '#8a8474');
      ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(x0 - pw * 0.25, yt + 2);
      ctx.lineTo(x0 - pw * 0.25, ly + lh * 0.25); ctx.quadraticCurveTo((x0 + x1) / 2, ly - lh * 0.55, x1 + pw * 0.25, ly + lh * 0.25);
      ctx.lineTo(x1 + pw * 0.25, yt + 2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = hl ? COL.gold5 : 'rgba(60,55,45,.5)'; ctx.lineWidth = hl ? Math.max(2, s * 0.03) : Math.max(1, s * 0.012); ctx.stroke();
      ctx.fillStyle = gt.resolved ? (isOk ? '#3f9b4a' : '#b8862e') : '#7a5a1c';
      ctx.beginPath(); ctx.arc((x0 + x1) / 2, ly + lh * 0.05, Math.max(2, s * 0.06), 0, 6.283); ctx.fill();
      // plaque size
      var fs = clamp(0.42 * s, minF, maxF);
      ctx.font = font(800, fs, FONT_B);
      var txt = String(c[gt.map[l]]), tw = ctx.measureText(txt).width;
      var maxW = C.W / 2 - 14;
      while (tw + fs * 1.1 > maxW && fs > 16) { fs -= 1; ctx.font = font(800, fs, FONT_B); tw = ctx.measureText(txt).width; }
      var pwid = tw + fs * 1.1, phei = fs * 1.55;
      var pcx = (x0 + x1) / 2, pcy = SY(1.45 * rise, z);
      if (l === 0) pcx = Math.min(pcx, cx - 8 - pwid / 2); else pcx = Math.max(pcx, cx + 8 + pwid / 2);
      pcx = clamp(pcx, pwid / 2 + 6, C.W - pwid / 2 - 6);
      plaques.push({ x: pcx, y: pcy, w: pwid, h: phei, fs: fs, txt: txt, hl: hl, lyB: ly + lh * 0.3, ok: isOk, picked: gt.resolved && gt.map[l] === gt.picked });
    }
    gt.plaques = plaques;
  }
  function drawPlaques(ctx, gt) {
    if (!gt || !gt.plaques || gt.z <= 0.6) return;
    gt.plaques.forEach(function (p) {
      ctx.save(); ctx.globalAlpha = clamp(gt.rise * 1.6, 0, 1);
      var top = p.y - p.h / 2;
      if (top > p.lyB + 4) { ctx.strokeStyle = '#4a4a50'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p.x - p.w * 0.3, top); ctx.lineTo(p.x - p.w * 0.3, p.lyB); ctx.moveTo(p.x + p.w * 0.3, top); ctx.lineTo(p.x + p.w * 0.3, p.lyB); ctx.stroke(); }
      drawParchment(ctx, p.x - p.w / 2, top, p.w, p.h, 10);
      if (p.hl) { ctx.lineWidth = 4; ctx.strokeStyle = '#3f9b4a'; rrect(ctx, p.x - p.w / 2 - 3, top - 3, p.w + 6, p.h + 6, 12); ctx.stroke(); }
      else if (p.picked && !p.ok) { ctx.lineWidth = 3; ctx.strokeStyle = COL.amber; rrect(ctx, p.x - p.w / 2 - 3, top - 3, p.w + 6, p.h + 6, 12); ctx.stroke(); }
      ctx.fillStyle = COL.ink; ctx.font = font(800, p.fs, FONT_B); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(p.txt, p.x, p.y + 1);
      ctx.restore();
    });
  }
  function drawRunner(ctx) {
    var s = f / ZH, hgt = (C.phone ? 1.25 : 1.1) * s, u = hgt / 100;
    var x = SX(heroX, ZH), y = SY(0, ZH);
    var moving = v > 0.2, ph = runPh, bob = moving ? -Math.abs(Math.sin(ph)) * 4 * u : 0;
    var st = stumble > 0 ? Math.sin(stumble * Math.PI) : 0;
    ctx.save();
    ctx.fillStyle = 'rgba(20,30,10,.3)'; ctx.beginPath(); ctx.ellipse(x, y, 24 * u, 6 * u, 0, 0, 6.283); ctx.fill();
    ctx.translate(x, y + bob + st * 8 * u); ctx.rotate(lean * 0.6 + st * 0.18); ctx.scale(1, 1 - st * 0.08);
    // legs
    for (var side = -1; side <= 1; side += 2) {
      var sw = moving ? Math.sin(ph + (side > 0 ? Math.PI : 0)) : 0, lift = Math.max(0, sw) * 14 * u;
      var lx = side * 8 * u;
      ctx.fillStyle = pal.tights; rrect(ctx, lx - 5 * u, -46 * u, 10 * u, 30 * u - lift * 0.5, 4 * u); ctx.fill();
      ctx.fillStyle = pal.boot; rrect(ctx, lx - 6.5 * u, -20 * u - lift, 13 * u, 20 * u, 4 * u); ctx.fill();
      if (lift > 2 * u) { ctx.fillStyle = '#3e2716'; rrect(ctx, lx - 6 * u, -3 * u - lift, 12 * u, 4 * u, 2 * u); ctx.fill(); }
    }
    // tunic
    var tg = ctx.createLinearGradient(-20 * u, 0, 20 * u, 0); tg.addColorStop(0, pal.tunic); tg.addColorStop(0.7, pal.tunic); tg.addColorStop(1, pal.tunicDk);
    ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(-15 * u, -86 * u); ctx.lineTo(15 * u, -86 * u); ctx.lineTo(21 * u, -40 * u);
    ctx.quadraticCurveTo(0, -36 * u, -21 * u, -40 * u); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.15)'; ctx.lineWidth = 1.5 * u; ctx.beginPath(); ctx.moveTo(-6 * u, -50 * u); ctx.lineTo(-8 * u, -40 * u); ctx.moveTo(7 * u, -50 * u); ctx.lineTo(9 * u, -40 * u); ctx.stroke();
    ctx.fillStyle = '#6b4428'; ctx.fillRect(-17 * u, -56 * u, 34 * u, 5 * u);
    // arms
    for (var sd = -1; sd <= 1; sd += 2) {
      var asw = moving ? Math.sin(ph + (sd > 0 ? 0 : Math.PI)) : 0;
      ctx.strokeStyle = pal.tunic; ctx.lineWidth = 8 * u; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sd * 15 * u, -82 * u); ctx.lineTo(sd * 20 * u, (-62 + asw * 6) * u); ctx.stroke();
      ctx.fillStyle = pal.skin; ctx.beginPath(); ctx.arc(sd * 20.5 * u, (-58 + asw * 6) * u, 4 * u, 0, 6.283); ctx.fill();
    }
    // back item: shield (hyrule) or satchel (grove)
    if (pal.pack) {
      ctx.fillStyle = pal.pack; rrect(ctx, -11 * u, -78 * u, 22 * u, 20 * u, 5 * u); ctx.fill();
      ctx.strokeStyle = '#4a2e18'; ctx.lineWidth = 2 * u; ctx.beginPath(); ctx.moveTo(-15 * u, -86 * u); ctx.lineTo(11 * u, -62 * u); ctx.stroke();
    } else {
      ctx.strokeStyle = '#6b4428'; ctx.lineWidth = 3 * u; ctx.beginPath(); ctx.moveTo(-16 * u, -84 * u); ctx.lineTo(14 * u, -50 * u); ctx.stroke();
      ctx.save(); ctx.translate(13 * u, -96 * u); ctx.rotate(0.6); ctx.fillStyle = '#5a3a22'; ctx.fillRect(-2 * u, -2 * u, 4 * u, 12 * u); ctx.fillStyle = COL.gold5; ctx.fillRect(-6 * u, 9 * u, 12 * u, 3 * u); ctx.restore();
      var shg = ctx.createRadialGradient(-4 * u, -74 * u, Math.max(0.01,2 * u), 0, -68 * u, Math.max(0.02,18 * u)); shg.addColorStop(0, '#b07a45'); shg.addColorStop(1, '#6a4120');
      ctx.fillStyle = shg; ctx.beginPath(); ctx.arc(0, -68 * u, 14 * u, 0, 6.283); ctx.fill();
      ctx.strokeStyle = '#9aa1a8'; ctx.lineWidth = 2.5 * u; ctx.stroke();
      ctx.fillStyle = '#c9ced4'; ctx.beginPath(); ctx.arc(0, -68 * u, 3 * u, 0, 6.283); ctx.fill();
    }
    // head
    ctx.fillStyle = pal.skin;
    if (pal.cap) {
      ctx.beginPath(); ctx.moveTo(-11 * u, -98 * u); ctx.lineTo(-19 * u, -103 * u); ctx.lineTo(-10 * u, -93 * u); ctx.fill();
      ctx.beginPath(); ctx.moveTo(11 * u, -98 * u); ctx.lineTo(19 * u, -103 * u); ctx.lineTo(10 * u, -93 * u); ctx.fill();
    } else { ctx.beginPath(); ctx.arc(-11 * u, -97 * u, 3 * u, 0, 6.283); ctx.arc(11 * u, -97 * u, 3 * u, 0, 6.283); ctx.fill(); }
    var hg = ctx.createRadialGradient(-3 * u, -104 * u, Math.max(0.01,2 * u), 0, -98 * u, Math.max(0.02,14 * u)); hg.addColorStop(0, pal.hair); hg.addColorStop(1, pal.hairDk);
    ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(0, -98 * u, 11.5 * u, 0, 6.283); ctx.fill();
    if (pal.cap) {
      var tip = moving ? Math.sin(ph * 0.5) * 4 : 0;
      ctx.fillStyle = pal.cap; ctx.beginPath(); ctx.moveTo(-11 * u, -102 * u); ctx.quadraticCurveTo(0, -116 * u, 11 * u, -102 * u);
      ctx.quadraticCurveTo(16 * u, -92 * u, (20 + tip) * u, -80 * u); ctx.quadraticCurveTo(8 * u, -92 * u, -11 * u, -102 * u); ctx.fill();
    }
    if (pal.scarf) {
      var fl = moving ? Math.sin(ph * 1.3) * 5 : 0;
      ctx.fillStyle = pal.scarf; rrect(ctx, -10 * u, -90 * u, 20 * u, 6 * u, 3 * u); ctx.fill();
      ctx.beginPath(); ctx.moveTo(4 * u, -86 * u); ctx.quadraticCurveTo(14 * u, -78 * u, (22 + fl) * u, -74 * u); ctx.lineTo((20 + fl) * u, -70 * u); ctx.quadraticCurveTo(10 * u, -76 * u, 2 * u, -84 * u); ctx.fill();
    }
    ctx.restore();
  }
  function drawBoost(ctx) {
    if (boost <= 0.05 || C.reduced) return;
    ctx.save(); ctx.strokeStyle = 'rgba(255,248,225,' + (0.35 * boost) + ')'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (var i = 0; i < 10; i++) {
      var a = (i / 10) * Math.PI * 2 + 0.3, r1 = C.W * 0.32 + ((C.t * 900 + i * 97) % (C.W * 0.25)), r2 = r1 + 40;
      var y0 = hY + 30; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, y0 + Math.sin(a) * r1 * 0.6); ctx.lineTo(cx + Math.cos(a) * r2, y0 + Math.sin(a) * r2 * 0.6); ctx.stroke();
    }
    ctx.restore();
  }
  g.draw = function (ctx) {
    drawSky(ctx); drawGround(ctx);
    var list = decor.slice();
    if (gate && gate.z > 0.6) list.push({ gate: gate, z: gate.z });
    list.sort(function (a, b) { return b.z - a.z; });
    var heroDrawn = false;
    for (var i = 0; i < list.length; i++) {
      var o = list[i];
      if (!heroDrawn && o.z < ZH) { drawRunner(ctx); heroDrawn = true; }
      if (o.gate) drawGate(ctx, o.gate); else drawDecor(ctx, o);
    }
    if (!heroDrawn) drawRunner(ctx);
    drawPlaques(ctx, gate);
    drawBoost(ctx);
    ctx.drawImage(C.layer('vig', 'v', C.W, C.H, function (x, W, H) {
      var vg = x.createRadialGradient(W / 2, H * 0.6, Math.min(W, H) * 0.35, W / 2, H * 0.6, Math.max(W, H) * 0.85);
      vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,25,12,.35)'); x.fillStyle = vg; x.fillRect(0, 0, W, H);
    }), 0, 0, C.W, C.H);
    C.drawParticles();
  };
  C.debug = function () { return { state: state, gate: gate ? { index: C.index, okLane: gate.okLane, resolved: gate.resolved, z: gate.z } : null, lane: lane }; };
  g.toastTop = function () { return bannerEl.offsetTop + bannerEl.offsetHeight + 10; };
  g.begin = function () {
    initDecor(); v = P.v * 0.6; vTarget = P.v;
    C.setProgress('Gate 1 of ' + C.total);
    setBanner('Run through the gate with the right word!', null, '');
    bannerK.textContent = C.phone ? 'Tap left or right' : 'Arrow keys or tap a side';
  };
  return C.start(g);
}

window.GQ = window.GQ || {}; window.GQ.games = window.GQ.games || {};
window.GQ.games.gauntlet = {
  id: 'gauntlet',
  title: function () { return 'Grammar Gauntlet'; },
  mount: function (el, opts) { return mountGauntlet(el, opts || {}); }
};

})();

/* hookshot.js */
/* Grammar & Spelling Quest — hookshot.js (generated from src/ by build.mjs; plain ES2017, no modules) */
(function () {
'use strict';
/* ---- shared game core (inlined into each game file by build.mjs) ---- */
var FONT_T = "Cinzel, Georgia, 'Times New Roman', serif";
var FONT_B = "Nunito, system-ui, -apple-system, 'Segoe UI', sans-serif";
var COL = {
  ink: '#1b1a17', ink7: '#3a352c', parch: '#f6ecd2', parch2: '#eedfba', parch3: '#e3cf9f',
  gold7: '#9a7224', gold6: '#b88a2e', gold5: '#d4a73c', gold3: '#f0d58a', gold1: '#fbefc8',
  forest9: '#0f2a1d', forest7: '#1f4a2e', forest5: '#3f7a3a', correct: '#3f9b4a', amber: '#d9892b',
  wood8: '#3e2716', wood7: '#5a3a22', wood5: '#8a5a33', stone6: '#5c6470', stone3: '#b9bfc6'
};
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, t) { return a + (b - a) * t; }
function easeOut(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
function easeInOut(t) { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function easeBack(t) { t = clamp(t, 0, 1); var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
function rand(a, b) { return a + Math.random() * (b - a); }
function pick(a) { return a[(Math.random() * a.length) | 0]; }
function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0; var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function mk(tag, cls, parent, text) {
  var e = document.createElement(tag); if (cls) e.className = cls;
  if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e;
}
function rrect(ctx, x, y, w, h, r) {
  if (w < 0) { x += w; w = -w; } if (h < 0) { y += h; h = -h; }
  r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function font(w, px, fam) { return w + ' ' + Math.round(px) + 'px ' + fam; }
function wrapText(ctx, text, maxW) {
  var words = String(text).split(/\s+/), lines = [], cur = '';
  for (var i = 0; i < words.length; i++) {
    var t = cur ? cur + ' ' + words[i] : words[i];
    if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = words[i]; } else cur = t;
  }
  if (cur) lines.push(cur); return lines;
}
/* parchment panel with a gold double frame, painted look */
function drawParchment(ctx, x, y, w, h, r, alpha) {
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  rrect(ctx, x - 1, y + 4, w + 2, h + 4, r + 2); ctx.fillStyle = 'rgba(8,20,12,.22)'; ctx.fill();
  rrect(ctx, x, y + 2, w, h + 1, r); ctx.fillStyle = 'rgba(8,20,12,.25)'; ctx.fill();
  rrect(ctx, x, y, w, h, r); var g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#fbf3dc'); g.addColorStop(0.55, COL.parch); g.addColorStop(1, COL.parch3);
  ctx.fillStyle = g; ctx.fill();
  var rg = ctx.createRadialGradient(x + w / 2, y + h / 2, Math.max(0.01,Math.min(w, h) * 0.2), x + w / 2, y + h / 2, Math.max(0.02,Math.max(w, h) * 0.75));
  rg.addColorStop(0, 'rgba(255,255,255,0)'); rg.addColorStop(1, 'rgba(150,105,40,.22)');
  ctx.fillStyle = rg; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = COL.gold6; ctx.stroke();
  rrect(ctx, x + 5, y + 5, w - 10, h - 10, Math.max(2, r - 4)); ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(154,114,36,.7)'; ctx.stroke();
  ctx.restore();
}
function drawCover(ctx, img, W, H, focusY) {
  if (!img || !img.complete || !img.naturalWidth) return false;
  var iw = img.naturalWidth, ih = img.naturalHeight, s = Math.max(W / iw, H / ih);
  var dw = iw * s, dh = ih * s, fy = focusY == null ? 0.5 : focusY;
  ctx.drawImage(img, (W - dw) / 2, (H - dh) * fy, dw, dh); return true;
}
function ok(img) { return img && img.complete && img.naturalWidth > 0; }
function speakerIcon(parent) {
  var c = mk('canvas', 'gq-ico', parent); c.width = 56; c.height = 56; c.setAttribute('aria-hidden', 'true');
  var x = c.getContext('2d'); x.scale(2, 2); x.fillStyle = COL.ink7; x.strokeStyle = COL.ink7; x.lineCap = 'round';
  x.beginPath(); x.moveTo(4, 11); x.lineTo(9, 11); x.lineTo(15, 6); x.lineTo(15, 22); x.lineTo(9, 17); x.lineTo(4, 17); x.closePath(); x.fill();
  x.lineWidth = 2.2; x.beginPath(); x.arc(15, 14, 5, -0.9, 0.9); x.stroke(); x.beginPath(); x.arc(15, 14, 9.5, -0.9, 0.9); x.stroke();
  return c;
}

function makeCore(el, opts, cfg) {
  opts = opts || {};
  var C = {};
  C.id = cfg.id; C.opts = opts;
  C.mode = opts.mode === 'demo' ? 'demo' : 'play';
  C.level = clamp(Math.round(+opts.level || 1), 1, 5);
  C.items = Array.isArray(opts.items) ? opts.items.slice() : [];
  C.skin = opts.skin === 'grove' ? 'grove' : 'hyrule';
  C.art = opts.art || {};
  C.speed = (+opts.speed > 0) ? +opts.speed : 1;
  C.reduced = !!opts.reducedMotion;
  C.total = C.items.length; C.index = 0; C.score = 0; C.hearts = 3; C.done = false;
  C.itemDemo = C.mode === 'demo'; C.anyDemo = C.itemDemo;
  C.t = 0; C.realT = 0; C.paused = false; C.pauseWhy = ''; C.destroyed = false;
  C.W = 300; C.H = 200; C.dpr = 1; C.shake = 0; C.game = null;
  var tasks = [], listeners = [], parts = [], raf = 0, last = 0, ro = null, speakTok = 0, toastUntil = 0, demoNagAt = -99;
  C.words = C.skin === 'grove' ? { cur: 'gem', curs: 'gems' } : { cur: 'rupee', curs: 'rupees' };

  /* ---------- DOM ---------- */
  var root = mk('div', 'gq-game gq-' + cfg.id + (C.reduced ? ' gq-reduced' : ''));
  root.tabIndex = 0; root.setAttribute('role', 'application');
  root.setAttribute('aria-label', cfg.title + (cfg.help ? '. ' + cfg.help : ''));
  var canvas = mk('canvas', 'gq-canvas', root); canvas.setAttribute('aria-hidden', 'true');
  var ctx = canvas.getContext('2d');
  var hud = mk('div', 'gq-hud', root);
  var hl = mk('div', 'gq-hud__l', hud);
  var titleEl = mk('span', 'gq-chip gq-chip--title', hl, cfg.title);
  var progEl = mk('span', 'gq-chip gq-chip--prog', hl, '');
  var hr = mk('div', 'gq-hud__r', hud);
  var scoreEl = mk('span', 'gq-chip gq-chip--score', hr);
  scoreEl.setAttribute('aria-label', C.words.curs);
  if (C.art.rupee) { var ri = mk('img', 'gq-chip__img', scoreEl); ri.alt = ''; ri.src = C.art.rupee; ri.draggable = false; }
  else mk('span', 'gq-gem', scoreEl);
  var scoreNum = mk('span', 'gq-chip__num', scoreEl, '0');
  var heartsEl = null;
  if (cfg.hearts) { heartsEl = mk('span', 'gq-chip gq-chip--hearts', hr); heartsEl.setAttribute('aria-label', 'hearts'); }
  var speakBtn = null;
  if (cfg.speakBtn) {
    speakBtn = mk('button', 'gq-btn gq-btn--icon gq-speak', hr); speakBtn.type = 'button';
    speakBtn.setAttribute('aria-label', 'Hear it again'); speakBtn.title = 'Hear it again'; speakerIcon(speakBtn);
  }
  var pauseBtn = mk('button', 'gq-btn gq-btn--icon gq-pausebtn', hr); pauseBtn.type = 'button';
  pauseBtn.setAttribute('aria-label', 'Pause'); pauseBtn.title = 'Pause (Esc)'; mk('span', 'gq-pauseico', pauseBtn);
  var ribbon = mk('div', 'gq-ribbon', root, 'DEMO');
  var toastEl = mk('div', 'gq-toast', root); toastEl.setAttribute('aria-live', 'polite');
  var sr = mk('div', 'gq-sr', root); sr.setAttribute('aria-live', 'polite');
  var overlay = mk('div', 'gq-overlay', root);
  C.root = root; C.canvas = canvas; C.ctx = ctx; C.hud = hud; C.sr = sr; C.speakBtn = speakBtn; C.overlay = overlay;
  if (C.W < 520) titleEl.style.display = 'none';

  /* ---------- images ---------- */
  var imgs = {};
  C.img = function (key, url) {
    if (!url) return null;
    var k = key + '|' + url; if (imgs[k]) return imgs[k];
    var im = new Image(); im.decoding = 'async'; im.src = url; imgs[k] = im; return im;
  };
  C.artImg = function (name) { return C.img(name, C.art[name]); };
  C.extraImg = function (name) { return C.img('x_' + name, C.art.extra && C.art.extra[name]); };
  C.bgImg = function () {
    var tall = C.H > C.W * 1.05;
    return (tall && C.art.bgTall) ? C.img('bgTall', C.art.bgTall) : C.img('bg', C.art.bg || C.art.bgTall);
  };

  /* ---------- listeners ---------- */
  function on(t, type, fn, o) { t.addEventListener(type, fn, o || false); listeners.push([t, type, fn, o || false]); }
  C.on = on;

  /* ---------- scheduler in game time (respects speed + pause) ---------- */
  C.after = function (sec, fn, tag) { var tk = { at: C.t + Math.max(0, sec), fn: fn, tag: tag || '' }; tasks.push(tk); return tk; };
  C.cancel = function (tag) { for (var i = tasks.length - 1; i >= 0; i--) if (tasks[i] === tag || tasks[i].tag === tag) tasks.splice(i, 1); };
  function runTasks() {
    for (var i = 0; i < tasks.length; i++) {
      var tk = tasks[i];
      if (tk.at <= C.t) { tasks.splice(i, 1); i--; tk.fn(); if (C.destroyed) return; }
    }
  }

  /* ---------- particles ---------- */
  C.particles = parts;
  C.burst = function (x, y, kind, n, o) {
    o = o || {}; var slow = C.reduced ? 0.55 : 1;
    if (C.reduced) n = Math.ceil(n * 0.6);
    for (var i = 0; i < n; i++) {
      var a = o.angle != null ? o.angle + rand(-(o.spread || 0.6), o.spread || 0.6) : rand(0, Math.PI * 2);
      var sp = rand(o.min || 80, o.max || 260) * slow * (o.scale || 1);
      parts.push({
        kind: kind, x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: o.g != null ? o.g : 300,
        life: 0, max: rand(o.lmin || 0.5, o.lmax || 1.0) / slow, size: rand(o.smin || 3, o.smax || 6) * (o.scale || 1),
        rot: rand(0, 6.28), vr: rand(-6, 6), color: o.colors ? pick(o.colors) : '#f6d36b', img: o.img || null,
        tx: o.tx, ty: o.ty, drag: o.drag || 0.9, onArrive: o.onArrive
      });
    }
  };
  /* currency burst that flies to the score chip */
  C.rupeeBurst = function (x, y, n) {
    var r = scoreEl.getBoundingClientRect(), cr = canvas.getBoundingClientRect();
    var tx = r.left - cr.left + 22, ty = r.top - cr.top + r.height / 2;
    var im = C.artImg('rupee'); n = n || 7; var first = true;
    C.burst(x, y, 'rupee', n, { min: 160, max: 340, g: 260, lmin: 1.3, lmax: 1.6, smin: 26, smax: 34, img: ok(im) ? im : null,
      colors: ['#3fae5a', '#4fbf6a'], tx: tx, ty: ty, scale: Math.max(0.7, Math.min(1.2, C.W / 900)),
      onArrive: function () { if (first) { first = false; bumpScore(); } } });
    C.burst(x, y, 'spark', 14, { min: 60, max: 220, g: 120, colors: ['#ffe39a', '#f4c35a', '#fff4d0'], lmin: 0.4, lmax: 0.8 });
  };
  function bumpScore() { scoreEl.classList.remove('gq-bump'); void scoreEl.offsetWidth; scoreEl.classList.add('gq-bump'); }
  function updateParticles(dt) {
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i]; p.life += dt;
      if (p.tx != null && p.life > 0.45) {
        var k = clamp((p.life - 0.45) / (p.max - 0.45), 0, 1), e = k * k;
        p.x = lerp(p.x, p.tx, e * 0.35 + 0.02); p.y = lerp(p.y, p.ty, e * 0.35 + 0.02);
        if (Math.abs(p.x - p.tx) < 8 && Math.abs(p.y - p.ty) < 8) { p.life = p.max; if (p.onArrive) p.onArrive(); }
      } else {
        p.vy += p.g * dt; var d = Math.pow(p.drag, dt * 6); p.vx *= d; p.vy *= d; p.x += p.vx * dt; p.y += p.vy * dt;
      }
      p.rot += p.vr * dt;
      if (p.life >= p.max) { if (p.tx != null && p.onArrive) p.onArrive(); parts.splice(i, 1); }
    }
  }
  function drawParticles() {
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i], a = 1 - p.life / p.max; ctx.save();
      if (p.kind === 'spark') {
        ctx.globalAlpha = clamp(a * 1.4, 0, 1); ctx.strokeStyle = p.color; ctx.lineWidth = Math.max(1.5, p.size * 0.5); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03); ctx.stroke();
      } else if (p.kind === 'puff') {
        ctx.globalAlpha = a * 0.45; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1.6 - a), 0, 6.283); ctx.fill();
      } else if (p.kind === 'leaf') {
        ctx.globalAlpha = clamp(a * 2, 0, 0.9); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, 6.283); ctx.fill();
      } else if (p.kind === 'rupee') {
        ctx.globalAlpha = clamp(a * 3, 0, 1); ctx.translate(p.x, p.y); ctx.rotate(Math.sin(p.rot) * 0.4);
        if (p.img) ctx.drawImage(p.img, -p.size / 2, -p.size / 2, p.size, p.size);
        else { ctx.fillStyle = p.color; ctx.beginPath(); ctx.moveTo(0, -p.size / 2); ctx.lineTo(p.size * 0.3, -p.size * 0.2); ctx.lineTo(p.size * 0.3, p.size * 0.2); ctx.lineTo(0, p.size / 2); ctx.lineTo(-p.size * 0.3, p.size * 0.2); ctx.lineTo(-p.size * 0.3, -p.size * 0.2); ctx.closePath(); ctx.fill(); }
      } else { /* dot */
        ctx.globalAlpha = a; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 6.283); ctx.fill();
      }
      ctx.restore();
    }
  }
  C.drawParticles = drawParticles;
  /* static layers rendered once per size into an offscreen canvas (cheap redraw every frame) */
  var layers = {};
  C.layer = function (name, key, w, h, fn) {
    var L = layers[name]; key = key + '|' + w + 'x' + h + '@' + C.dpr;
    if (!L || L.key !== key) {
      var c = L ? L.c : document.createElement('canvas'); c.width = Math.max(1, Math.round(w * C.dpr)); c.height = Math.max(1, Math.round(h * C.dpr));
      var x = c.getContext('2d'); x.setTransform(C.dpr, 0, 0, C.dpr, 0, 0); fn(x, w, h); L = layers[name] = { c: c, key: key };
    }
    return L.c;
  };
  C.addShake = function (amt) { if (!C.reduced) C.shake = Math.max(C.shake, amt); };

  /* ---------- feedback ---------- */
  C.sfx = function (name) { try { if (typeof opts.sfx === 'function') opts.sfx(name); } catch (e) { /* host sfx is optional */ } };
  function speakOne(text, o) {
    return new Promise(function (res) {
      var done = false; function fin() { if (!done) { done = true; res(); } }
      var limit = Math.min(9, 1.2 + String(text).length * 0.09); var startedAt = C.realT;
      var w = { check: function () { return done || C.destroyed || C.realT - startedAt > limit; } };
      waiters.push({ w: w, fin: fin });
      try {
        var p = typeof opts.speak === 'function' ? opts.speak(text, o || {}) : null;
        if (p && typeof p.then === 'function') p.then(fin, fin); else fin();
      } catch (e) { fin(); }
    });
  }
  var waiters = [];
  function checkWaiters() { for (var i = waiters.length - 1; i >= 0; i--) { if (waiters[i].w.check()) { var f = waiters[i].fin; waiters.splice(i, 1); f(); } } }
  /* speak a sequence; a newer say() cancels the rest of an older one */
  C.say = function (list, gapMs) {
    var tok = ++speakTok, i = 0;
    function next() {
      if (tok !== speakTok || C.destroyed || i >= list.length) return;
      var it = list[i++]; speakOne(it.text, it.opts).then(function () { if (tok === speakTok && !C.destroyed) next(); });
    }
    next();
  };
  C.stopSpeech = function () { speakTok++; };
  C.toast = function (text, kind, ms) {
    if (C.game && C.game.toastTop) toastEl.style.top = Math.round(C.game.toastTop()) + 'px';
    toastEl.textContent = text; toastEl.className = 'gq-toast is-on' + (kind ? ' gq-toast--' + kind : '');
    toastUntil = C.realT + (ms || 1800) / 1000; sr.textContent = text;
  };
  C.hideToast = function () { toastUntil = 0; toastEl.className = 'gq-toast'; };
  C.announce = function (t) { sr.textContent = t; };

  /* ---------- HUD ---------- */
  C.setProgress = function (label) { progEl.textContent = label; };
  C.updateHud = function () {
    scoreNum.textContent = String(C.score);
    if (heartsEl) {
      heartsEl.innerHTML = '';
      for (var i = 0; i < 3; i++) {
        var hcls = 'gq-heart' + (i < C.hearts ? '' : ' is-empty');
        if (C.art.heart) { var im = mk('img', hcls + ' gq-heart--img', heartsEl); im.alt = ''; im.src = C.art.heart; im.draggable = false; }
        else mk('span', hcls, heartsEl);
      }
    }
  };
  C.updateHud();

  /* ---------- events ---------- */
  function emit(ev) {
    if (typeof opts.onEvent !== 'function') return;
    try { opts.onEvent(ev); } catch (e) { if (window.console) console.warn('[gq] onEvent handler threw', e); }
  }
  C.emitStart = function () { emit({ type: 'start', game: cfg.id, total: C.total, level: C.level, demo: C.mode === 'demo' }); };
  /* a result counts as demo if any part of that item was played by the demo */
  C.emitResult = function (ev) { ev.demo = C.mode === 'demo' || C.itemDemo; emit(ev); };
  C.nextItem = function () { C.index++; C.itemDemo = C.mode === 'demo'; };
  C.stars = function () { var r = C.total ? C.score / C.total : 0; return r >= 0.85 ? 3 : r >= 0.5 ? 2 : 1; };
  C.finish = function (o) {
    if (C.done) return; o = o || {};
    C.done = true;
    var stars = C.stars();
    emit({ type: 'finish', score: C.score, total: C.total, stars: stars, demo: C.mode === 'demo' || C.anyDemo });
    C.sfx(o.kindEnd ? 'page' : 'levelup');
    showFinish(stars, o);
  };
  function starRow(parent, n) {
    var row = mk('div', 'gq-stars', parent); row.setAttribute('aria-label', n + ' of 3 stars');
    for (var i = 0; i < 3; i++) { var s = mk('span', 'gq-star' + (i < n ? ' is-on' : ''), row); s.style.animationDelay = (0.25 + i * 0.22) + 's'; }
  }
  function showFinish(stars, o) {
    overlay.innerHTML = ''; overlay.className = 'gq-overlay is-on';
    var card = mk('div', 'gq-card gq-card--finish', overlay);
    var img = C.art.heroCheer || C.art.hero;
    if (img) { var im = mk('img', 'gq-card__hero', card); im.alt = ''; im.src = img; im.draggable = false; }
    var body = mk('div', 'gq-card__body', card);
    var title = o.kindEnd ? 'Great try!' : C.mode === 'demo' ? 'Demo complete' : stars === 3 ? 'Amazing!' : stars === 2 ? 'Well done!' : 'Nice work!';
    mk('h2', 'gq-card__title', body, title);
    starRow(body, stars);
    var line = o.kindEnd ? "Great try! Let's practice and run again." : (o.line || ('You got ' + C.score + ' of ' + C.total + '.'));
    mk('p', 'gq-card__text', body, line);
    if (!o.kindEnd && o.sub) mk('p', 'gq-card__sub', body, o.sub);
    C.announce(title + ' ' + line);
  }
  C.showPauseCard = function () {
    overlay.innerHTML = ''; overlay.className = 'gq-overlay is-on';
    var card = mk('div', 'gq-card gq-card--pause', overlay); var body = mk('div', 'gq-card__body', card);
    mk('h2', 'gq-card__title', body, 'Paused');
    mk('p', 'gq-card__text', body, 'Take a breath. Ready when you are!');
    var b = mk('button', 'gq-btn gq-btn--primary', body, 'Keep going'); b.type = 'button';
    on(b, 'click', function (e) { e.stopPropagation(); api.resume(); });
  };

  /* ---------- pause / mode ---------- */
  function pause(why) {
    if (C.paused || C.done || C.destroyed) return; C.paused = true; C.pauseWhy = why || 'user';
    C.stopSpeech(); C.showPauseCard(); pauseBtn.setAttribute('aria-label', 'Resume');
    if (C.game && C.game.onPause) C.game.onPause();
  }
  function resume() {
    if (!C.paused || C.destroyed) return; C.paused = false; C.pauseWhy = '';
    if (!C.done) { overlay.className = 'gq-overlay'; overlay.innerHTML = ''; }
    pauseBtn.setAttribute('aria-label', 'Pause'); last = 0;
    if (C.game && C.game.onResume) C.game.onResume();
  }
  function setMode(m) {
    m = m === 'demo' ? 'demo' : 'play';
    if (m === C.mode || C.destroyed) return;
    C.mode = m; if (m === 'demo') { C.itemDemo = true; C.anyDemo = true; }
    root.classList.toggle('is-demo', m === 'demo');
    if (C.game && C.game.onMode) C.game.onMode(m);
    try { root.focus({ preventScroll: true }); } catch (e) { /* old browsers */ }
  }
  root.classList.toggle('is-demo', C.mode === 'demo');

  /* ---------- input ---------- */
  function keyAllowed(e) {
    var ae = document.activeElement;
    if (!ae || ae === document.body || ae === document.documentElement || root.contains(ae)) return true;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) || ae.isContentEditable) return false;
    if ((e.key === ' ' || e.key === 'Enter') && /^(BUTTON|A)$/.test(ae.tagName)) return false;
    var other = ae.closest && ae.closest('.gq-game'); if (other && other !== root) return false;
    return true;
  }
  on(window, 'keydown', function (e) {
    if (C.destroyed || e.metaKey || e.ctrlKey || e.altKey || !keyAllowed(e)) return;
    if (e.key === 'Escape' || e.key === 'Esc') { if (C.paused) resume(); else pause('user'); e.preventDefault(); return; }
    if (C.paused) { if (e.key === 'Enter' || e.key === ' ') { resume(); e.preventDefault(); } return; }
    if (C.done) return;
    if (C.mode === 'demo') { if (e.key.length === 1 || /^Arrow|Enter|Backspace/.test(e.key)) demoNag(); return; }
    if (C.game && C.game.onKey && C.game.onKey(e.key, e, true)) e.preventDefault();
  });
  on(window, 'keyup', function (e) {
    if (C.destroyed || C.paused || C.done || C.mode === 'demo') return;
    if (C.game && C.game.onKeyUp) C.game.onKeyUp(e.key, e);
  });
  function demoNag() {
    if (C.realT - demoNagAt < 3) return; demoNagAt = C.realT;
    C.toast('This is the demo. Press \u25B6 Play to take over!', 'info', 2200);
  }
  function pt(e) { var r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  var activePtr = null;
  on(canvas, 'pointerdown', function (e) {
    if (C.destroyed || C.paused || C.done) return;
    try { root.focus({ preventScroll: true }); } catch (er) { /* ignore */ }
    if (C.mode === 'demo') { demoNag(); return; }
    if (activePtr != null && activePtr !== e.pointerId) return;
    activePtr = e.pointerId; try { canvas.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    var p = pt(e); if (C.game && C.game.onPointer) C.game.onPointer('down', p.x, p.y, e); e.preventDefault();
  });
  on(canvas, 'pointermove', function (e) {
    if (C.destroyed || C.paused || C.mode === 'demo') return;
    var p = pt(e); if (C.game && C.game.onPointer) C.game.onPointer(activePtr === e.pointerId ? 'move' : 'hover', p.x, p.y, e);
  });
  function up(e) {
    if (activePtr !== e.pointerId) return; activePtr = null;
    if (C.destroyed || C.paused || C.mode === 'demo') { if (C.game && C.game.onPointer) C.game.onPointer('cancel', 0, 0, e); return; }
    var p = pt(e); if (C.game && C.game.onPointer) C.game.onPointer(e.type === 'pointercancel' ? 'cancel' : 'up', p.x, p.y, e);
  }
  on(canvas, 'pointerup', up); on(canvas, 'pointercancel', up);
  on(canvas, 'contextmenu', function (e) { e.preventDefault(); });
  on(pauseBtn, 'click', function (e) { e.stopPropagation(); if (C.paused) resume(); else pause('user'); });
  if (speakBtn) on(speakBtn, 'click', function (e) { e.stopPropagation(); C.sfx('tap'); if (C.game && C.game.onSpeak) C.game.onSpeak(); });
  on(document, 'visibilitychange', function () {
    if (document.hidden) pause('hidden');
    else if (C.paused && C.pauseWhy === 'hidden' && C.mode === 'demo') resume();
  });

  /* ---------- size ---------- */
  function measure() {
    var r = root.getBoundingClientRect();
    var W = Math.max(200, Math.round(r.width)), H = Math.max(200, Math.round(r.height));
    var dpr = clamp(window.devicePixelRatio || 1, 1, 2.5);
    if (W === C.W && H === C.H && dpr === C.dpr) return;
    C.W = W; C.H = H; C.dpr = dpr; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    C.phone = W < 600; titleEl.style.display = W < 560 ? 'none' : '';
    root.classList.toggle('gq-narrow', W < 600);
    if (C.game && C.game.layout) C.game.layout();
  }
  C.measure = measure;

  /* ---------- loop ---------- */
  function frame(ts) {
    if (C.destroyed) return; raf = requestAnimationFrame(frame);
    var dtR = last ? Math.min(0.1, Math.max(0, (ts - last) / 1000)) : 0.016; last = ts; C.realT += dtR;
    checkWaiters();
    if (toastUntil && C.realT > toastUntil) C.hideToast();
    if (!C.paused) {
      var dt = dtR * C.speed, n = Math.max(1, Math.ceil(dt / 0.034)), sd = dt / n;
      for (var i = 0; i < n && !C.destroyed; i++) {
        C.t += sd; runTasks(); if (C.destroyed) return;
        if (C.game && C.game.update) C.game.update(sd); updateParticles(sd);
      }
      C.shake = Math.max(0, C.shake - dt * 30);
    }
    if (C.destroyed) return;
    ctx.setTransform(C.dpr, 0, 0, C.dpr, 0, 0);
    if (C.shake > 0.1) ctx.translate(rand(-C.shake, C.shake), rand(-C.shake, C.shake));
    if (C.game && C.game.draw) C.game.draw(ctx);
  }

  var api = {
    setMode: setMode,
    getState: function () { return { mode: C.mode, index: Math.min(C.index, C.total), total: C.total, score: C.score, hearts: C.hearts, done: C.done }; },
    pause: function () { pause('api'); },
    resume: resume,
    destroy: function () {
      if (C.destroyed) return; C.destroyed = true; cancelAnimationFrame(raf); C.stopSpeech();
      tasks.length = 0; parts.length = 0; waiters.length = 0;
      for (var i = 0; i < listeners.length; i++) listeners[i][0].removeEventListener(listeners[i][1], listeners[i][2], listeners[i][3]);
      listeners.length = 0; if (ro) { ro.disconnect(); ro = null; }
      if (C.game && C.game.destroy) C.game.destroy();
      if (root.parentNode) root.parentNode.removeChild(root);
      C.game = null; imgs = {}; layers = {};
    }
  };
  if (opts.debug) api.debug = function () { return C.debug ? C.debug() : null; };
  C.api = api;
  C.start = function (game) {
    C.game = game; el.appendChild(root);
    canvas.style.position = 'absolute'; canvas.style.left = '0'; canvas.style.top = '0'; canvas.style.width = '100%'; canvas.style.height = '100%';
    if (window.getComputedStyle(root).position === 'static') { // games.css missing: keep a sane box
      root.style.position = 'relative'; root.style.display = 'block'; root.style.width = '100%'; root.style.height = 'min(70vh, 640px)'; root.style.overflow = 'hidden';
    }
    measure();
    if (typeof ResizeObserver === 'function') { ro = new ResizeObserver(function () { measure(); }); ro.observe(root); }
    else on(window, 'resize', measure);
    try { root.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    raf = requestAnimationFrame(frame);
    C.emitStart();
    if (game.begin) game.begin();
    if (!C.total) C.finish({ line: 'No items yet.' });
    return api;
  };
  return C;
}

/* ---- Hookshot Speller (grove: Grapple Speller) ---- */
var HS_CONFUSE = { a: ['e', 'y', 'i', 'u'], e: ['i', 'a', 'y'], i: ['e', 'y', 'a'], o: ['u', 'a', 'w'], u: ['o', 'w'], y: ['i', 'e'],
  c: ['k', 's'], k: ['c', 'q'], s: ['c', 'z'], z: ['s'], f: ['v', 'p'], v: ['f', 'w'], g: ['j', 'q'], j: ['g'], m: ['n'], n: ['m', 'u'],
  b: ['d', 'p'], d: ['b', 't'], p: ['q', 'b'], q: ['p', 'k'], t: ['d', 'f'], w: ['u', 'v'], h: ['n', 'k'], l: ['i', 'r'], r: ['w', 'l'], x: ['k', 's'] };
var HS_SORT = { ai: ['y', 'e'], ay: ['i', 'e'], 'a_e': ['i', 'y'], 'a-e': ['i', 'y'], ee: ['a', 'i'], ea: ['e', 'y'], 'e_e': ['a'], ie: ['e', 'y'],
  igh: ['e', 'y'], 'i_e': ['g', 'h'], oa: ['w', 'e'], ow: ['a', 'e'], 'o_e': ['a', 'w'], ue: ['o', 'w'], ew: ['u', 'o'], oo: ['u', 'e'],
  ou: ['w'], oi: ['y'], oy: ['i'], ar: ['e'], er: ['i', 'u'], ir: ['e', 'u'], ur: ['e', 'i'], or: ['e', 'a'], kn: ['n'], wr: ['r'],
  mb: ['m'], double: ['e'], silent: ['e', 'h'], ph: ['f'], ck: ['k', 'c'], tch: ['c', 'h'], dge: ['j', 'g'] };
var HS_FILL = 'abcdefghiklmnoprstuvwy';
var HS_MISS_LINES = ['Hmm, not that one. Try again!', 'So close! Look for the golden ring.', 'Let me help with this one!'];

function hsDecoys(word, sort, count) {
  var inWord = {}, out = [], i, k;
  for (i = 0; i < word.length; i++) inWord[word[i]] = 1;
  function add(ch) { if (ch && ch.length === 1 && /[a-z]/.test(ch) && !inWord[ch] && out.indexOf(ch) < 0) out.push(ch); }
  var sk = String(sort || '').toLowerCase().split(/[\s,/]+/);
  for (i = 0; i < sk.length; i++) (HS_SORT[sk[i]] || []).forEach(add);
  if (/(.)\1/.test(word)) add(word.match(/(.)\1/)[1] === 'l' ? 'r' : 'e');
  var conf = [];
  for (i = 0; i < word.length; i++) (HS_CONFUSE[word[i]] || []).forEach(function (c) { conf.push(c); });
  shuffle(conf).forEach(add);
  var fill = shuffle(HS_FILL.split(''));
  for (k = 0; k < fill.length && out.length < count; k++) add(fill[k]);
  return out.slice(0, count);
}

function mountHookshot(el, opts) {
  var C = makeCore(el, opts, { id: 'hookshot', title: opts && opts.skin === 'grove' ? 'Grapple Speller' : 'Hookshot Speller', speakBtn: true,
    help: 'Spell the word you hear. Tap a letter tile, or type the letter, or aim with the arrow keys and press Space.' });
  var L = C.level, tool = C.skin === 'grove' ? 'grapple' : 'hookshot';
  var P = { decoys: [2, 3, 5, 6, 8][L - 1], cross: [17, 14, 12, 10, 8.5][L - 1] };
  var g = {};
  var TS = 64, SS = 56, rows = 1, slotsTop = 70, slotsBottom = 140, bandTop = 200, bandBot = 400, heroH = 150, hx = 0, hy = 0, cx = 0;
  var lanes = [], margin = 128, loopLen = 600;
  var word = '', item = null, slot = 0, filled = [], slotPop = [], slotShake = 0, slotMiss = 0, misses = 0, helped = false;
  var decoys = [], phase = 'idle', phaseT = 0, scrollT = 0, wordOk = false, heroPose = 'hero', poseUntil = 0;
  var aimA = 0, aimDir = 0, aimLock = null, lastAimInput = -99, hoverAim = false;
  var chain = { st: 'idle', x: 0, y: 0, dx: 0, dy: -1, target: null, carry: null, carrySlot: -1, len: 0 };
  var flying = [], fairy = null, queue = [], tileCache = {}, fontsReady = false;
  var ai = { wait: 0, target: null, aimT: 0, missUsed: false };
  var t0 = 0;

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!C.destroyed) { fontsReady = true; tileCache = {}; } });

  /* ---------- tiles ---------- */
  function tileImg(letter, mat, s) {
    var key = letter + mat + s + (fontsReady ? 'f' : '') + C.dpr;
    if (tileCache[key]) return tileCache[key];
    var pad = Math.ceil(s * 0.08), size = s + pad * 2, c = document.createElement('canvas');
    c.width = Math.ceil(size * C.dpr); c.height = Math.ceil(size * C.dpr);
    var x = c.getContext('2d'); x.scale(C.dpr, C.dpr); x.translate(pad, pad);
    var r = s * 0.2, gr = x.createLinearGradient(0, 0, s * 0.3, s);
    if (mat === 'stone') { gr.addColorStop(0, '#b6bcc0'); gr.addColorStop(0.5, '#8d959c'); gr.addColorStop(1, '#5f676f'); }
    else { gr.addColorStop(0, '#c08a52'); gr.addColorStop(0.5, '#93602f'); gr.addColorStop(1, '#6a4120'); }
    rrect(x, 0, 0, s, s, r); x.fillStyle = gr; x.fill();
    x.save(); rrect(x, 0, 0, s, s, r); x.clip();
    var seed = letter.charCodeAt(0) * 9301 + (mat === 'stone' ? 7 : 3);
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    if (mat === 'stone') {
      for (var i = 0; i < 26; i++) { x.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,.10)' : 'rgba(30,35,40,.14)'; x.beginPath(); x.arc(rnd() * s, rnd() * s, 0.6 + rnd() * 1.8, 0, 6.283); x.fill(); }
      x.strokeStyle = 'rgba(40,44,50,.35)'; x.lineWidth = 1; x.beginPath(); var sx = s * (0.6 + rnd() * 0.3); x.moveTo(sx, 0); x.lineTo(sx - s * 0.08, s * 0.18); x.lineTo(sx + s * 0.02, s * 0.3); x.stroke();
      x.fillStyle = 'rgba(90,140,70,.35)'; x.beginPath(); x.ellipse(s * 0.15, s * 0.92, s * 0.22, s * 0.1, 0, 0, 6.283); x.fill();
    } else {
      x.lineWidth = 1.2;
      for (var j = 0; j < 6; j++) {
        var yy = s * (0.1 + j * 0.16 + rnd() * 0.05); x.strokeStyle = 'rgba(60,32,12,' + (0.18 + rnd() * 0.15) + ')';
        x.beginPath(); x.moveTo(-2, yy); x.bezierCurveTo(s * 0.3, yy + (rnd() - 0.5) * 8, s * 0.7, yy + (rnd() - 0.5) * 8, s + 2, yy + (rnd() - 0.5) * 4); x.stroke();
      }
      x.fillStyle = 'rgba(60,32,12,.3)'; x.beginPath(); x.ellipse(s * (0.2 + rnd() * 0.6), s * (0.75 + rnd() * 0.15), 3, 1.8, 0.3, 0, 6.283); x.fill();
    }
    var sh = x.createLinearGradient(0, 0, 0, s); sh.addColorStop(0, 'rgba(255,236,190,.28)'); sh.addColorStop(0.35, 'rgba(255,236,190,0)'); sh.addColorStop(1, 'rgba(20,10,0,.28)');
    x.fillStyle = sh; x.fillRect(0, 0, s, s); x.restore();
    rrect(x, 1.5, 1.5, s - 3, s - 3, r - 1); x.lineWidth = 3; var bv = x.createLinearGradient(0, 0, s, s);
    bv.addColorStop(0, 'rgba(255,238,200,.65)'); bv.addColorStop(0.5, 'rgba(255,238,200,.05)'); bv.addColorStop(1, 'rgba(25,12,2,.55)'); x.strokeStyle = bv; x.stroke();
    rrect(x, 0, 0, s, s, r); x.lineWidth = 1.5; x.strokeStyle = mat === 'stone' ? 'rgba(35,40,46,.8)' : 'rgba(50,26,8,.85)'; x.stroke();
    x.font = font(900, s * 0.62, FONT_B); x.textAlign = 'center'; x.textBaseline = 'middle';
    var ly = s * 0.53; x.fillStyle = 'rgba(25,12,2,.75)'; x.fillText(letter, s / 2 - 1, ly - 1.5);
    x.fillStyle = 'rgba(255,240,205,.35)'; x.fillText(letter, s / 2 + 1, ly + 1.5);
    x.fillStyle = mat === 'stone' ? '#fff6dc' : '#fbe9c2'; x.fillText(letter, s / 2, ly);
    var res = { c: c, pad: pad, size: size }; tileCache[key] = res; return res;
  }
  function drawTile(ctx, letter, mat, x, y, s, rot, sc) {
    var ti = tileImg(letter, mat, Math.round(s / 4) * 4); var d = ti.size * s / (Math.round(s / 4) * 4);
    ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (sc && sc !== 1) ctx.scale(sc, sc);
    ctx.drawImage(ti.c, -d / 2, -d / 2, d, d); ctx.restore();
  }
  function newTile(letter) { return { letter: letter, mat: Math.random() < 0.5 ? 'wood' : 'stone', bounce: 0, bv: 0, wob: 0, flip: 0, ph: rand(0, 6.28) }; }

  /* ---------- lanes / seats ---------- */
  function seatX(lane, i) {
    var f = (lane.off + i / lane.n) % 1;
    return lane.dir > 0 ? -margin + f * loopLen : C.W + margin - f * loopLen;
  }
  function buildLanes(keep) {
    var nL = clamp(Math.floor((bandBot - bandTop) / (TS * 1.12)), 2, 4);
    var old = [];
    if (keep) lanes.forEach(function (ln) { ln.seats.forEach(function (s) { if (s.tile) old.push(s.tile); }); });
    lanes = [];
    var spd = [1, 0.84, 1.12, 0.93], gap = (bandBot - bandTop) / nL;
    for (var l = 0; l < nL; l++) {
      var n = Math.max(3, Math.floor(loopLen / (TS * 1.55)));
      var ln = { y: bandTop + gap * (l + 0.5), dir: l % 2 ? -1 : 1, n: n, off: Math.random(), seats: [], v: spd[l] / P.cross * (C.W + 2 * margin) / loopLen, prevF: [] };
      for (var i = 0; i < n; i++) { ln.seats.push({ tile: null }); ln.prevF.push(0); }
      lanes.push(ln);
    }
    if (keep && old.length) placeTiles(old);
  }
  function allSeats() { var a = []; lanes.forEach(function (ln) { ln.seats.forEach(function (s, i) { a.push({ lane: ln, i: i, seat: s }); }); }); return a; }
  function placeTiles(tiles) {
    var seats = shuffle(allSeats()), on = [], off = [];
    seats.forEach(function (r) { var x = seatX(r.lane, r.i); (x > TS && x < C.W - TS ? on : off).push(r); });
    var order = on.concat(off);
    // keep spacing: avoid neighbours both filled when possible
    order.sort(function (a, b) { return (a.i % 2) - (b.i % 2); });
    for (var k = 0; k < tiles.length && k < order.length; k++) order[k].seat.tile = tiles[k];
  }
  function presentCounts() {
    var m = {}, n = 0;
    lanes.forEach(function (ln) { ln.seats.forEach(function (s) { if (s.tile) { m[s.tile.letter] = (m[s.tile.letter] || 0) + 1; n++; } }); });
    return { m: m, n: n };
  }
  function remainingLetters() { var r = []; for (var i = slot; i < word.length; i++) if (/[a-z]/.test(word[i])) r.push(word[i]); return r; }
  function population() { var u = {}; for (var i = 0; i < word.length; i++) if (/[a-z]/.test(word[i])) u[word[i]] = 1; var nu = Object.keys(u).length; return nu + P.decoys + Math.max(2, Math.round(C.W / 240)); }
  function chooseLetter() {
    var pc = presentCounts(), rem = remainingLetters(), i, miss = [];
    for (i = 0; i < rem.length; i++) if (!pc.m[rem[i]] && miss.indexOf(rem[i]) < 0) miss.push(rem[i]);
    if (miss.length) return miss[0] === rem[0] ? miss[0] : pick(miss);
    var dp = 0; decoys.forEach(function (d) { dp += pc.m[d] || 0; });
    if (dp < P.decoys && decoys.length) {
      var fresh = decoys.filter(function (d) { return !pc.m[d]; });
      return pick(fresh.length ? fresh : decoys);
    }
    if (rem.length) return pick(rem);
    return pick(decoys.length ? decoys : ['e']);
  }
  function targetable(x) { return x > TS * 0.55 && x < C.W - TS * 0.55; }
  function tilePos(ln, i) { var s = ln.seats[i]; var t = s.tile; return { x: seatX(ln, i), y: ln.y + (t ? t.bounce + Math.sin(C.t * 1.6 + t.ph) * 3 : 0) }; }
  function ensureNext() {
    if (phase !== 'spell' || slot >= word.length) return;
    var need = word[slot], have = false;
    lanes.forEach(function (ln) {
      ln.seats.forEach(function (s, i) {
        if (have || !s.tile || s.tile.letter !== need) return;
        var x = seatX(ln, i);
        if (ln.dir > 0 ? x < C.W - TS * 0.8 : x > TS * 0.8) have = true; // on screen with room left, or still entering
      });
    });
    if (have) return;
    var best = null, bd = 1e9;
    lanes.forEach(function (ln) {
      ln.seats.forEach(function (s, i) {
        var x = seatX(ln, i), d;
        if (ln.dir > 0) d = x < -TS * 0.6 ? (-TS * 0.6 - x) : 1e9; else d = x > C.W + TS * 0.6 ? (x - C.W - TS * 0.6) : 1e9;
        if (d < bd) { bd = d; best = s; }
      });
    });
    if (best) best.tile = newTile(need);
  }

  /* ---------- layout ---------- */
  g.layout = function () {
    var W = C.W, H = C.H;
    TS = clamp(Math.round(Math.min(W, H) * 0.11), 56, 72);
    cx = W / 2; slotsTop = (C.phone ? 66 : 66);
    var n = Math.max(1, word.length || 5);
    rows = 1; SS = Math.min(TS, Math.floor((W - 40) / n) - 6);
    if (SS < 38 && n > 7) { rows = 2; SS = Math.min(TS, Math.floor((W - 40) / Math.ceil(n / 2)) - 6); }
    SS = Math.max(30, SS);
    slotsBottom = slotsTop + rows * SS + (rows - 1) * 8 + 22;
    heroH = clamp(H * (C.phone ? 0.25 : 0.27), 110, 200);
    hx = cx + heroH * 0.16; hy = H - 10 - heroH * 0.47;
    bandTop = slotsBottom + TS * 0.7; bandBot = H - heroH - 14;
    if (bandBot - bandTop < TS * 2.2) { bandBot = bandTop + TS * 2.2; }
    margin = TS * 2.2; loopLen = W + 2 * margin;
    chain.target = null; ai.target = null;
    buildLanes(true);
  };

  /* ---------- word flow ---------- */
  function startWord() {
    item = C.items[C.index] || {}; word = String(item.w || '').toLowerCase().trim();
    filled = []; slotPop = [];
    for (var i = 0; i < word.length; i++) { filled.push(/[a-z]/.test(word[i]) ? null : word[i]); slotPop.push(0); }
    slot = 0; skipNonLetters(); slotMiss = 0; misses = 0; helped = false; wordOk = false; queue = []; ai.missUsed = false; ai.target = null; ai.wait = C.t + rand(1.2, 1.8);
    decoys = hsDecoys(word, item.sort, P.decoys);
    g.layout();
    // re-letter the conveyor for the new word (tiles flip over to their new letters)
    lanes.forEach(function (ln) { ln.seats.forEach(function (s) { s.tile = null; }); });
    var tiles = [], u = {}, pop = population(), k;
    for (k = 0; k < word.length; k++) if (/[a-z]/.test(word[k]) && !u[word[k]]) { u[word[k]] = 1; tiles.push(newTile(word[k])); }
    for (k = 0; k < decoys.length; k++) tiles.push(newTile(decoys[k]));
    var wl = Object.keys(u);
    while (tiles.length < pop && wl.length) tiles.push(newTile(pick(wl)));
    tiles.forEach(function (t) { t.flip = 1; });
    placeTiles(shuffle(tiles));
    phase = 'spell'; phaseT = C.t;
    C.setProgress('Word ' + (C.index + 1) + ' of ' + C.total);
    C.announce('Word ' + (C.index + 1) + ' of ' + C.total + '. Listen and spell it.');
    speakWord();
  }
  function speakWord() {
    var list = [{ text: item.w }]; if (item.s) list.push({ text: item.s, opts: { sentence: true } }); list.push({ text: item.w });
    C.say(list);
  }
  function skipNonLetters() { while (slot < word.length && !/[a-z]/.test(word[slot])) slot++; }
  function neededLetter() { return slot < word.length ? word[slot] : null; }
  function slotXY(i) {
    var n = word.length, perRow = rows === 2 ? Math.ceil(n / 2) : n, r = rows === 2 && i >= perRow ? 1 : 0, j = r ? i - perRow : i;
    var cnt = r ? n - perRow : perRow, w = cnt * SS + (cnt - 1) * 6;
    return { x: cx - w / 2 + j * (SS + 6) + SS / 2, y: slotsTop + 11 + r * (SS + 8) + SS / 2 };
  }
  function landed(i, letter) {
    filled[i] = letter; slotPop[i] = 1; C.sfx('tap');
    var p = slotXY(i); C.burst(p.x, p.y, 'spark', 10, { min: 60, max: 180, g: 100, colors: ['#ffe39a', '#f4c35a', '#fff4d0'], lmin: 0.3, lmax: 0.6 });
    var all = true; for (var k = 0; k < filled.length; k++) if (filled[k] == null) all = false;
    if (all && phase === 'spell') wordDone();
  }
  function wordDone() {
    phase = 'scroll'; phaseT = C.t; scrollT = 0; wordOk = misses <= 1 && !helped;
    queue = []; aimDir = 0;
    C.emitResult({ type: 'word', w: item.w, correct: wordOk, misses: misses, helped: helped });
    if (wordOk) {
      C.score++; C.updateHud(); C.sfx('correct');
      C.after(0.25, function () { C.rupeeBurst(cx, scrollCenterY(), 6); C.sfx('rupee'); }, 'w');
    } else C.sfx('page');
    heroPose = 'heroCheer'; poseUntil = C.t + 2.4;
    C.announce((wordOk ? 'You got it! ' : 'Nice work! ') + item.w + (item.d ? ': ' + item.d : ''));
    C.after(C.mode === 'demo' ? 2.3 : 2.9, nextWord, 'w');
  }
  function nextWord() {
    if (phase !== 'scroll') return; C.cancel('w');
    C.nextItem();
    if (C.index >= C.total) { phase = 'done'; C.index = C.total; C.finish({ line: 'You spelled ' + C.score + ' of ' + C.total + (C.total === 1 ? ' word' : ' words') + ' like a pro.' }); return; }
    startWord();
  }
  function scrollCenterY() { return (bandTop + bandBot) / 2; }

  /* ---------- hookshot ---------- */
  function handTip() { return { x: hx + Math.sin(aimA) * TS * 0.58, y: hy - Math.cos(aimA) * TS * 0.58 }; }
  function fireAt(ln, i) {
    if (chain.st !== 'idle' || phase !== 'spell') return false;
    var s = ln.seats[i]; if (!s.tile) return false;
    var p = tilePos(ln, i); aimA = clamp(Math.atan2(p.x - hx, hy - p.y), -1.45, 1.45);
    var tp = handTip(); chain.st = 'out'; chain.x = tp.x; chain.y = tp.y; chain.target = { ln: ln, i: i, tile: s.tile }; chain.carry = null;
    C.sfx('select'); return true;
  }
  function fireDir() {
    if (chain.st !== 'idle' || phase !== 'spell') return;
    var tp = handTip(); chain.st = 'out'; chain.x = tp.x; chain.y = tp.y; chain.target = null; chain.dx = Math.sin(aimA); chain.dy = -Math.cos(aimA); chain.carry = null;
    C.sfx('select');
  }
  function reach(ln, i) {
    var s = ln.seats[i], t = s.tile; if (!t) { chain.st = 'back'; return; }
    var need = neededLetter();
    if (need && t.letter === need) {
      s.tile = null; chain.carry = t; chain.carrySlot = slot; slot++; skipNonLetters(); slotMiss = 0; chain.st = 'back';
      C.burst(chain.x, chain.y, 'spark', 8, { min: 50, max: 160, g: 80, colors: ['#ffe39a', '#fff4d0'], lmin: 0.25, lmax: 0.5 });
      ensureNext();
    } else {
      t.bv = -260; t.wob = 1; chain.st = 'back'; misses++; slotMiss++; slotShake = 1; C.sfx('wrong');
      heroPose = 'heroThink'; poseUntil = C.t + 1.1;
      C.burst(chain.x, chain.y, 'puff', 5, { min: 20, max: 60, g: -20, colors: ['#e9dcc0', '#cdbf9f'], smin: 6, smax: 10, lmin: 0.5, lmax: 0.8 });
      C.toast(HS_MISS_LINES[Math.min(slotMiss, 3) - 1], 'wrong', 1700);
      if (slotMiss >= 3) autoFill();
    }
  }
  function autoFill() {
    if (slot >= word.length) return;
    helped = true; var si = slot, letter = word[si]; slot++; skipNonLetters(); slotMiss = 0;
    var p = slotXY(si);
    fairy = { t: 0, dur: 1.0, x0: hx - heroH * 0.3, y0: hy - heroH * 0.3, x1: p.x, y1: p.y, slot: si, letter: letter };
    C.sfx('secret'); ensureNext();
  }
  function updateChain(dt) {
    var CS = TS * 26, tp = handTip();
    if (chain.st === 'out') {
      var tgt = chain.target;
      if (tgt && tgt.ln.seats[tgt.i].tile === tgt.tile) {
        var p = tilePos(tgt.ln, tgt.i), dx = p.x - chain.x, dy = p.y - chain.y, d = Math.sqrt(dx * dx + dy * dy);
        aimA = clamp(Math.atan2(p.x - hx, hy - p.y), -1.45, 1.45);
        if (d < CS * dt + 6) { chain.x = p.x; chain.y = p.y; reach(tgt.ln, tgt.i); }
        else { chain.dx = dx / d; chain.dy = dy / d; chain.x += chain.dx * CS * dt; chain.y += chain.dy * CS * dt; }
      } else {
        chain.target = null; chain.x += chain.dx * CS * dt; chain.y += chain.dy * CS * dt;
        var hit = null, hd = TS * 0.55;
        lanes.forEach(function (ln) { ln.seats.forEach(function (s, i) { if (!s.tile) return; var q = tilePos(ln, i); var dd = Math.hypot(q.x - chain.x, q.y - chain.y); if (dd < hd) { hd = dd; hit = [ln, i]; } }); });
        if (hit) reach(hit[0], hit[1]);
        else if (chain.y < 0 || chain.x < -10 || chain.x > C.W + 10 || chain.y > C.H) chain.st = 'back';
      }
    } else if (chain.st === 'back') {
      var bx = tp.x - chain.x, by = tp.y - chain.y, bd = Math.sqrt(bx * bx + by * by), sp = CS * 0.85 * dt;
      if (bd <= sp + 2) {
        chain.st = 'idle';
        if (chain.carry) {
          var t = chain.carry, si = chain.carrySlot, q = slotXY(si); chain.carry = null;
          flying.push({ tile: t, slot: si, t: 0, dur: 0.38, x0: tp.x, y0: tp.y, x1: q.x, y1: q.y });
        }
      } else { chain.x += bx / bd * sp; chain.y += by / bd * sp; }
    }
  }

  /* ---------- input ---------- */
  function nearestWithLetter(letter) {
    var best = null, bd = 1e9;
    lanes.forEach(function (ln) { ln.seats.forEach(function (s, i) { if (!s.tile || s.tile.letter !== letter) return; var p = tilePos(ln, i); if (!targetable(p.x)) return; var d = Math.hypot(p.x - hx, p.y - hy); if (d < bd) { bd = d; best = [ln, i]; } }); });
    return best;
  }
  function typed(letter) {
    if (phase !== 'spell') return;
    if (queue.length < 14) queue.push({ letter: letter, t: C.t });
  }
  function processQueue() {
    if (chain.st !== 'idle' || !queue.length || phase !== 'spell') return;
    var q = queue[0], hit = nearestWithLetter(q.letter);
    if (hit) { queue.shift(); fireAt(hit[0], hit[1]); return; }
    var need = neededLetter(), waited = C.t - q.t;
    var inWord = word.indexOf(q.letter) >= 0, present = presentCounts().m[q.letter];
    if (q.letter === need) { ensureNext(); if (waited > 8) queue.shift(); return; }
    if (!inWord && !present) { queue.shift(); C.toast('No \u201C' + q.letter + '\u201D tile right now. Try another letter!', 'wrong', 1500); return; }
    if (waited > 1.6) queue.shift();
  }
  function lockTarget() {
    var best = null, bp = TS * 0.95, dx = Math.sin(aimA), dy = -Math.cos(aimA);
    lanes.forEach(function (ln) {
      ln.seats.forEach(function (s, i) {
        if (!s.tile) return; var p = tilePos(ln, i); if (!targetable(p.x)) return;
        var vx = p.x - hx, vy = p.y - hy, along = vx * dx + vy * dy; if (along < 0) return;
        var perp = Math.abs(vx * dy - vy * dx); if (perp < bp) { bp = perp; best = [ln, i]; }
      });
    });
    return best;
  }
  g.onKey = function (key) {
    if (phase === 'scroll') { if ((key === 'Enter' || key === ' ') && C.t - phaseT > 0.7) { nextWord(); return true; } return key === ' '; }
    if (phase !== 'spell') return false;
    if (key === 'ArrowLeft') { aimDir = -1; lastAimInput = C.t; hoverAim = false; return true; }
    if (key === 'ArrowRight') { aimDir = 1; lastAimInput = C.t; hoverAim = false; return true; }
    if (key === ' ' || key === 'ArrowUp') { var lk = lockTarget(); if (lk) fireAt(lk[0], lk[1]); else fireDir(); lastAimInput = C.t; return true; }
    if (key === 'Enter') { speakWord(); return true; }
    if (/^[a-zA-Z]$/.test(key)) { typed(key.toLowerCase()); return true; }
    return false;
  };
  g.onKeyUp = function (key) { if ((key === 'ArrowLeft' && aimDir < 0) || (key === 'ArrowRight' && aimDir > 0)) aimDir = 0; };
  g.onPointer = function (type, x, y, e) {
    if (type === 'hover') {
      if (e.pointerType === 'mouse' && phase === 'spell' && y < hy) { aimA = clamp(Math.atan2(x - hx, hy - y), -1.45, 1.45); hoverAim = true; lastAimInput = C.t; }
      return;
    }
    if (type !== 'down') return;
    if (phase === 'scroll') { if (C.t - phaseT > 0.6) nextWord(); return; }
    if (phase !== 'spell') return;
    var best = null, bd = TS * 0.8;
    lanes.forEach(function (ln) { ln.seats.forEach(function (s, i) { if (!s.tile) return; var p = tilePos(ln, i); var d = Math.hypot(p.x - x, p.y - y); if (d < bd && targetable(p.x)) { bd = d; best = [ln, i]; } }); });
    if (best) { if (chain.st === 'idle') fireAt(best[0], best[1]); else if (queue.length < 4) queue.push({ letter: best[0].seats[best[1]].tile.letter, t: C.t }); return; }
    if (y < hy - 10 && chain.st === 'idle') { aimA = clamp(Math.atan2(x - hx, hy - y), -1.45, 1.45); fireDir(); }
  };
  g.onSpeak = function () { if (item) speakWord(); };
  g.onMode = function (m) { ai.target = null; ai.wait = C.t + 0.5; aimDir = 0; queue = []; };

  /* ---------- demo AI ---------- */
  function demoUpdate(dt) {
    if (phase === 'scroll' || phase !== 'spell') return;
    if (chain.st !== 'idle' || C.t < ai.wait) return;
    var need = neededLetter(); if (!need) return;
    if (ai.target) {
      var tg = ai.target, s = tg[0].seats[tg[1]];
      if (!s.tile || s.tile !== tg[2] || !targetable(tilePos(tg[0], tg[1]).x)) { ai.target = null; return; }
      var p = tilePos(tg[0], tg[1]), want = Math.atan2(p.x - hx, hy - p.y);
      aimA += (want - aimA) * Math.min(1, dt * 7); ai.aimT += dt;
      if (Math.abs(want - aimA) < 0.04 || ai.aimT > 0.7) { fireAt(tg[0], tg[1]); ai.target = null; ai.wait = C.t + rand(0.55, 1.15); }
      return;
    }
    var cands = [], wrong = [];
    lanes.forEach(function (ln) { ln.seats.forEach(function (s2, i) { if (!s2.tile) return; var q = tilePos(ln, i); if (!targetable(q.x) || q.x < TS * 1.2 || q.x > C.W - TS * 1.2) return; (s2.tile.letter === need ? cands : wrong).push([ln, i, s2.tile, Math.hypot(q.x - hx, q.y - hy)]); }); });
    var choice = null;
    if (!ai.missUsed && misses === 0 && wrong.length && Math.random() < 0.16) { ai.missUsed = true; choice = pick(wrong); }
    else if (cands.length) { cands.sort(function (a, b) { return a[3] - b[3]; }); choice = cands[0]; }
    else if (!ai.missUsed) ai.missUsed = Math.random() < 0.01;
    if (choice) { ai.target = choice; ai.aimT = 0; }
  }

  /* ---------- update ---------- */
  g.update = function (dt) {
    // conveyor
    lanes.forEach(function (ln) {
      ln.off = (ln.off + ln.v * dt) % 1;
      for (var i = 0; i < ln.n; i++) {
        var f = (ln.off + i / ln.n) % 1, s = ln.seats[i];
        if (f < ln.prevF[i] - 0.5) { // wrapped: seat is off-screen, re-decide its tile
          if (!(chain.target && chain.target.tile === s.tile)) {
            s.tile = null; var pc = presentCounts();
            if (phase === 'spell' && pc.n < population()) s.tile = newTile(chooseLetter());
          }
        }
        ln.prevF[i] = f;
        var t = s.tile;
        if (t) {
          if (t.bounce || t.bv) { t.bv += 1400 * dt; t.bounce += t.bv * dt; if (t.bounce > 0) { t.bounce = 0; t.bv = t.bv > 120 ? -t.bv * 0.3 : 0; } }
          if (t.wob > 0) t.wob = Math.max(0, t.wob - dt * 1.6);
          if (t.flip > 0) t.flip = Math.max(0, t.flip - dt * 2.2);
        }
      }
    });
    if (phase === 'spell') ensureNext();
    // aim
    if (aimDir) aimA = clamp(aimA + aimDir * 1.7 * dt, -1.45, 1.45);
    aimLock = (phase === 'spell' && chain.st === 'idle') ? lockTarget() : null;
    updateChain(dt);
    if (C.mode === 'demo') demoUpdate(dt); else processQueue();
    // flying tiles
    for (var k = flying.length - 1; k >= 0; k--) {
      var fl = flying[k]; fl.t += dt;
      if (fl.t >= fl.dur) { flying.splice(k, 1); landed(fl.slot, fl.tile.letter); }
    }
    if (fairy) { fairy.t += dt; if (fairy.t >= fairy.dur) { var fs = fairy.slot, fltr = fairy.letter; fairy = null; landed(fs, fltr); } }
    for (var j = 0; j < slotPop.length; j++) if (slotPop[j] > 0) slotPop[j] = Math.max(0, slotPop[j] - dt * 3);
    slotShake = Math.max(0, slotShake - dt * 2.2);
    if (phase === 'scroll') scrollT += dt;
    if (heroPose !== 'hero' && C.t > poseUntil) heroPose = 'hero';
    // ambient leaves
    if (Math.random() < dt * (C.reduced ? 0.4 : 1.2)) {
      C.particles.push({ kind: 'leaf', x: rand(-20, C.W), y: -10, vx: rand(10, 40), vy: rand(20, 45), g: 0, life: 0, max: rand(8, 12), size: rand(4, 7), rot: rand(0, 6), vr: rand(-1.5, 1.5), color: pick(['#9cc06a', '#c9a24a', '#6f9f4a', '#d98a3a']), drag: 1 });
    }
  };

  /* ---------- draw ---------- */
  function drawBg(ctx) {
    var im = C.bgImg(), lay = C.layer('bg', (ok(im) ? im.src : '-') + hx + heroH, C.W, C.H, drawBgStatic);
    ctx.drawImage(lay, 0, 0, C.W, C.H);
  }
  function drawBgStatic(ctx) {
    var W = C.W, H = C.H;
    ctx.fillStyle = '#1d3a26'; ctx.fillRect(0, 0, W, H);
    drawCover(ctx, C.bgImg(), W, H, 0.45);
    var v = ctx.createLinearGradient(0, 0, 0, H);
    v.addColorStop(0, 'rgba(10,25,16,.45)'); v.addColorStop(0.25, 'rgba(10,25,16,.08)'); v.addColorStop(0.75, 'rgba(10,25,16,.12)'); v.addColorStop(1, 'rgba(10,25,16,.55)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    var rg = ctx.createRadialGradient(W / 2, H * 0.55, Math.max(0.01,Math.min(W, H) * 0.3), W / 2, H * 0.55, Math.max(0.02,Math.max(W, H) * 0.8));
    rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(1, 'rgba(8,18,10,.45)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    // mossy ledge under the hero
    var ly = H - 8, lw = Math.min(W * 0.7, heroH * 2.4), hx = cx;
    var lg = ctx.createLinearGradient(0, ly - 30, 0, H); lg.addColorStop(0, '#6f8a4a'); lg.addColorStop(0.3, '#4f6a3a'); lg.addColorStop(1, '#2b3a22');
    ctx.fillStyle = lg; ctx.beginPath(); ctx.ellipse(hx, ly + 6, lw / 2, 24, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,236,180,.18)'; ctx.beginPath(); ctx.ellipse(hx - lw * 0.08, ly - 12, lw * 0.32, 5, 0, 0, 6.283); ctx.fill();
  }
  function drawLanes(ctx) {
    var need = neededLetter(), help = phase === 'spell' && slotMiss >= 2;
    lanes.forEach(function (ln) {
      for (var i = 0; i < ln.n; i++) {
        var s = ln.seats[i]; if (!s.tile) continue;
        var t = s.tile, p = tilePos(ln, i); if (p.x < -TS || p.x > C.W + TS) continue;
        var dim = phase === 'scroll' ? 0.55 : 1;
        ctx.save(); ctx.globalAlpha = dim;
        ctx.fillStyle = 'rgba(10,20,10,.28)'; ctx.beginPath(); ctx.ellipse(p.x + 4, ln.y + TS * 0.62, TS * 0.42, TS * 0.1, 0, 0, 6.283); ctx.fill();
        var rot = Math.sin(C.t * 1.3 + t.ph) * 0.06 + (t.wob ? Math.sin(t.wob * 18) * t.wob * 0.35 : 0);
        var sx = t.flip > 0 ? Math.abs(Math.cos(t.flip * Math.PI)) : 1;
        ctx.translate(p.x, p.y); ctx.scale(Math.max(0.05, sx), 1); drawTile(ctx, t.letter, t.mat, 0, 0, TS, rot, 1);
        if (help && t.letter === need) {
          var pulse = 0.55 + 0.45 * Math.sin(C.t * 4);
          ctx.rotate(rot); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(240,213,138,' + (0.55 + pulse * 0.45) + ')';
          rrect(ctx, -TS / 2 - 6, -TS / 2 - 6, TS + 12, TS + 12, TS * 0.26); ctx.stroke();
          ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(154,114,36,.9)'; rrect(ctx, -TS / 2 - 9, -TS / 2 - 9, TS + 18, TS + 18, TS * 0.3); ctx.stroke();
          if (Math.random() < 0.08) C.burst(p.x + rand(-TS / 2, TS / 2), p.y - TS / 2, 'dot', 1, { min: 10, max: 30, g: -40, colors: ['#f0d58a', '#fff4d0'], smin: 1.5, smax: 2.5, lmin: 0.6, lmax: 1 });
        }
        ctx.restore();
      }
    });
  }
  function drawSlots(ctx) {
    if (!word) return;
    var n = word.length, perRow = rows === 2 ? Math.ceil(n / 2) : n, w = perRow * SS + (perRow - 1) * 6 + 28;
    var x = cx - w / 2, y = slotsTop, h = slotsBottom - slotsTop;
    var shx = slotShake ? Math.sin(slotShake * 30) * 6 * slotShake : 0;
    drawParchment(ctx, x, y, w, h, 14);
    for (var i = 0; i < n; i++) {
      var p = slotXY(i), sx = p.x + (i === slot ? shx : 0);
      ctx.save();
      rrect(ctx, sx - SS / 2, p.y - SS / 2, SS, SS, SS * 0.18);
      var ig = ctx.createLinearGradient(0, p.y - SS / 2, 0, p.y + SS / 2); ig.addColorStop(0, '#5a3a22'); ig.addColorStop(1, '#7a5532');
      ctx.fillStyle = ig; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = COL.gold7; ctx.stroke();
      ctx.restore();
      if (filled[i] != null) {
        var sc = 1 + slotPop[i] * 0.25 * Math.sin(slotPop[i] * Math.PI);
        if (/[a-z]/.test(filled[i])) drawTile(ctx, filled[i], 'wood', sx, p.y, SS - 4, 0, sc);
        else { ctx.fillStyle = COL.parch; ctx.font = font(900, SS * 0.6, FONT_B); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(filled[i], sx, p.y); }
      } else if (i === slot && phase === 'spell') {
        var b = Math.sin(C.t * 5) * 3;
        ctx.fillStyle = COL.gold5; ctx.beginPath(); ctx.moveTo(sx - 8, p.y + SS / 2 + 4 + b); ctx.lineTo(sx + 8, p.y + SS / 2 + 4 + b); ctx.lineTo(sx, p.y + SS / 2 - 4 + b); ctx.closePath(); ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(240,213,138,.9)'; rrect(ctx, sx - SS / 2 + 3, p.y - SS / 2 + 3, SS - 6, SS - 6, SS * 0.15); ctx.stroke();
      }
    }
  }
  function drawHero(ctx) {
    var im = C.artImg(heroPose); if (!ok(im)) im = C.artImg('hero');
    if (ok(im)) {
      var hh = heroH, ww = hh * im.naturalWidth / im.naturalHeight, bob = phase === 'scroll' && heroPose === 'heroCheer' ? -Math.abs(Math.sin(C.t * 7)) * 6 : 0;
      ctx.fillStyle = 'rgba(10,18,8,.35)'; ctx.beginPath(); ctx.ellipse(cx, C.H - 10, ww * 0.42, 8, 0, 0, 6.283); ctx.fill();
      ctx.drawImage(im, cx - ww / 2, C.H - 10 - hh + bob, ww, hh);
    } else {
      ctx.fillStyle = '#2d6238'; rrect(ctx, cx - heroH * 0.18, C.H - 10 - heroH, heroH * 0.36, heroH, 20); ctx.fill();
    }
    // the hookshot device in the hero's hands, pointing where we aim
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(aimA);
    var k = TS / 64;
    ctx.fillStyle = '#5a3a22'; rrect(ctx, -4.5 * k, -2 * k, 9 * k, 16 * k, 3 * k); ctx.fill();
    ctx.fillStyle = '#3e2716'; for (var gi = 0; gi < 3; gi++) ctx.fillRect(-4.5 * k, (1 + gi * 4) * k, 9 * k, 1.2 * k);
    var bg = ctx.createLinearGradient(-6 * k, 0, 6 * k, 0); bg.addColorStop(0, '#7a5a1c'); bg.addColorStop(0.4, '#e7c66a'); bg.addColorStop(1, '#8a6420');
    ctx.fillStyle = bg; rrect(ctx, -6 * k, -26 * k, 12 * k, 26 * k, 4 * k); ctx.fill(); ctx.strokeStyle = 'rgba(60,40,10,.8)'; ctx.lineWidth = 1.2; ctx.stroke();
    var sg = ctx.createLinearGradient(-4 * k, 0, 4 * k, 0); sg.addColorStop(0, '#5c6470'); sg.addColorStop(0.45, '#d5dade'); sg.addColorStop(1, '#3d434b');
    ctx.fillStyle = sg; rrect(ctx, -4 * k, -36 * k, 8 * k, 11 * k, 2 * k); ctx.fill();
    ctx.fillStyle = '#3d434b'; ctx.fillRect(-6.5 * k, -12 * k, 13 * k, 3 * k); ctx.fillRect(-6.5 * k, -22 * k, 13 * k, 2 * k);
    if (chain.st === 'idle') drawClaw(ctx, 0, -38 * k, k, 0);
    ctx.restore();
  }
  function drawClaw(ctx, x, y, k, ang) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.strokeStyle = '#c9ced4'; ctx.lineWidth = 3.5 * k; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -10 * k); ctx.stroke();
    ctx.strokeStyle = '#e0c068'; ctx.lineWidth = 3 * k;
    ctx.beginPath(); ctx.moveTo(-7 * k, -4 * k); ctx.quadraticCurveTo(-9 * k, -14 * k, -2 * k, -17 * k); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(7 * k, -4 * k); ctx.quadraticCurveTo(9 * k, -14 * k, 2 * k, -17 * k); ctx.stroke();
    ctx.restore();
  }
  function drawChain(ctx) {
    if (chain.st === 'idle') return;
    var tp = handTip(), dx = chain.x - tp.x, dy = chain.y - tp.y, d = Math.sqrt(dx * dx + dy * dy), k = TS / 64;
    var n = Math.floor(d / (9 * k)), ux = dx / (d || 1), uy = dy / (d || 1), ang = Math.atan2(dy, dx);
    ctx.save();
    for (var i = 0; i < n; i++) {
      var x = tp.x + ux * i * 9 * k, y = tp.y + uy * i * 9 * k;
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
      if (i % 2) { ctx.fillStyle = '#3d434b'; ctx.fillRect(-5 * k, -1.5 * k, 10 * k, 3 * k); }
      else { ctx.strokeStyle = '#2b3036'; ctx.lineWidth = 3.4 * k; ctx.beginPath(); ctx.ellipse(0, 0, 6 * k, 3.6 * k, 0, 0, 6.283); ctx.stroke(); ctx.strokeStyle = '#b9bfc6'; ctx.lineWidth = 1.6 * k; ctx.stroke(); }
      ctx.restore();
    }
    drawClaw(ctx, chain.x, chain.y, k, ang + Math.PI / 2);
    if (chain.carry) drawTile(ctx, chain.carry.letter, chain.carry.mat, chain.x + ux * TS * 0.3, chain.y + uy * TS * 0.3, TS, 0, 1);
    ctx.restore();
  }
  function drawAim(ctx) {
    if (phase !== 'spell' || chain.st !== 'idle') return;
    var show = C.mode === 'demo' ? !!ai.target : (C.t - lastAimInput < 3.5 || aimDir !== 0);
    if (!show) return;
    var tp = handTip(), dx = Math.sin(aimA), dy = -Math.cos(aimA), len = hy - bandTop + TS;
    var lk = C.mode === 'demo' ? (ai.target ? [ai.target[0], ai.target[1]] : null) : aimLock;
    var end = { x: tp.x + dx * len, y: tp.y + dy * len };
    if (lk) end = tilePos(lk[0], lk[1]);
    ctx.save(); ctx.setLineDash([6, 10]); ctx.lineDashOffset = -C.t * 40; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(251,239,200,.75)';
    ctx.beginPath(); ctx.moveTo(tp.x, tp.y); ctx.lineTo(end.x, end.y); ctx.stroke(); ctx.setLineDash([]);
    if (lk) {
      var s = TS / 2 + 8, c = 12; ctx.strokeStyle = COL.gold3; ctx.lineWidth = 4;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) {
        ctx.beginPath(); ctx.moveTo(end.x + q[0] * s, end.y + q[1] * (s - c)); ctx.lineTo(end.x + q[0] * s, end.y + q[1] * s); ctx.lineTo(end.x + q[0] * (s - c), end.y + q[1] * s); ctx.stroke();
      });
    }
    ctx.restore();
  }
  function drawFlying(ctx) {
    flying.forEach(function (fl) {
      var k = easeInOut(fl.t / fl.dur), x = lerp(fl.x0, fl.x1, k), y = lerp(fl.y0, fl.y1, k) - Math.sin(k * Math.PI) * TS * 1.2;
      drawTile(ctx, fl.tile.letter, fl.tile.mat, x, y, lerp(TS, SS - 4, k), k * Math.PI * 2, 1);
    });
    if (fairy) {
      var k = easeInOut(fairy.t / fairy.dur), x = lerp(fairy.x0, fairy.x1, k) + Math.sin(k * 9) * 20 * (1 - k), y = lerp(fairy.y0, fairy.y1, k) - Math.sin(k * Math.PI) * 60;
      var fim = C.artImg('fairy'), fs = TS * 1.1;
      if (ok(fim)) ctx.drawImage(fim, x - fs / 2 - 20, y - fs / 2 - 26, fs, fs * fim.naturalHeight / fim.naturalWidth);
      drawTile(ctx, fairy.letter, 'wood', x, y, lerp(TS * 0.8, SS - 4, k), 0, 1);
      if (Math.random() < 0.5) C.burst(x, y, 'dot', 1, { min: 10, max: 40, g: 30, colors: ['#fff4d0', '#a9e4ff'], smin: 1.5, smax: 3, lmin: 0.4, lmax: 0.8 });
    }
  }
  function drawScroll(ctx) {
    if (phase !== 'scroll' || !item) return;
    var k = easeOut(scrollT / 0.45), W = C.W, cy = scrollCenterY();
    var w = Math.min(W - 36, 640) * (0.18 + 0.82 * k), h = Math.min(C.phone ? 230 : 220, bandBot - bandTop + TS);
    var x = cx - w / 2, y = cy - h / 2;
    ctx.save();
    drawParchment(ctx, x, y, w, h, 10);
    // scroll rods
    [x - 8, x + w - 10].forEach(function (rx) {
      var rg = ctx.createLinearGradient(rx, 0, rx + 18, 0); rg.addColorStop(0, '#5a3a22'); rg.addColorStop(0.5, '#a5763f'); rg.addColorStop(1, '#4a2e18');
      ctx.fillStyle = rg; rrect(ctx, rx, y - 10, 18, h + 20, 8); ctx.fill();
      ctx.fillStyle = COL.gold6; rrect(ctx, rx - 2, y - 14, 22, 8, 3); ctx.fill(); rrect(ctx, rx - 2, y + h + 6, 22, 8, 3); ctx.fill();
    });
    if (k > 0.85) {
      ctx.globalAlpha = clamp((scrollT - 0.38) / 0.25, 0, 1);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = wordOk ? '#2f7a39' : '#8a5a10'; ctx.font = font(800, C.phone ? 21 : 23, FONT_B);
      ctx.fillText(wordOk ? 'You got it!' : (helped ? 'Nice work \u2014 now you know it!' : 'Well done!'), cx, y + 30);
      var ws = C.phone ? 42 : 56; ctx.font = font(900, ws, FONT_B);
      while (ctx.measureText(item.w).width > w - 50 && ws > 24) { ws -= 2; ctx.font = font(900, ws, FONT_B); }
      ctx.fillStyle = COL.ink; ctx.fillText(item.w, cx, y + 30 + ws * 0.95);
      if (item.d) {
        ctx.font = font(700, C.phone ? 20 : 22, FONT_B); ctx.fillStyle = COL.ink7;
        var lines = wrapText(ctx, item.d, w - 56), ly = y + 30 + ws * 1.7 + 4;
        for (var i = 0; i < lines.length && i < 3; i++) ctx.fillText(lines[i], cx, ly + i * 26);
      }
    }
    ctx.restore();
  }
  g.draw = function (ctx) {
    drawBg(ctx);
    drawLanes(ctx);
    drawSlots(ctx);
    drawAim(ctx);
    drawHero(ctx);
    drawChain(ctx);
    drawFlying(ctx);
    C.drawParticles();
    drawScroll(ctx);
  };
  g.begin = function () {
    if (!C.total) return;
    startWord();
    if (C.mode === 'play') C.toast(C.phone ? 'Tap the letters in order!' : 'Type, or tap the letter tiles in order!', 'info', 2600);
  };
  g.toastTop = function () { return slotsBottom + 10; };
  C.debug = function () {
    var tiles = [];
    lanes.forEach(function (ln) { ln.seats.forEach(function (s, i) { if (!s.tile) return; var p = tilePos(ln, i); if (targetable(p.x)) tiles.push({ letter: s.tile.letter, x: p.x, y: p.y, vx: ln.dir * ln.v * loopLen }); }); });
    return { phase: phase, need: neededLetter(), busy: chain.st !== 'idle' || queue.length > 0, slot: slot, word: word, tiles: tiles, ts: TS };
  };
  g.destroy = function () { tileCache = {}; lanes = []; flying = []; };
  return C.start(g);
}

window.GQ = window.GQ || {}; window.GQ.games = window.GQ.games || {};
window.GQ.games.hookshot = {
  id: 'hookshot',
  title: function (skin) { return skin === 'grove' ? 'Grapple Speller' : 'Hookshot Speller'; },
  mount: function (el, opts) { return mountHookshot(el, opts || {}); }
};

})();
