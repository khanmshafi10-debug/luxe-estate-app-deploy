/* ════════════════════════════════════════════════════════
   Extracted from the original index.html inline <script>.
   These IIFEs initialize DOM-driven behavior after the
   React components have rendered. Loaded via next/script
   with strategy="afterInteractive".

   Note: the original PROPS array + renderProps()
   + filter-tabs click handler are intentionally NOT
   included here — that logic is now handled in React
   state inside FeaturedProperties.jsx.
   ════════════════════════════════════════════════════════ */

(function initOpeningVideo() {
  var intro = document.getElementById('site-intro');
  var video = document.getElementById('site-intro-video');
  var enter = document.getElementById('intro-enter');
  if (!intro || !video) {
    document.body.classList.remove('intro-active');
    return;
  }

  var finished = false;
  var fallbackTimer = null;
  var stallWatch = null;

  function playBackgroundVideos() {
    document.querySelectorAll('video:not(#site-intro-video)').forEach(function (v) {
      if (v.muted === false) v.muted = true;
      var attempt = v.play && v.play();
      if (attempt && attempt.catch) attempt.catch(function () {});
    });
  }

  function finishIntro() {
    if (finished) return;
    finished = true;
    clearTimeout(fallbackTimer);
    clearInterval(stallWatch);
    intro.classList.add('is-leaving');
    document.body.classList.remove('intro-active');
    window.scrollTo(0, 0);
    video.pause();
    playBackgroundVideos();
    setTimeout(function () {
      intro.remove();
    }, 950);
  }

  document.querySelectorAll('video:not(#site-intro-video)').forEach(function (v) {
    try { v.pause(); } catch (e) {}
  });

  video.muted = true;
  video.defaultMuted = true;
  video.playbackRate = 1;
  video.addEventListener('ended', finishIntro);
  video.addEventListener('error', function () {
    fallbackTimer = setTimeout(finishIntro, 1200);
  });
  video.addEventListener('loadedmetadata', function () {
    var duration = Number.isFinite(video.duration) ? video.duration : 10;
    var maxWait = Math.max(9000, Math.min(16000, duration * 1000 + 900));
    clearTimeout(fallbackTimer);
    fallbackTimer = setTimeout(finishIntro, maxWait);
  });
  if (enter) enter.addEventListener('click', finishIntro);

  var start = video.play();
  if (start && start.catch) {
    start.catch(function () {
      intro.classList.add('needs-click');
    });
  }
  fallbackTimer = setTimeout(finishIntro, 12500);

  /* Slow-network / dev-tunnel guard: the opening clip is large (~22 MB), so
     over a forwarded port it can buffer forever and trap the visitor behind
     the full-screen overlay. If playback never starts — or stalls mid-buffer —
     for ~3s, reveal the site anyway. On localhost the video plays smoothly so
     currentTime keeps advancing, this never fires, and the full intro shows. */
  var lastTime = 0;
  var stalledTicks = 0;
  stallWatch = setInterval(function () {
    if (finished) { clearInterval(stallWatch); return; }
    if (video.currentTime > lastTime + 0.05) {
      lastTime = video.currentTime;
      stalledTicks = 0;
    } else {
      stalledTicks++;
    }
    if (stalledTicks >= 6) {        // ~3s with no playback progress
      clearInterval(stallWatch);
      finishIntro();
    }
  }, 500);
})();

/* ── HERO TITLE: write→hold→erase loop ── */
(function initHeroTitle() {
  var h1 = document.getElementById('heroTitle');
  if (!h1) return;

  var letters = [];

  var PARTS = [
    { text: 'Where ', gold: false },
    { text: 'Luxury', gold: true },
    { br: true },
    { text: 'Meets Legacy', gold: false },
  ];

  h1.innerHTML = '';
  PARTS.forEach(function (part) {
    if (part.br) { h1.appendChild(document.createElement('br')); return; }
    part.text.split('').forEach(function (ch) {
      var s = document.createElement('span');
      s.className = 'welc-letter' + (part.gold ? ' gold' : '');
      s.textContent = ch;
      h1.appendChild(s);
      letters.push(s);
    });
  });

  letters.forEach(function (s) { s.style.clipPath = 'inset(0 110% 0 0)'; });

  var WRITE_MS = 85;
  var HOLD_MS = 2000;
  var ERASE_MS = 60;
  var PAUSE_MS = 500;

  function showLetter(i) { letters[i].style.clipPath = 'inset(0 0% 0 0)'; }
  function hideLetter(i) { letters[i].style.clipPath = 'inset(0 0 0 110%)'; }
  function resetLetter(i) {
    letters[i].style.transition = 'none';
    letters[i].style.clipPath = 'inset(0 110% 0 0)';
    requestAnimationFrame(function () { letters[i].style.transition = ''; });
  }

  function writeLetter(i) {
    if (i >= letters.length) { setTimeout(function () { eraseLetter(0); }, HOLD_MS); return; }
    showLetter(i);
    setTimeout(function () { writeLetter(i + 1); }, WRITE_MS);
  }

  function eraseLetter(i) {
    if (i >= letters.length) {
      setTimeout(function () {
        letters.forEach(function (_, j) { resetLetter(j); });
        setTimeout(function () { writeLetter(0); }, 80);
      }, PAUSE_MS);
      return;
    }
    hideLetter(i);
    setTimeout(function () { eraseLetter(i + 1); }, ERASE_MS);
  }

  if (document.readyState === 'complete') { writeLetter(0); }
  else { window.addEventListener('load', function () { writeLetter(0); }); }
})();

/* ── WELCOME SECTION: write→hold→erase loop + scroll depth parallax ── */
(function initWelcome() {
  var section = document.getElementById('welcomeSection');
  var bigEl = document.getElementById('welcBig');
  if (!section || !bigEl) return;

  var word = bigEl.textContent.trim();
  var letters = [];
  bigEl.innerHTML = '';
  word.split('').forEach(function (ch, i) {
    var s = document.createElement('span');
    s.className = 'welc-letter' + (i >= word.length - 2 ? ' gold' : '');
    s.textContent = ch;
    bigEl.appendChild(s);
    letters.push(s);
  });

  var WRITE_MS = 110;
  var HOLD_MS = 2000;
  var ERASE_MS = 75;
  var PAUSE_MS = 550;

  function showLetter(i) { letters[i].style.clipPath = 'inset(0 0% 0 0)'; }
  function hideLetter(i) { letters[i].style.clipPath = 'inset(0 0 0 110%)'; }
  function resetLetter(i) {
    letters[i].style.transition = 'none';
    letters[i].style.clipPath = 'inset(0 110% 0 0)';
    requestAnimationFrame(function () { letters[i].style.transition = ''; });
  }

  function startLoop() {
    function writeLetter(i) {
      if (i >= letters.length) {
        setTimeout(function () { eraseLetter(0); }, HOLD_MS);
        return;
      }
      showLetter(i);
      setTimeout(function () { writeLetter(i + 1); }, WRITE_MS);
    }

    function eraseLetter(i) {
      if (i >= letters.length) {
        setTimeout(function () {
          letters.forEach(function (_, j) { resetLetter(j); });
          setTimeout(function () { writeLetter(0); }, 80);
        }, PAUSE_MS);
        return;
      }
      hideLetter(i);
      setTimeout(function () { eraseLetter(i + 1); }, ERASE_MS);
    }

    writeLetter(0);
  }

  var started = false;
  function trigger() {
    section.classList.add('in-view');
    if (!started) { started = true; startLoop(); }
  }

  var io = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) { trigger(); io.disconnect(); }
  }, { threshold: 0.05 });
  io.observe(section);

  window.addEventListener('scroll', function onScroll() {
    var r = section.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92) {
      trigger();
      window.removeEventListener('scroll', onScroll);
    }
  }, { passive: true });

  var video = document.getElementById('welcVideo');
  var content = document.getElementById('welcContent');
  var eye = document.getElementById('welcEye');
  var tagline = document.getElementById('welcTagline');
  var desc = document.getElementById('welcDesc');

  var pLayers = [
    { el: video,   spd:  0.45, extra: 'scale(1.08)' },
    { el: eye,     spd: -0.20, extra: '' },
    { el: content, spd: -0.15, extra: '' },
    { el: tagline, spd: -0.10, extra: '' },
    { el: desc,    spd: -0.06, extra: '' },
  ];

  function lerp(a, b, t) { return a + (b - a) * t; }
  var sS = window.pageYOffset, sT = window.pageYOffset;
  var secTop, secH, VH;

  function measure() {
    var r = section.getBoundingClientRect();
    secTop = r.top + window.pageYOffset;
    secH = section.offsetHeight;
    VH = window.innerHeight;
  }

  function frame() {
    sS = lerp(sS, sT, 0.08);
    var dist = (sS + VH * 0.5) - (secTop + secH * 0.5);
    pLayers.forEach(function (L) {
      if (!L.el) return;
      var y = dist * L.spd;
      L.el.style.transform = L.extra
        ? L.extra + ' translateY(' + y.toFixed(1) + 'px)'
        : 'translateY(' + y.toFixed(1) + 'px)';
    });
    requestAnimationFrame(frame);
  }

  window.addEventListener('scroll', function () { sT = window.pageYOffset; }, { passive: true });
  window.addEventListener('resize', measure);

  function start() { measure(); frame(); }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();

/* ── Circu-CD Scroll Gallery ── */
(function initCircuCD() {
  var wrapper = document.getElementById('ccdWrapper');
  var stage = document.getElementById('ccdStage');
  var bar = document.getElementById('ccdBar');
  var hint = document.getElementById('ccdHint');
  if (!wrapper || !stage) return;

  var items = Array.prototype.slice.call(stage.querySelectorAll('.ccd-item'));
  var scale = 1;

  function calcScale() {
    scale = Math.min(1, stage.offsetWidth / 900);
  }

  function positionRings() {
    var ringData = [
      { r: 158, ry: 67 },
      { r: 218, ry: 92 },
      { r: 310, ry: 130 }
    ];
    ringData.forEach(function (d, i) {
      var el = document.getElementById('ccdR' + i);
      if (!el) return;
      var r = d.r * scale, ry = d.ry * scale;
      el.style.width = (r * 2) + 'px';
      el.style.height = (ry * 2) + 'px';
      el.style.marginLeft = (-r) + 'px';
      el.style.marginTop = (-ry) + 'px';
    });
  }

  items.forEach(function (el) {
    var sz = parseFloat(el.dataset.sz);
    el._r = parseFloat(el.dataset.r);
    el._ry = parseFloat(el.dataset.ry);
    el._a0 = parseFloat(el.dataset.a0);
    el.style.width = sz + 'px';
    el.style.height = sz + 'px';
    el.style.marginLeft = (-sz / 2) + 'px';
    el.style.marginTop = (-sz / 2) + 'px';
    el.style.opacity = '0';
    el.style.transform = 'translate(0,0) scale(0.15)';
  });

  calcScale(); positionRings();
  window.addEventListener('resize', function () { calcScale(); positionRings(); });

  function ss(edge0, edge1, t) {
    t = Math.max(0, Math.min(1, (t - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function getScrollProgress() {
    var r = wrapper.getBoundingClientRect();
    var scrollable = wrapper.offsetHeight - window.innerHeight;
    return Math.max(0, Math.min(1, -r.top / scrollable));
  }

  var raw = 0, smooth = 0;

  window.addEventListener('scroll', function () {
    raw = getScrollProgress();
  }, { passive: true });

  function render() {
    smooth = lerp(smooth, raw, 0.072);

    var expand = ss(0, 0.40, smooth);
    var rotate = ss(0.25, 1.0, smooth);
    var turn = rotate * Math.PI * 3.2;

    items.forEach(function (el) {
      var angle = el._a0 + turn;
      var r = el._r * scale * expand;
      var ry = el._ry * scale * expand;
      var sc = 0.15 + expand * 0.85;
      var op = Math.min(1, expand * 2.8);
      el.style.transform = 'translate(' + (Math.cos(angle) * r).toFixed(2) + 'px,' +
        (Math.sin(angle) * ry).toFixed(2) + 'px) scale(' + sc.toFixed(3) + ')';
      el.style.opacity = op.toFixed(3);
    });

    if (bar) bar.style.width = (smooth * 100).toFixed(2) + '%';
    if (hint) hint.style.opacity = Math.max(0, 1 - smooth * 10).toFixed(2);

    requestAnimationFrame(render);
  }

  render();
})();

/* ── Floating 3D Parallax Grid ── */
(function initFltGrid() {
  var scene = document.getElementById('fltSection');
  var grid = document.getElementById('fltGrid');
  if (!scene || !grid) return;

  function lerp(a, b, t) { return a + (b - a) * t; }

  var NUM = 6;
  var depths = [1.15, 0.72, 1.0, 0.85, 1.25, 0.65];
  var inners = [], imgs = [], glares = [];
  for (var k = 0; k < NUM; k++) {
    inners[k] = document.getElementById('fi' + k);
    imgs[k] = inners[k] ? inners[k].querySelector('img') : null;
    glares[k] = document.getElementById('fg' + k);
  }

  var state = [];
  for (var i = 0; i < NUM; i++) {
    state.push({ gx: 0, gy: 0, hx: 0, hy: 0, cx: 0, cy: 0, mx: 50, my: 50, hov: false, raf: null });
  }

  function cardTick(i) {
    var s = state[i];
    var tx = s.gx + s.hx, ty = s.gy + s.hy;
    s.cx = lerp(s.cx, tx, 0.09);
    s.cy = lerp(s.cy, ty, 0.09);
    if (inners[i]) inners[i].style.transform = 'rotateX(' + s.cx + 'deg) rotateY(' + s.cy + 'deg)';
    if (imgs[i]) imgs[i].style.transform = 'scale(1.1) translate(' + (-s.cy * .65) + 'px,' + (s.cx * .65) + 'px)';
    if (glares[i]) glares[i].style.background =
      'radial-gradient(circle at ' + s.mx + '% ' + s.my + '%, rgba(255,255,255,.13) 0%, transparent 60%)';
    var diff = Math.abs(s.cx - tx) + Math.abs(s.cy - ty);
    s.raf = (diff > 0.015 || s.hov) ? requestAnimationFrame(function (idx) { return function () { cardTick(idx); }; }(i)) : null;
  }
  function kickCard(i) { if (!state[i].raf) state[i].raf = requestAnimationFrame(function () { cardTick(i); }); }

  var tGX = 0, tGY = 0, cGX = 0, cGY = 0, gRaf = null;
  function gridTick() {
    cGX = lerp(cGX, tGX, .07); cGY = lerp(cGY, tGY, .07);
    grid.style.transform = 'rotateX(' + cGX + 'deg) rotateY(' + cGY + 'deg)';
    for (var i = 0; i < NUM; i++) {
      state[i].gx = -tGY * 6 * depths[i];
      state[i].gy = tGX * 6 * depths[i];
      kickCard(i);
    }
    gRaf = (Math.abs(cGX - tGX) + Math.abs(cGY - tGY) > 0.01) ? requestAnimationFrame(gridTick) : null;
  }
  scene.addEventListener('mousemove', function (e) {
    var r = scene.getBoundingClientRect();
    tGX = (e.clientY - r.top) / r.height - 0.5;
    tGY = (e.clientX - r.left) / r.width - 0.5;
    if (!gRaf) gRaf = requestAnimationFrame(gridTick);
  });
  scene.addEventListener('mouseleave', function () {
    tGX = 0; tGY = 0;
    if (!gRaf) gRaf = requestAnimationFrame(gridTick);
  });

  document.querySelectorAll('.flt-card').forEach(function (card, i) {
    card.addEventListener('mouseenter', function () { state[i].hov = true; kickCard(i); });
    card.addEventListener('mousemove', function (e) {
      var el = inners[i]; if (!el) return;
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      state[i].hx = (0.5 - y) * 18; state[i].hy = (x - 0.5) * 18;
      state[i].mx = x * 100; state[i].my = y * 100;
      kickCard(i);
    });
    card.addEventListener('mouseleave', function () {
      state[i].hov = false; state[i].hx = 0; state[i].hy = 0;
      kickCard(i);
    });
  });
})();

/* ── Particle Sphere with cursor repulsion ── */
(function initParticleSphere() {
  function start() {
    var canvas = document.getElementById('psCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var section = document.getElementById('ai-sphere-section');
    var W, H, cx, cy, R;
    var NUM = 2000;
    var pts = [];
    var mouse = { x: -9999, y: -9999, active: false };
    var REPULSE_R = 110;

    canvas.addEventListener('mousemove', function (e) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) * (W / rect.width);
      mouse.y = (e.clientY - rect.top) * (H / rect.height);
      mouse.active = true;
    });
    canvas.addEventListener('mouseleave', function () {
      mouse.active = false;
      mouse.x = -9999; mouse.y = -9999;
    });

    function resize() {
      W = section ? section.offsetWidth : window.innerWidth;
      H = section ? section.offsetHeight : 680;
      if (!W || !H) { W = window.innerWidth; H = 680; }
      canvas.width = W; canvas.height = H;
      cx = W / 2; cy = H / 2;
      R = Math.min(W, H) * 0.34;
    }

    function buildPts() {
      pts = [];
      var phi = (1 + Math.sqrt(5)) / 2;
      for (var i = 0; i < NUM; i++) {
        var theta = Math.acos(1 - 2 * (i + 0.5) / NUM);
        var a = 2 * Math.PI * i / phi;
        pts.push({
          x: Math.sin(theta) * Math.cos(a),
          y: Math.sin(theta) * Math.sin(a),
          z: Math.cos(theta),
          s: Math.random() * 1.5 + 0.3,
          ox: 0, oy: 0,
          vx: 0, vy: 0
        });
      }
    }

    var angle = 0;
    var tilt = 0.22;
    var cosT = Math.cos(tilt), sinT = Math.sin(tilt);

    function draw() {
      ctx.clearRect(0, 0, W, H);
      var cosA = Math.cos(angle), sinA = Math.sin(angle);
      var proj = [];

      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        var rx = p.x * cosA - p.z * sinA;
        var ry = p.y;
        var rz = p.x * sinA + p.z * cosA;
        var ry2 = ry * cosT - rz * sinT;
        var rz2 = ry * sinT + rz * cosT;
        var persp = 2.4 / (2.4 + rz2);
        var baseSx = cx + rx * R * persp;
        var baseSy = cy + ry2 * R * persp;

        var fx = baseSx + p.ox;
        var fy = baseSy + p.oy;
        var dx = fx - mouse.x;
        var dy = fy - mouse.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < REPULSE_R && dist > 0.5) {
          var t = 1 - dist / REPULSE_R;
          var force = t * t * 160;
          p.vx += (dx / dist) * force * 0.13;
          p.vy += (dy / dist) * force * 0.13;
        }
        p.vx += -p.ox * 0.06;
        p.vy += -p.oy * 0.06;
        p.vx *= 0.80;
        p.vy *= 0.80;
        p.ox += p.vx;
        p.oy += p.vy;

        proj.push({ sx: baseSx + p.ox, sy: baseSy + p.oy, size: p.s * persp, depth: (rz2 + 1) / 2 });
      }

      proj.sort(function (a, b) { return a.depth - b.depth; });
      for (var j = 0; j < proj.length; j++) {
        var q = proj[j];
        var alpha = 0.12 + q.depth * 0.88;
        ctx.fillStyle = q.depth > 0.52
          ? 'rgba(201,169,110,' + (alpha * 0.95).toFixed(2) + ')'
          : 'rgba(240,236,228,' + (alpha * 0.42).toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(q.sx, q.sy, Math.max(0.3, q.size), 0, 6.2832);
        ctx.fill();
      }

      if (mouse.active) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 3.5, 0, 6.2832);
        ctx.fillStyle = 'rgba(255,255,255,0.95)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, REPULSE_R * 0.28, 0, 6.2832);
        ctx.strokeStyle = 'rgba(201,169,110,0.25)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      angle += 0.0035;
      requestAnimationFrame(draw);
    }

    resize(); buildPts(); draw();
    window.addEventListener('resize', function () { resize(); buildPts(); });
  }

  if (document.readyState === 'complete') { start(); }
  else { window.addEventListener('load', start); }
})();

/* ── Scroll-Triggered Section Background Switcher ── */
(function initBgSwitcher() {
  var secBgEl = document.getElementById('sec-bg');
  var layerA = document.getElementById('sec-bg-a');
  var layerB = document.getElementById('sec-bg-b');
  var midWrap = document.querySelector('.mid-bg-wrap');
  if (!secBgEl || !layerA || !layerB || !midWrap) return;

  var bgSections = Array.prototype.slice.call(
    document.querySelectorAll('[data-bg]')
  );
  if (!bgSections.length) return;

  bgSections.forEach(function (el) {
    var img = new Image();
    img.src = el.getAttribute('data-bg');
  });

  var currentUrl = null;
  var front = layerA;
  var back = layerB;
  var busy = false;
  var queued = null;

  var firstUrl = bgSections[0].getAttribute('data-bg');
  front.style.backgroundImage = 'url("' + firstUrl + '")';
  front.style.opacity = '1';
  front.style.zIndex = '2';
  back.style.zIndex = '1';
  back.style.opacity = '0';
  currentUrl = firstUrl;

  function doSwitch(url) {
    if (url === currentUrl) return;
    currentUrl = url;

    if (busy) { queued = url; return; }
    busy = true;
    queued = null;

    back.style.backgroundImage = 'url("' + url + '")';

    back.classList.remove('kb-active');
    void back.offsetWidth;
    back.classList.add('kb-active');

    back.style.zIndex = '2';
    back.style.opacity = '1';
    front.style.zIndex = '1';

    var oldFront = front;
    front = back;
    back = oldFront;

    setTimeout(function () {
      back.style.opacity = '0';
      back.classList.remove('kb-active');
      setTimeout(function () {
        busy = false;
        if (queued && queued !== currentUrl) doSwitch(queued);
      }, 150);
    }, 1380);
  }

  function updateVisibility() {
    var rect = midWrap.getBoundingClientRect();
    var inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (inView) {
      secBgEl.classList.add('bg-visible');
    } else {
      secBgEl.classList.remove('bg-visible');
    }
  }

  function getActiveSection() {
    var trigger = window.pageYOffset + window.innerHeight * 0.45;
    var active = null;
    for (var i = 0; i < bgSections.length; i++) {
      var sTop = bgSections[i].getBoundingClientRect().top + window.pageYOffset;
      if (sTop <= trigger) active = bgSections[i];
      else break;
    }
    return active;
  }

  var rafPending = false;
  function onScroll() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () {
      rafPending = false;
      updateVisibility();
      var el = getActiveSection();
      if (el) doSwitch(el.getAttribute('data-bg'));
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  setTimeout(onScroll, 80);
})();
