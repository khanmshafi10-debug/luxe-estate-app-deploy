/**
 * Luxe Estate — Page Heading Typewriter
 * Word-by-word cinematic slide-up reveal for [data-typewrite] elements.
 * Handles plain text, <em>, <br>, nested tags.
 */
(function () {
  'use strict';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* ── Shared CSS injected once ── */
  var style = document.createElement('style');
  style.textContent =
    '.tw-word{' +
      'display:inline-block;' +
      'opacity:0;' +
      'transform:translateY(30px) skewY(1.5deg);' +
      'transition:opacity .72s cubic-bezier(.22,1,.36,1),transform .72s cubic-bezier(.22,1,.36,1);' +
    '}' +
    '.tw-word.tw-vis{opacity:1;transform:translateY(0) skewY(0);}' +
    '.tw-word em,.tw-word .tw-em{color:var(--gold,#c9a96e);font-style:italic;}';
  document.head.appendChild(style);

  var STAGGER = 130; /* ms between each word */

  /* ── Parse element into word-spans while preserving <em> / <br> ── */
  function splitAndAnimate(el) {
    var html   = el.innerHTML;
    var temp   = document.createElement('div');
    temp.innerHTML = html;

    var fragments = []; /* { type: 'word'|'space'|'br', text, isEm } */

    function walk(node, isEm) {
      if (node.nodeType === 3) { /* text node */
        node.textContent.split(/(\s+)/).forEach(function (tok) {
          if (!tok) return;
          if (/^\s+$/.test(tok)) {
            fragments.push({ type: 'space', text: tok });
          } else {
            fragments.push({ type: 'word', text: tok, isEm: isEm });
          }
        });
      } else if (node.nodeType === 1) {
        var tag = node.tagName.toUpperCase();
        if (tag === 'BR') {
          fragments.push({ type: 'br' });
        } else if (tag === 'EM' || tag === 'I') {
          [].slice.call(node.childNodes).forEach(function (c) { walk(c, true); });
        } else {
          /* Any other inline element — recurse, inheriting isEm */
          [].slice.call(node.childNodes).forEach(function (c) { walk(c, isEm); });
        }
      }
    }

    [].slice.call(temp.childNodes).forEach(function (n) { walk(n, false); });

    /* Rebuild element content */
    el.innerHTML = '';
    var wordSpans = [];

    fragments.forEach(function (f) {
      if (f.type === 'space') {
        el.appendChild(document.createTextNode(f.text));
      } else if (f.type === 'br') {
        el.appendChild(document.createElement('br'));
      } else {
        var s   = document.createElement('span');
        s.className = 'tw-word';
        if (f.isEm) {
          var em  = document.createElement('em');
          em.className = 'tw-em';
          em.textContent = f.text;
          s.appendChild(em);
        } else {
          s.textContent = f.text;
        }
        el.appendChild(s);
        wordSpans.push(s);
      }
    });

    /* Staggered reveal */
    wordSpans.forEach(function (span, i) {
      setTimeout(function () { span.classList.add('tw-vis'); }, 80 + i * STAGGER);
    });
  }

  /* ── Observer — fires once per element when it enters viewport ── */
  function init() {
    var els = [].slice.call(document.querySelectorAll('[data-typewrite]'));
    if (!els.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          splitAndAnimate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    els.forEach(function (el) { io.observe(el); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
