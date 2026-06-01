/* LUXE ESTATE — social-links.js
   Floating social sidebar injected on every page.
*/
(function () {
  'use strict';

  /* Update these URLs with your real social profiles. */
  var ICONS = {
    whatsapp: '<svg class="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M12 2C6.477 2 2 6.23 2 11.5c0 1.92.57 3.7 1.55 5.2L2 22l5.46-1.43A10.7 10.7 0 0 0 12 21c5.523 0 10-4.23 10-9.5S17.523 2 12 2zm0 17.3c-1.5 0-2.96-.39-4.22-1.12l-.3-.17-3.24.85.86-3.08-.2-.3C3.94 14.1 3.5 12.83 3.5 11.5c0-4.33 3.58-7.84 8.5-7.84s8.5 3.51 8.5 7.84-3.58 7.96-8.5 7.96z"/>' +
      '<path d="M16.7 13.9c-.2-.1-1.2-.6-1.38-.67-.19-.07-.33-.1-.47.1-.14.2-.54.67-.66.8-.12.14-.24.16-.44.06-.2-.1-.85-.31-1.62-1-.6-.54-1-1.2-1.12-1.4-.12-.2-.01-.3.09-.4.09-.1.2-.24.3-.36.1-.12.14-.2.2-.34.07-.14.03-.26-.01-.36-.05-.1-.47-1.08-.65-1.48-.17-.41-.35-.35-.47-.35h-.4c-.14 0-.36.05-.55.26-.19.2-.72.7-.72 1.72s.74 2 0 2.14c.1.14 1.45 2.2 3.5 3.1.49.2.87.33 1.17.42.49.14.94.12 1.3.07.4-.06 1.2-.48 1.37-.95.17-.46.17-.86.12-.95-.05-.08-.19-.13-.39-.23z"/>' +
    '</svg>',
    instagram: '<svg class="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="4" y="4" width="16" height="16" rx="4"/>' +
      '<circle cx="12" cy="12" r="4"/>' +
      '<circle cx="17.5" cy="6.5" r="1"/>' +
    '</svg>',
    facebook: '<svg class="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M14 8h3V5h-3a4 4 0 0 0-4 4v2H7v3h3v6h3v-6h3l1-3h-4V9a1 1 0 0 1 1-1z"/>' +
    '</svg>',
    x: '<svg class="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M5 5l14 14M19 5L5 19"/>' +
    '</svg>',
    linkedin: '<svg class="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M7 10v8"/>' +
      '<circle cx="7" cy="7" r="1" fill="currentColor" stroke="none"/>' +
      '<path d="M11 10h3a3 3 0 0 1 3 3v5"/>' +
      '<path d="M11 10v8"/>' +
    '</svg>',
    email: '<svg class="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="4" y="6" width="16" height="12" rx="2"/>' +
      '<path d="M4 7l8 6 8-6"/>' +
    '</svg>'
  };

  var SOCIAL_LINKS = [
    { label: 'WhatsApp', href: 'https://wa.me/15551234567', text: 'WA', status: 'online', icon: ICONS.whatsapp, className: 'whatsapp-item' },
    { label: 'Instagram', href: 'https://instagram.com/', text: 'IG', icon: ICONS.instagram, className: 'instagram-item' },
    { label: 'Facebook', href: 'https://facebook.com/', text: 'FB', icon: ICONS.facebook, className: 'facebook-item' },
    { label: 'X (Twitter)', href: 'https://x.com/', text: 'X', icon: ICONS.x, className: 'x-item' },
    { label: 'LinkedIn', href: 'https://linkedin.com/', text: 'IN', icon: ICONS.linkedin, className: 'linkedin-item' },
    { label: 'Email', href: 'mailto:concierge@luxeestate.com', text: 'EM', icon: ICONS.email, className: 'email-item' }
  ];

  function ensureStyles() {
    if (document.getElementById('social-sidebar-styles')) return;
    var style = document.createElement('style');
    style.id = 'social-sidebar-styles';
    style.textContent = [
      '.social-sidebar {',
      '  position: fixed;',
      '  right: 1.25rem;',
      '  top: 50%;',
      '  transform: translateY(-50%);',
      '  z-index: 8600;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 0.35rem;',
      '  padding: 0.55rem 0.45rem;',
      '  background: rgba(6, 6, 10, 0.82);',
      '  border: 1px solid rgba(255, 255, 255, 0.08);',
      '  border-radius: 16px;',
      '  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.03);',
      '  backdrop-filter: blur(12px);',
      '}',
      '.social-sidebar-item {',
      '  width: 44px;',
      '  height: 44px;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  border-radius: 12px;',
      '  color: rgba(240, 236, 228, 0.7);',
      '  background: transparent;',
      '  border: 1px solid transparent;',
      '  font-size: 0.62rem;',
      '  font-weight: 600;',
      '  letter-spacing: 0.12em;',
      '  text-transform: uppercase;',
      '  text-decoration: none;',
      '  font-family: var(--font-body, "Inter", Arial, sans-serif);',
      '  position: relative;',
      '  transition: transform 0.2s ease, color 0.2s ease, background 0.2s ease, border-color 0.2s ease;',
      '}',
      '.social-sidebar-item svg {',
      '  width: 18px;',
      '  height: 18px;',
      '  display: block;',
      '}',
      '.social-sidebar-item.whatsapp-item:hover {',
      '  color: #25d366;',
      '  background: rgba(37, 211, 102, 0.14);',
      '  border-color: rgba(37, 211, 102, 0.45);',
      '}',
      '.social-sidebar-item.instagram-item:hover {',
      '  color: #e1306c;',
      '  background: rgba(225, 48, 108, 0.14);',
      '  border-color: rgba(225, 48, 108, 0.45);',
      '}',
      '.social-sidebar-item.facebook-item:hover {',
      '  color: #1877f2;',
      '  background: rgba(24, 119, 242, 0.14);',
      '  border-color: rgba(24, 119, 242, 0.45);',
      '}',
      '.social-sidebar-item.x-item:hover {',
      '  color: #f5f5f5;',
      '  background: rgba(255, 255, 255, 0.12);',
      '  border-color: rgba(255, 255, 255, 0.3);',
      '}',
      '.social-sidebar-item.linkedin-item:hover {',
      '  color: #0a66c2;',
      '  background: rgba(10, 102, 194, 0.14);',
      '  border-color: rgba(10, 102, 194, 0.45);',
      '}',
      '.social-sidebar-item.email-item:hover {',
      '  color: #f2b84b;',
      '  background: rgba(242, 184, 75, 0.16);',
      '  border-color: rgba(242, 184, 75, 0.45);',
      '}',
      '.social-sidebar-item:hover {',
      '  color: var(--social-accent, #e5132e);',
      '  background: rgba(229, 9, 20, 0.12);',
      '  border-color: rgba(229, 9, 20, 0.35);',
      '  transform: translateX(-4px);',
      '}',
      '.social-sidebar-item::after {',
      '  content: attr(data-label);',
      '  position: absolute;',
      '  right: calc(100% + 10px);',
      '  top: 50%;',
      '  transform: translateY(-50%);',
      '  background: rgba(6, 6, 10, 0.92);',
      '  color: #f8f5ef;',
      '  font-size: 0.6rem;',
      '  letter-spacing: 0.14em;',
      '  text-transform: uppercase;',
      '  padding: 0.35rem 0.5rem;',
      '  border-radius: 8px;',
      '  border: 1px solid rgba(255, 255, 255, 0.08);',
      '  opacity: 0;',
      '  pointer-events: none;',
      '  white-space: nowrap;',
      '  transition: opacity 0.2s ease, transform 0.2s ease;',
      '}',
      '.social-sidebar-item:hover::after {',
      '  opacity: 1;',
      '  transform: translate(-4px, -50%);',
      '}',
      '.social-sidebar-item[data-status="online"]::before {',
      '  content: "";',
      '  position: absolute;',
      '  top: 8px;',
      '  right: 8px;',
      '  width: 7px;',
      '  height: 7px;',
      '  border-radius: 50%;',
      '  background: #2fd57b;',
      '  box-shadow: 0 0 8px rgba(47, 213, 123, 0.8);',
      '}',
      '@media (max-width: 720px) {',
      '  .social-sidebar {',
      '    top: auto;',
      '    bottom: 6.2rem;',
      '    right: auto;',
      '    left: 1rem;',
      '    transform: none;',
      '    flex-direction: row;',
      '    border-radius: 14px;',
      '    padding: 0.35rem 0.5rem;',
      '  }',
      '  .social-sidebar-item {',
      '    width: 38px;',
      '    height: 38px;',
      '    font-size: 0.56rem;',
      '  }',
      '  .social-sidebar-item:hover {',
      '    transform: translateY(-3px);',
      '  }',
      '  .social-sidebar-item::after {',
      '    display: none;',
      '  }',
      '}',
      '@media (max-width: 420px) {',
      '  .social-sidebar {',
      '    bottom: 5.4rem;',
      '    right: 0.7rem;',
      '  }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function buildLink(link) {
    var isExternal = /^https?:\/\//.test(link.href);
    var target = isExternal ? ' target="_blank" rel="noopener"' : '';
    var status = link.status ? ' data-status="' + link.status + '"' : '';
    var content = link.icon || link.text || '';
    var className = 'social-sidebar-item' + (link.className ? ' ' + link.className : '');
    return '<a class="' + className + '"' + status +
      ' href="' + link.href + '" aria-label="' + link.label + '" title="' + link.label + '"' +
      ' data-label="' + link.label + '"' + target + '>' + content + '</a>';
  }

  function injectSidebar() {
    if (document.getElementById('social-sidebar')) return;
    var wrap = document.createElement('div');
    wrap.className = 'social-sidebar';
    wrap.id = 'social-sidebar';
    wrap.setAttribute('role', 'navigation');
    wrap.setAttribute('aria-label', 'Social links');
    wrap.innerHTML = SOCIAL_LINKS.map(buildLink).join('');
    document.body.appendChild(wrap);
  }

  function init() {
    if (!document.body) return;
    ensureStyles();
    injectSidebar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
