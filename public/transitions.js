/* ═══════════════════════════════════════════════════════════
   LUXE ESTATE — transitions.js
   Shared animation & interaction library for all pages
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── 1. NAV SCROLL EFFECT ── */
  const nav = document.querySelector('.luxury-nav');
  function updateNav() {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ── 2. MOBILE HAMBURGER MENU ── */
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.nav-mobile');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── 3. BACK TO TOP ── */
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('vis', window.scrollY > 500);
    }, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── 4. SCROLL REVEAL ── */
  function initReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;

    els.forEach(function (el) {
      el.classList.add('js-reveal');
    });

    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('revealed'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delayAttr = el.getAttribute('data-delay');
        const delay = delayAttr ? parseFloat(delayAttr) * 120 : 0;
        setTimeout(function () { el.classList.add('revealed'); }, delay);
        observer.unobserve(el);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -50px 0px' });

    els.forEach(function (el) { observer.observe(el); });
  }

  /* ── 5. COUNT-UP ANIMATION ── */
  function animateCounter(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';

    var target   = parseFloat(el.dataset.count) || 0;
    var suffix   = el.dataset.suffix   || '';
    var decimals = parseInt(el.dataset.decimals, 10) || 0;
    var duration = 2200;
    var start    = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals) + suffix;
    }
    requestAnimationFrame(step);
  }

  function initCountUp() {
    var counters = document.querySelectorAll('.count-up');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) { io.observe(el); });
  }

  /* ── 6. PARALLAX HERO BACKGROUNDS ── */
  function initParallax() {
    var bgs = document.querySelectorAll('.parallax-bg');
    if (!bgs.length) return;

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        bgs.forEach(function (bg) {
          var parent = bg.parentElement;
          if (!parent) return;
          var rect = parent.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > window.innerHeight) { ticking = false; return; }
          var offset = rect.top * 0.25;
          bg.style.transform = 'scale(1.1) translateY(' + offset + 'px)';
        });
        ticking = false;
      });
    }, { passive: true });
  }

  /* ── 7. FAQ ACCORDION ── */
  /* 7. CINEMATIC SECTION BACKDROPS */
  function initCinematicSectionBackdrops() {
    var pathname = window.location.pathname.replace(/\/$/, '') || '/';
    var page = pathname === '/' ? '' : pathname.split('/').pop().toLowerCase();
    if (!page) return;  /* skip home page */
    if (!document.querySelector('.luxury-footer')) return;

    var sections = Array.prototype.slice.call(document.body.children).filter(function (el) {
      return el.tagName && el.tagName.toLowerCase() === 'section';
    });
    if (!sections.length) return;

    var backdrops = [
      '/pic/back 1.jpg',
      '/pic/back 2.jpg',
      '/pic/back 3.jpg',
      '/pic/back 4.jpg',
      '/pic/back 5.jpg',
      '/pic/back 6.jpg',
      '/pic/back 7.jpeg',
      '/pic/back 8.jpg',
      '/pic/services back.jpg'
    ];

    var pageStart = {
      'properties': 0,
      'services': 8,
      'experiences': 1,
      'investment': 2,
      'concierge': 3,
      'journal': 4,
      'about': 5,
      'contact': 6,
      'gallery': 7,
      'robo': 0,
      'premium-hybrid': 1
    };

    var start = pageStart[page] || 0;
    backdrops.forEach(function (src) {
      var img = new Image();
      img.src = src;
    });

    sections.forEach(function (section, i) {
      var src = backdrops[(start + i) % backdrops.length];
      var side = i % 2 === 0 ? 34 : 66;
      section.classList.add('cinematic-section-bg');
      section.style.setProperty('--cinema-bg', 'url("' + src + '")');
      section.style.setProperty('--cinema-x', side + '%');
      section.style.setProperty('--cinema-y', (38 + (i % 3) * 8) + '%');
      section.style.setProperty('--cinema-opacity', (i % 2 === 0 ? '.54' : '.46'));
    });

    document.body.classList.add('cinematic-backdrop-page');

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var ticking = false;
    function updateBackdrops() {
      var vh = window.innerHeight || document.documentElement.clientHeight || 1;

      sections.forEach(function (section) {
        var rect = section.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) {
          ticking = false;
          return;
        }

        var centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;

        /* Only update --cinema-drift (transform = GPU-composited, zero paint cost).
           --cinema-pan (background-position) and --cinema-x (gradient) are NOT
           updated on scroll — both trigger full repaints every frame causing lag. */
        var drift = Math.max(-26, Math.min(26, centerOffset * -22));
        section.style.setProperty('--cinema-drift', drift.toFixed(2) + 'px');
      });

      ticking = false;
    }

    function requestBackdropUpdate() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateBackdrops);
    }

    window.addEventListener('scroll', requestBackdropUpdate, { passive: true });
    window.addEventListener('resize', requestBackdropUpdate);
    requestBackdropUpdate();
  }

  function initFAQ() {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      var q = item.querySelector('.faq-q');
      if (!q) return;
      q.addEventListener('click', function () {
        var wasOpen = item.classList.contains('open');
        items.forEach(function (i) { i.classList.remove('open'); });
        if (!wasOpen) item.classList.add('open');
      });
    });
  }

  /* ── 8. PROFESSIONAL ICONS ── */
  function initProfessionalIcons() {
    var icons = {
      award: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 6H5.5a2 2 0 0 0 2 3.5H8"/><path d="M16 6h2.5a2 2 0 0 1-2 3.5H16"/><path d="M12 13v4"/><path d="M8.5 20h7"/>',
      bot: '<rect x="6" y="8" width="12" height="10" rx="3"/><path d="M12 4v4"/><path d="M9.5 13h.01M14.5 13h.01"/><path d="M10 16h4"/><path d="M4 12h2M18 12h2"/>',
      plane: '<path d="M3 12 21 4l-4 16-5-7-6 4 3-6-6 1Z"/>',
      shield: '<path d="M12 3 20 6v5c0 5-3.4 8.1-8 10-4.6-1.9-8-5-8-10V6l8-3Z"/><path d="m9 12 2 2 4-5"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.4 2.6 3.6 5.6 3.6 9S14.4 18.4 12 21"/><path d="M12 3C9.6 5.6 8.4 8.6 8.4 12S9.6 18.4 12 21"/>',
      estate: '<path d="M4 10h16"/><path d="M6 10v9M10 10v9M14 10v9M18 10v9"/><path d="M3 21h18"/><path d="M12 3 4 8h16l-8-5Z"/>',
      chart: '<path d="M4 19h16"/><path d="M6 16l4-5 3 3 5-8"/><path d="M15 6h3v3"/>',
      brush: '<path d="m15 4 5 5-9 9H6v-5l9-9Z"/><path d="M14 5l5 5"/><path d="M6 18l-2 2"/>',
      concierge: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M4 21a8 8 0 0 1 16 0"/><path d="M8 4h8"/>',
      anchor: '<path d="M12 4v14"/><circle cx="12" cy="5" r="2"/><path d="M5 12h14"/><path d="M6 15a6 6 0 0 0 12 0"/><path d="m5 15 2-2M19 15l-2-2"/>',
      scale: '<path d="M12 3v18"/><path d="M5 7h14"/><path d="m6 7-3 6h6L6 7Z"/><path d="m18 7-3 6h6l-3-6Z"/><path d="M8 21h8"/>',
      construction: '<path d="M4 20h16"/><path d="M6 20V9l6-4 6 4v11"/><path d="M9 20v-6h6v6"/><path d="M8 10h8"/>',
      wellness: '<path d="M12 20c4-2 6-5 6-9-4 .3-6 2.2-6 6"/><path d="M12 20c-4-2-6-5-6-9 4 .3 6 2.2 6 6"/><path d="M12 11c0-3 1.4-5.2 4-7 .9 3.5-.3 6-4 9"/><path d="M8 21h8"/>',
      phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19 19 0 0 1-8.3-3 18.7 18.7 0 0 1-5.7-5.7 19 19 0 0 1-3-8.3A2 2 0 0 1 4.8 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.5a2 2 0 0 1-.4 2.1L8.7 9.6a16 16 0 0 0 5.7 5.7l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.6.5 2.5.6a2 2 0 0 1 1.7 2Z"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
      message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z"/>',
      pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
      lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 14v2"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      diamond: '<path d="M6 3h12l4 6-10 12L2 9l4-6Z"/><path d="M2 9h20"/><path d="m8 3 4 18 4-18"/>',
      handshake: '<path d="M8 12 5.5 9.5a2.2 2.2 0 0 1 0-3.1l.2-.2a2.2 2.2 0 0 1 3.1 0L12 9.5"/><path d="m16 12 2.5-2.5a2.2 2.2 0 0 0 0-3.1l-.2-.2a2.2 2.2 0 0 0-3.1 0L12 9.5"/><path d="m8 12 4 4 4-4"/><path d="m10 18 2 2 2-2"/>',
      helicopter: '<path d="M4 8h16"/><path d="M10 8V5h4v3"/><path d="M7 12h8l3 4h-8l-3-4Z"/><path d="M15 12h4"/><path d="M7 16H4"/><path d="M10 19h5"/>',
      sailboat: '<path d="M4 18h16l-2 3H6l-2-3Z"/><path d="M12 3v15"/><path d="M12 5 6 16h6"/><path d="M12 8l6 8h-6"/>',
      chef: '<path d="M7 10a4 4 0 0 1 1-7 4.5 4.5 0 0 1 8 0 4 4 0 0 1 1 7"/><path d="M7 10h10v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9Z"/><path d="M10 14h4"/>',
      wine: '<path d="M8 3h8v5a4 4 0 0 1-8 0V3Z"/><path d="M12 12v7"/><path d="M8 21h8"/><path d="M8 7h8"/>',
      ski: '<path d="M6 20c4 1.2 8 1.2 12 0"/><path d="m8 16 4-5 4 5"/><path d="m12 11 1-5"/><path d="M15 6h.01"/><path d="M10 16l-3 3M14 16l3 3"/>',
      compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
      golf: '<path d="M6 20h12"/><path d="M8 20c.5-3 3-4 6-4s5.5 1 6 4"/><path d="M7 4v12"/><path d="M7 4h8l-2 3 2 3H7"/>',
      telescope: '<path d="m5 13 8-4 2 4-8 4-2-4Z"/><path d="m14 8 3-1 3 6-3 1"/><path d="M9 16l-3 5"/><path d="M13 14l3 7"/><path d="M6 21h10"/>',
      dining: '<path d="M7 3v8"/><path d="M4 3v5a3 3 0 0 0 6 0V3"/><path d="M7 11v10"/><path d="M17 3v18"/><path d="M14 3h6v8h-6V3Z"/>',
      events: '<path d="M5 21V8l7-5 7 5v13"/><path d="M9 21v-7h6v7"/><path d="M8 10h8"/><path d="M4 21h16"/>',
      shopping: '<path d="M6 8h12l-1 13H7L6 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
      education: '<path d="m3 8 9-4 9 4-9 4-9-4Z"/><path d="M7 10v5c2.8 2 7.2 2 10 0v-5"/><path d="M21 8v7"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
    };

    var iconMap = {
      '🏆':'award','🤖':'bot','✈':'plane','✈️':'plane','🛡':'shield','🛡️':'shield','🌍':'globe',
      '🏛':'estate','🏛️':'estate','📈':'chart','🎨':'brush','🎩':'concierge','⚓':'anchor',
      '⚖':'scale','⚖️':'scale','🏗':'construction','🏗️':'construction','🧘':'wellness',
      '📞':'phone','✉':'mail','✉️':'mail','💬':'message','📍':'pin','🎯':'target',
      '🔒':'lock','⏰':'clock','💎':'diamond','🤝':'handshake','🚁':'helicopter',
      '⛵':'sailboat','👨‍🍳':'chef','🍷':'wine','⛷':'ski','⛷️':'ski','🦁':'compass',
      '⛳':'golf','🔭':'telescope','🍽':'dining','🍽️':'dining','🎪':'events','🎉':'events',
      '🛍':'shopping','🛍️':'shopping','🎓':'education','🔐':'lock','👤':'user','⏱':'clock'
    };

    var regionMap = {
      '🇮🇹':'IT','🇺🇸':'US','🇧🇸':'BS','🇨🇭':'CH','🇮🇩':'ID','🇦🇪':'AE','🇵🇹':'PT','🇬🇷':'GR',
      '🇬🇧':'UK','🇫🇷':'FR','🇸🇬':'SG'
    };

    function normalizeIconText(text) {
      return (text || '').replace(/\uFE0F/g, '').trim();
    }

    function iconHtml(name) {
      if (!icons[name]) return '';
      return '<span class="lux-pro-icon" aria-hidden="true"><svg viewBox="0 0 24 24">' + icons[name] + '</svg></span>';
    }

    function escapeHtml(text) {
      return String(text).replace(/[&<>"']/g, function (char) {
        return ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char];
      });
    }

    document.querySelectorAll('.feat-icon,.svc-icon,.smi-icon,.req-chip-icon,.exp-detail-icon,.contact-icon,.value-icon').forEach(function (el) {
      if (el.querySelector('.lux-pro-icon')) return;
      var raw = (el.textContent || '').trim();
      var iconName = iconMap[raw] || iconMap[normalizeIconText(raw)];
      if (!iconName) return;
      el.innerHTML = iconHtml(iconName);
    });

    document.querySelectorAll('.exp-info span').forEach(function (span) {
      if (span.querySelector('.lux-pro-icon')) return;
      var text = (span.textContent || '').trim();
      Object.keys(iconMap).some(function (emoji) {
        if (normalizeIconText(text).indexOf(normalizeIconText(emoji)) !== 0) return false;
        var label = text.replace(emoji, '').replace(normalizeIconText(emoji), '').trim();
        span.innerHTML = iconHtml(iconMap[emoji]) + escapeHtml(label);
        return true;
      });
    });

    document.querySelectorAll('.presence-flag,.market-flag,.office-flag').forEach(function (el) {
      if (el.querySelector('.lux-region-code')) return;
      var code = regionMap[(el.textContent || '').trim()];
      if (!code) return;
      el.innerHTML = '<span class="lux-region-code">' + code + '</span>';
    });
  }

  /* ── 9. FOOTER WAVE VIDEO ── */
  function initFooterWaveVideos() {
    var footers = document.querySelectorAll('.luxury-footer');
    if (!footers.length) return;

    footers.forEach(function (footer) {
      var existingWave = footer.querySelector('video[src*="waves.mp4"], video[data-src*="waves.mp4"], video source[src*="waves.mp4"]');
      if (existingWave) {
        var existingVideo = existingWave.tagName && existingWave.tagName.toLowerCase() === 'source'
          ? existingWave.parentElement
          : existingWave;
        if (existingVideo && existingVideo.classList) existingVideo.classList.add('footer-waves-video');
        return;
      }

      var video = document.createElement('video');
      video.className = 'footer-waves-video';
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.preload = 'none';
      video.setAttribute('aria-hidden', 'true');
      video.setAttribute('data-src', 'waves.mp4');

      var overlay = document.createElement('div');
      overlay.className = 'footer-waves-overlay';
      overlay.setAttribute('aria-hidden', 'true');

      footer.insertBefore(overlay, footer.firstChild);
      footer.insertBefore(video, overlay);
    });
  }

  /* ── 9. LAZY VIDEO LOADING ── */
  function initLazyVideos() {
    var videos = document.querySelectorAll('video[data-src]');
    if (!videos.length) return;

    if (!('IntersectionObserver' in window)) {
      videos.forEach(function (v) {
        if (v.dataset.src) {
          v.src = v.dataset.src;
          v.load();
          if (v.autoplay && v.play) {
            var attempt = v.play();
            if (attempt && attempt.catch) attempt.catch(function () {});
          }
        }
      });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var v = entry.target;
          if (v.dataset.src) {
            v.src = v.dataset.src;
            v.load();
            if (v.autoplay && v.play) {
              var attempt = v.play();
              if (attempt && attempt.catch) attempt.catch(function () {});
            }
          }
          io.unobserve(v);
        }
      });
    }, { rootMargin: '300px' });

    videos.forEach(function (v) { io.observe(v); });
  }

  /* ── 9. PAGE TRANSITIONS ── */
  var isTransitioning = false;

  function injectTransitionOverlay() {
    if (document.getElementById('lux-transition')) return;
    var div = document.createElement('div');
    div.id = 'lux-transition';
    div.innerHTML =
      '<div class="lux-curtain lux-c1"></div>' +
      '<div class="lux-curtain lux-c2"></div>' +
      '<div class="lux-curtain lux-c3"></div>' +
      '<div class="lux-t-center">' +
        '<div class="lux-t-logo">LUXE ESTATE</div>' +
        '<div class="lux-t-line"></div>' +
        '<div class="lux-t-sub">Redefining Luxury</div>' +
      '</div>';
    document.body.appendChild(div);
  }

  function exitTransition(href) {
    if (isTransitioning) return;
    isTransitioning = true;

    var overlay  = document.getElementById('lux-transition');
    if (!overlay) { window.location.href = href; return; }

    var curtains = overlay.querySelectorAll('.lux-curtain');
    var center   = overlay.querySelector('.lux-t-center');
    var line     = overlay.querySelector('.lux-t-line');

    curtains.forEach(function (c, i) {
      c.style.cssText = 'transform:translateY(100%);transition:none';
    });

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        curtains.forEach(function (c, i) {
          c.style.transition = 'transform ' + (0.55 + i * 0.06) + 's cubic-bezier(0.77,0,0.18,1) ' + (i * 0.06) + 's';
          c.style.transform  = 'translateY(0)';
        });
      });
    });

    setTimeout(function () {
      if (center) { center.style.transition = 'opacity 0.4s ease'; center.style.opacity = '1'; }
      if (line)   { line.style.transform = 'scaleX(1)'; }
    }, 420);

    setTimeout(function () { window.location.href = href; }, 950);
  }

  function enterTransition() {
    var overlay  = document.getElementById('lux-transition');
    if (!overlay) { isTransitioning = false; return; }

    var curtains = overlay.querySelectorAll('.lux-curtain');
    var center   = overlay.querySelector('.lux-t-center');

    curtains.forEach(function (c) {
      c.style.transition = 'none';
      c.style.transform  = 'translateY(0)';
    });

    if (center) center.style.opacity = '0';

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        curtains.forEach(function (c, i) {
          c.style.transition = 'transform ' + (0.65 + i * 0.07) + 's cubic-bezier(0.77,0,0.18,1) ' + (i * 0.07) + 's';
          c.style.transform  = 'translateY(-100%)';
        });
        setTimeout(function () { isTransitioning = false; }, 1000);
      });
    });
  }

  function initPageTransitions() {
    injectTransitionOverlay();
    enterTransition();

    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (!href ||
          href.charAt(0) === '#' ||
          href.indexOf('mailto:') === 0 ||
          href.indexOf('tel:') === 0 ||
          href.indexOf('http://') === 0 ||
          href.indexOf('https://') === 0 ||
          href.indexOf('javascript:') === 0 ||
          a.target === '_blank') return;

      a.addEventListener('click', function (e) {
        e.preventDefault();
        exitTransition(href);
      });
    });
  }

  /* ── 10. TOAST NOTIFICATION ── */
  window.showToast = function (msg) {
    var container = document.getElementById('toast-container-lux');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container-lux';
      document.body.appendChild(container);
    }
    var t = document.createElement('div');
    t.className = 'lux-toast';
    t.textContent = msg;
    container.appendChild(t);
    setTimeout(function () {
      t.classList.add('out');
      setTimeout(function () { t.remove(); }, 320);
    }, 3500);
  };

  /* ── 11. ACTIVE NAV LINK HIGHLIGHT ── */
  function setActiveNav() {
    var pathname = window.location.pathname.replace(/\/$/, '') || '/';
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      var href = (a.getAttribute('href') || '').replace(/\/$/, '') || '/';
      if (href === pathname) a.classList.add('active');
    });
  }

  /* ── INIT ── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    /* Remove scroll-lock on inner pages that have no intro video */
    if (!document.getElementById('site-intro')) {
      document.body.classList.remove('intro-active');
    }
    initReveal();
    initCountUp();
    initParallax();
    initCinematicSectionBackdrops();
    initFAQ();
    initProfessionalIcons();
    initFooterWaveVideos();
    initLazyVideos();
    initPageTransitions();
    setActiveNav();
  }

})();
