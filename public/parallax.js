/**
 * Luxe Estate — Full Depth Parallax Engine
 * Multi-layer scroll parallax with smooth lerp interpolation.
 * Each layer moves at a different speed, creating genuine Z-depth.
 */
(function () {
  'use strict';

  /* ─── Guard clauses ─── */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.innerWidth < 768) return;

  /* ─── State ─── */
  var scrollSmooth = window.pageYOffset;   // lerp-smoothed scroll
  var scrollTarget = window.pageYOffset;   // raw target
  var VH           = window.innerHeight;
  var layers       = [];
  var EASE         = 0.10;    // 0.075 was too laggy; 0.10 is snappier yet still smooth
  var rafId        = null;    // rAF handle — null when loop is paused
  var scrolling    = false;   // true while user is actively scrolling

  function lerp(a, b, t) { return a + (b - a) * t; }

  /* ─── Layer definitions ────────────────────────────────────────────
     [ CSS selector, speed, transformFn (optional) ]
     speed > 0  → element drifts with scroll   (feels further away)
     speed < 0  → element rises against scroll (feels closer / floating)
     transformFn: if the element already has a CSS transform, supply a
                  function that combines both. Otherwise leave null.
  ───────────────────────────────────────────────────────────────────── */
  var DEFS = [

    /* ── HERO ─────────────────────────────────────────── */
    // Background video moves slowest — the classic deep-bg parallax
    ['.hero-video',     0.45, function (y) { return 'scale(1.035) translate3d(0,' + y + 'px,0)'; }],
    // Hero text gently floats upward as you scroll in
    ['.hero-content',  -0.09, null],
    // Eyebrow + title children stagger (tiny effect, big polish)
    ['.hero-eyebrow',  -0.13, null],
    ['.hero-title',    -0.11, null],
    ['.hero-sub',      -0.09, null],

    /* ── FEATURES STRIP ───────────────────────────────── */
    ['.feat-item:nth-child(odd)',   0.04, null],
    ['.feat-item:nth-child(even)', -0.04, null],

    /* ── PROPERTY CARDS ──────────────────────────────── */
    // Target inner img (not container) — container's overflow:hidden clips safely
    ['.prop-card-img img',    0.09, function(y){ return 'scale(1.08) translateY('+y+'px)'; }],

    /* ── SERVICES ─────────────────────────────────────── */
    ['.svc-img img',          0.09, function(y){ return 'scale(1.08) translateY('+y+'px)'; }],

    /* ── EXPERIENCES ──────────────────────────────────── */
    ['.exp-card:nth-child(1)',  0.05, null],
    ['.exp-card:nth-child(2)',  0.10, null],
    ['.exp-card:nth-child(3)',  0.05, null],
    ['.exp-card:nth-child(4)',  0.10, null],

    /* ── ABOUT SECTION ────────────────────────────────── */
    // Two images at DIFFERENT speeds → visible depth gap between them
    ['.about-main-img',   0.22, null],
    ['.about-accent-img', 0.40, null],
    // Badge floats closest to viewer (fastest opposing movement)
    ['.about-badge',     -0.20, null],

    /* ── STATS ──────────────────────────────────────────*/
    ['.stat-num:nth-child(odd)',   0.06, null],
    ['.stat-num:nth-child(even)', -0.06, null],

    /* ── TESTIMONIALS ─────────────────────────────────── */
    ['.testi-card:nth-child(1)', -0.06, null],
    ['.testi-card:nth-child(2)',  0.06, null],
    ['.testi-card:nth-child(3)', -0.06, null],

    /* ── JOURNAL CARDS ────────────────────────────────── */
    // Inner img slides within overflow:hidden container
    ['.journal-card-img img', 0.09, function(y){ return 'scale(1.08) translateY('+y+'px)'; }],

    /* ── DECORATIVE ORBS ──────────────────────────────── */
    ['.orb-1', -0.30, null],
    ['.orb-2',  0.25, null],

    /* ── GLOBAL PRESENCE ──────────────────────────────── */
    ['.presence-item:nth-child(1)',  0.03, null],
    ['.presence-item:nth-child(2)',  0.06, null],
    ['.presence-item:nth-child(3)',  0.03, null],
    ['.presence-item:nth-child(4)',  0.06, null],
    ['.presence-item:nth-child(5)',  0.03, null],

    /* ── NEWSLETTER ───────────────────────────────────── */
    ['.newsletter-wrap', -0.05, null],

    /* ── FOOTER ───────────────────────────────────────── */
    ['.footer-waves-video', 0.40, null],
    ['.footer-logo',       -0.07, null],
    ['.footer-grid > div:nth-child(1)', -0.04, null],
    ['.footer-grid > div:nth-child(2)',  0.04, null],
    ['.footer-grid > div:nth-child(3)', -0.04, null],
    ['.footer-grid > div:nth-child(4)',  0.04, null],
  ];

  /* ─── Build layers ─── */
  function buildLayers() {
    layers = [];

    DEFS.forEach(function (def) {
      var sel = def[0], speed = def[1], tfn = def[2] || null;

      document.querySelectorAll(sel).forEach(function (el) {
        var rect  = el.getBoundingClientRect();
        var docMid = rect.top + window.pageYOffset + rect.height * 0.5;

        /* Prep element for GPU compositing */
        el.style.willChange = 'transform';

        layers.push({
          el:       el,
          speed:    speed,
          tfn:      tfn,
          docMid:   docMid,
          curY:     0,          // smooth current value
          prevY:    null,       // skip write if unchanged
        });
      });
    });
  }

  /* ─── Render loop ─── */
  function tick() {
    rafId = null;

    /* Smooth the scroll value */
    scrollSmooth = lerp(scrollSmooth, scrollTarget, EASE);

    var vpMid   = scrollSmooth + VH * 0.5;
    var anyDirty = false;

    layers.forEach(function (layer) {
      /* Parallax offset = how far element mid is from viewport mid × speed */
      var target = (vpMid - layer.docMid) * layer.speed;
      layer.curY = lerp(layer.curY, target, EASE * 1.8);

      /* Skip write if value hasn't changed meaningfully */
      var rounded = +layer.curY.toFixed(2);
      if (rounded === layer.prevY) return;
      layer.prevY = rounded;
      anyDirty    = true;

      layer.el.style.transform = layer.tfn
        ? layer.tfn(rounded)
        : 'translate3d(0,' + rounded + 'px,0)';
    });

    /* Keep looping only while there is visible movement.
       Once everything has settled, pause — saves CPU/battery. */
    var scrollDiff = Math.abs(scrollTarget - scrollSmooth);
    if (anyDirty || scrollDiff > 0.5) {
      rafId = requestAnimationFrame(tick);
    }
    /* Loop is re-started by the scroll listener when needed */
  }

  /* ─── Scroll listener — wakes the loop when user scrolls ─── */
  window.addEventListener('scroll', function () {
    scrollTarget = window.pageYOffset;
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }, { passive: true });

  /* ─── Resize ─── */
  window.addEventListener('resize', function () {
    VH = window.innerHeight;

    if (window.innerWidth < 768) {
      /* Disable on small screens — restore transforms */
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      layers.forEach(function (l) {
        l.el.style.transform  = '';
        l.el.style.willChange = '';
      });
      layers = [];
      return;
    }

    buildLayers();
    if (!rafId) { rafId = requestAnimationFrame(tick); }
  });

  /* ─── Init after DOM + images loaded ─── */
  function start() {
    scrollSmooth = scrollTarget = window.pageYOffset;
    buildLayers();
    /* Kick off first frame to set initial positions */
    rafId = requestAnimationFrame(tick);
  }

  if (document.readyState === 'complete') {
    start();
  } else {
    window.addEventListener('load', start);
  }

}());
