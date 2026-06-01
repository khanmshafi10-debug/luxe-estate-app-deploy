/* ═══════════════════════════════════════════════════════════
   LUXE ESTATE — robot-chat.js
   Nexus HD 4K AI Robot — Gemini + Speech Synthesis
   Get your FREE key at: https://aistudio.google.com
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ══════════════════════════════════════════════════════════
     CONFIG — paste your free Gemini key below
     https://aistudio.google.com → Get API Key → Create API Key
  ══════════════════════════════════════════════════════════ */
  var GEMINI_API_KEY = '';   // ← your key here
  var GEMINI_URL     = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

  var AI_SYSTEM_PROMPT =
    'You are Nexus, a world-class AI housing and real estate expert concierge for Luxe Estate. ' +
    'You have deep encyclopedic knowledge of housing and real estate in every country on earth. ' +
    'Treat every housing or property question as your specialty — answer it confidently, accurately, and helpfully. ' +
    'Keep responses to 3-5 clear sentences. Warm, knowledgeable, professional tone. ' +
    'Reply in the same language the user writes in. ' +
    'For completely unrelated topics reply ONLY: "I\'m your dedicated housing and real estate expert — I\'m not set up to help with that topic." ' +
    'For bookings/availability: direct to concierge@luxeestate.com or +1 (800) 123-4567 (available 24/7). ' +
    'LUXE ESTATE PROPERTIES ($2,800–$15,000/night luxury rentals): ' +
    '1. The Glass Edge — Amalfi Coast, Italy — $4,500/nt — Villa — 5 beds 6 baths — Infinity Pool, Private Chef, Helipad, Wine Cellar. ' +
    '2. Nocturne Estate — Joshua Tree, California — $3,200/nt — Estate — 4 beds 4 baths — Fire Pit, Stargazing Deck, Heated Pool. ' +
    '3. Shadow Palm Mansion — Bali, Indonesia — $2,800/nt — Mansion — 6 beds 7 baths — Private Beach, Jungle Spa, Yoga Pavilion. ' +
    '4. The Obsidian Penthouse — Manhattan, New York — $5,500/nt — Penthouse — 3 beds 4 baths — Rooftop Pool, Private Elevator, Wine Vault. ' +
    '5. Ironwood Chalet — Zermatt, Switzerland — $6,000/nt — Mountain Retreat — 7 beds 8 baths — Ski-in/Ski-out, Indoor Pool, Sauna. ' +
    '6. Isla Umbra — Exuma, Bahamas — $15,000/nt — Private Island — 10 beds 12 baths — Yacht Dock, Full Staff. ' +
    'SITE FACTS: Luxe Estate is a luxury real estate platform and concierge. ' +
    'Home highlights 2,400+ estates across 48 countries, 99% client satisfaction, and 24/7 concierge access. ' +
    'Pages: Home, Properties, Services, Experiences, Investment, Concierge, Journal, About, Contact, Gallery, Premium Hybrid Portfolio, Robot Demo. ' +
    'Contact: concierge@luxeestate.com, +1 (800) 123-4567, WhatsApp +1 (555) 123-4567, HQ in Rome. ' +
    'Services include property management, investment advisory, interior curation, private aviation, superyacht charter, legal and tax advisory, and art management. ' +
    'Experiences include helicopter tours, private chef, superyacht charter, spa and wellness, wine tasting, and wilderness expeditions. ' +
    'Investment highlights: $12B+ transactions, 8.4% average annual yield, top markets include Dubai, Algarve, Verbier, Amalfi, Mykonos, Manhattan, Bahamas, and Bali.';

  /* ── STATE ── */
  var chatHistory  = [];
  var isChatOpen   = false;
  var isListening  = false;
  var recognition  = null;
  var talkInterval = null;
  var mouthPulseTimer = null;
  var _robotRaf    = null;
  var cx = window.innerWidth  / 2;
  var cy = window.innerHeight / 2;

  /* ── INJECT ROBOT HTML ── */
  function injectRobot() {
    if (document.getElementById('nexus-robot')) return;

    /* ── Robot widget ── */
    var widget = document.createElement('div');
    widget.className = 'ai-concierge';
    widget.id        = 'nexus-robot';
    widget.setAttribute('aria-label', 'Nexus AI Concierge — click to chat');
    widget.innerHTML =
      '<div class="scene">' +
        '<div class="robot-wrapper" id="robotWrapper">' +
          '<div class="head-container" id="robotHead">' +
            '<div class="head-shell">' +
              '<div class="ear left"><div class="ear-glow"></div></div>' +
              '<div class="ear right"><div class="ear-glow"></div></div>' +
              '<div class="visor">' +
                '<div class="face-features" id="robotFace">' +
                  '<div class="eyes">' +
                    '<div class="eye"></div>' +
                    '<div class="eye"></div>' +
                  '</div>' +
                  '<div class="mouth" id="robotMouth"></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="body-container" id="robotBody">' +
            '<div class="arm left"></div>' +
            '<div class="arm right"></div>' +
            '<div class="body-shell"><div class="chest-ring"></div></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="ui-container">' +
        '<div class="status-bubble" id="nexusStatus">SYSTEM READY</div>' +
        '<button class="mic-btn" id="nexusMic" title="Click to Speak" aria-label="Activate Nexus voice">' +
          '<svg class="mic-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
            '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>' +
            '<path d="M19 10v2a7 7 0 0 1-14 0v-2H3v2a9 9 0 0 0 8 8.94V23h2v-2.06A9 9 0 0 0 21 12v-2h-2z"/>' +
          '</svg>' +
        '</button>' +
      '</div>';
    document.body.appendChild(widget);

    /* ── Chat panel ── */
    var panel = document.createElement('div');
    panel.className = 'ai-chat-panel';
    panel.id = 'nexusChatPanel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Nexus AI Concierge Chat');
    panel.innerHTML =
      '<div class="ai-chat-header">' +
        '<div class="ai-chat-header-info">' +
          '<div class="ai-chat-avatar">N</div>' +
          '<div>' +
            '<div class="ai-chat-name">Nexus AI Concierge</div>' +
            '<div class="ai-chat-online"><span class="ai-online-dot"></span>Online — Powered by Gemini AI</div>' +
          '</div>' +
        '</div>' +
        '<button class="ai-chat-close-btn" id="nexusChatClose" aria-label="Close chat">&times;</button>' +
      '</div>' +
      '<div class="ai-chat-messages" id="nexusChatMessages" role="log" aria-live="polite"></div>' +
      '<div class="ai-chat-typing" id="nexusTyping"><span></span><span></span><span></span></div>' +
      '<div class="ai-chat-suggestions" id="nexusSuggestions"></div>' +
      '<div class="ai-chat-input-row">' +
        '<input type="text" id="nexusChatInput" class="ai-chat-input"' +
          ' placeholder="Ask about properties, renting, investing..."' +
          ' maxlength="500" autocomplete="off" aria-label="Type your message">' +
        '<button class="ai-chat-voice-btn" id="nexusChatVoice" title="Voice input" aria-label="Voice input">' +
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">' +
            '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>' +
            '<path d="M19 10v2a7 7 0 0 1-14 0v-2H3v2a9 9 0 0 0 8 8.94V23h2v-2.06A9 9 0 0 0 21 12v-2h-2z"/>' +
          '</svg>' +
        '</button>' +
        '<button class="ai-chat-send-btn" id="nexusChatSend" aria-label="Send message">' +
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">' +
            '<line x1="22" y1="2" x2="11" y2="13"/>' +
            '<polygon points="22 2 15 22 11 13 2 9 22 2"/>' +
          '</svg>' +
        '</button>' +
      '</div>' +
      '<div class="ai-chat-footer-note">Powered by Google Gemini AI &bull; Housing &amp; Real Estate Expert</div>';
    document.body.appendChild(panel);

    /* ── Overlay ── */
    var overlay = document.createElement('div');
    overlay.className = 'ai-chat-overlay';
    overlay.id = 'nexusChatOverlay';
    document.body.appendChild(overlay);

    /* ── Wire up events ── */
    widget.addEventListener('click', function (e) {
      // Don't double-fire if mic button clicked
      if (e.target.closest('#nexusMic')) return;
      openChat();
    });

    document.getElementById('nexusMic').addEventListener('click', function (e) {
      e.stopPropagation();
      if (!isChatOpen) openChat();
      toggleVoice();
    });

    document.getElementById('nexusChatClose').addEventListener('click', closeChat);
    document.getElementById('nexusChatOverlay').addEventListener('click', closeChat);
    document.getElementById('nexusChatSend').addEventListener('click', sendMessage);
    document.getElementById('nexusChatVoice').addEventListener('click', toggleVoice);

    document.getElementById('nexusChatInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    });

    /* ── Setup mouse tracking + lighting ── */
    initMouseTracking();

    /* ── Position chat panel above robot ── */
    positionChatPanel();
    window.addEventListener('resize', positionChatPanel, { passive: true });

    /* ── Setup speech ── */
    initSpeechRecognition();

    /* ── Welcome message ── */
    addMessage('nexus',
      "Hello! I'm Nexus, your AI housing and real estate expert. I can answer any question about renting, buying, pricing, tenant rights, neighborhoods, or property investment — anywhere in the world. What would you like to know?"
    );
    showSuggestions();
  }

  /* ══════════════════════════════════════════════════════════
     3D MOUSE TRACKING + DYNAMIC LIGHTING
  ══════════════════════════════════════════════════════════ */
  function initMouseTracking() {
    window.addEventListener('resize', function () {
      cx = window.innerWidth / 2;
      cy = window.innerHeight / 2;
    }, { passive: true });

    document.addEventListener('mousemove', function (e) {
      if (_robotRaf) return;
      _robotRaf = requestAnimationFrame(function () {
        _robotRaf = null;

        var head = document.getElementById('robotHead');
        var face = document.getElementById('robotFace');
        var body = document.getElementById('robotBody');

        if (head && face && body) {
          var ox = (e.clientX - cx) / cx;
          var oy = (e.clientY - cy) / cy;
          // Clamp rotation
          ox = Math.max(-1, Math.min(1, ox));
          oy = Math.max(-1, Math.min(1, oy));

          head.style.transform = 'rotateY(' + (ox * 22).toFixed(2) + 'deg) rotateX(' + (-oy * 16).toFixed(2) + 'deg)';
          face.style.transform = 'translate(' + (ox * 10).toFixed(2) + 'px,' + (oy * 7).toFixed(2) + 'px) translateZ(15px)';
          body.style.transform = 'rotateY(' + (ox * 10).toFixed(2) + 'deg) rotateX(' + (-oy * 5).toFixed(2) + 'deg)';
        }

        // Dynamic lighting (--light-x / --light-y drive gradients in CSS)
        var lx = ((e.clientX / window.innerWidth) * 100).toFixed(1);
        var ly = ((e.clientY / window.innerHeight) * 100).toFixed(1);
        document.documentElement.style.setProperty('--light-x', lx + '%');
        document.documentElement.style.setProperty('--light-y', ly + '%');
      });
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      var head = document.getElementById('robotHead');
      var face = document.getElementById('robotFace');
      var body = document.getElementById('robotBody');
      if (head) head.style.transform = '';
      if (face) face.style.transform = 'translate(0,0) translateZ(15px)';
      if (body) body.style.transform = '';
      document.documentElement.style.setProperty('--light-x', '35%');
      document.documentElement.style.setProperty('--light-y', '25%');
    });
  }

  function positionChatPanel() {
    var widget = document.getElementById('nexus-robot');
    var panel  = document.getElementById('nexusChatPanel');
    if (!widget || !panel) return;

    var navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;

    /* getBoundingClientRect accounts for CSS transforms (scale), so widgetRect.top
       is the VISUAL top of the robot including its scaled size */
    var widgetRect = widget.getBoundingClientRect();

    /* Space between navbar bottom and robot's visual top */
    var availableH = widgetRect.top - navH - 20;
    var panelH     = Math.min(580, Math.max(220, Math.floor(availableH)));

    /* Raise: push panel bottom up so it sits 10px above the robot's visual top */
    var raise = Math.max(0, Math.floor(window.innerHeight - widgetRect.top + 10));

    if (window.innerWidth <= 520) {
      raise  = 0;
      panelH = Math.min(panelH, window.innerHeight - navH - 20);
    }

    var rightOffset = Math.max(12, Math.round(window.innerWidth - widgetRect.right));

    /* Override max-height so panel fits exactly between navbar and robot */
    panel.style.maxHeight = panelH + 'px';
    panel.style.setProperty('--nexus-panel-raise', raise + 'px');
    panel.style.setProperty('--nexus-panel-right', rightOffset + 'px');
  }

  /* ══════════════════════════════════════════════════════════
     CHAT OPEN / CLOSE
  ══════════════════════════════════════════════════════════ */
  function openChat() {
    if (isChatOpen) return;
    isChatOpen = true;

    /* Slightly shrink robot so full head + lips stay visible below panel */
    var widget = document.getElementById('nexus-robot');
    if (widget) widget.classList.add('chat-open');

    /* Recalculate panel size/raise after robot shrink transition (400ms) */
    setTimeout(function () {
      positionChatPanel();
      document.getElementById('nexusChatPanel').classList.add('open');
      document.getElementById('nexusChatOverlay').classList.add('open');
    }, 420);

    /* Force navbar opaque so panel never bleeds through transparent nav */
    var nav = document.querySelector('.luxury-nav');
    if (nav) nav.classList.add('scrolled', 'chat-open');

    setStatus('READY');
    setTimeout(function () {
      var inp = document.getElementById('nexusChatInput');
      if (inp) inp.focus();
    }, 420);
  }

  function closeChat() {
    isChatOpen = false;
    document.getElementById('nexusChatPanel').classList.remove('open');
    document.getElementById('nexusChatOverlay').classList.remove('open');

    /* Restore robot to full size */
    var widget = document.getElementById('nexus-robot');
    if (widget) widget.classList.remove('chat-open');

    /* Remove forced navbar opacity only if user hasn't scrolled */
    var nav = document.querySelector('.luxury-nav');
    if (nav) {
      nav.classList.remove('chat-open');
      if (window.scrollY < 40) nav.classList.remove('scrolled');
    }

    stopVoice();
    cancelSpeech();
    setStatus('SYSTEM READY');
  }

  function toggleChat() {
    if (isChatOpen) closeChat(); else openChat();
  }

  /* ══════════════════════════════════════════════════════════
     STATUS + ROBOT EXPRESSIONS
  ══════════════════════════════════════════════════════════ */
  function setStatus(txt, color) {
    var el = document.getElementById('nexusStatus');
    if (!el) return;
    el.textContent = txt;
    el.style.color = color || 'rgba(255,255,255,0.6)';
  }

  function setMouthTalking(on) {
    var m = document.getElementById('robotMouth');
    if (!m) return;
    if (on) {
      clearInterval(talkInterval);
      talkInterval = null;
      m.classList.add('talking');
      talkInterval = setInterval(function () {
        var h = Math.floor(Math.random() * 14) + 5;
        var w = Math.floor(Math.random() * 12) + 18;
        m.style.height = h + 'px';
        m.style.width  = w + 'px';
      }, 100);
    } else {
      clearInterval(talkInterval);
      talkInterval = null;
      clearTimeout(mouthPulseTimer);
      mouthPulseTimer = null;
      m.classList.remove('talking');
      m.style.height = '';
      m.style.width  = '';
    }
  }

  function pulseMouth(char) {
    var m = document.getElementById('robotMouth');
    if (!m) return;
    var c = (char || '').toLowerCase();
    var round  = /[ou]/.test(c);
    var wide   = /[ae]/.test(c);
    var narrow = /[i]/.test(c);
    var open   = /[aeiouy]/.test(c);

    var w = round ? 14 : wide ? 26 : narrow ? 18 : 16;
    var h = round ? 12 : open ? 10 : 7;

    m.classList.add('talking');
    m.style.width = w + 'px';
    m.style.height = h + 'px';

    clearTimeout(mouthPulseTimer);
    mouthPulseTimer = setTimeout(function () {
      if (synth && synth.speaking) {
        m.style.width = '16px';
        m.style.height = '6px';
        m.classList.remove('talking');
      } else {
        m.classList.remove('talking');
        m.style.width = '';
        m.style.height = '';
      }
    }, 140);
  }

  function setListeningState(on) {
    var wrapper = document.getElementById('robotWrapper');
    var mic     = document.getElementById('nexusMic');
    var chatMic = document.getElementById('nexusChatVoice');
    if (wrapper) wrapper.classList.toggle('listening', on);
    if (mic)     mic.classList.toggle('listening', on);
    if (chatMic) chatMic.classList.toggle('listening', on);
  }

  function resetRobotState() {
    setMouthTalking(false);
    setListeningState(false);
    setStatus('SYSTEM READY');
    isListening = false;
  }

  /* ══════════════════════════════════════════════════════════
     SUGGESTION CHIPS
  ══════════════════════════════════════════════════════════ */
  var SUGGESTIONS = [
    'Open properties page',
    'Show experiences',
    'What services do you offer?',
    'Tell me about Luxe Estate',
    'What are rental prices in Dubai?'
  ];

  var SITE_PAGES = [
    { id: 'home', title: 'Home', url: '/', aliases: ['home', 'homepage', 'main', 'landing'], summary: 'The home page introduces Luxe Estate with 2,400+ verified estates in 48 countries, 99% client satisfaction, and 24/7 concierge access.', core: true },
    { id: 'properties', title: 'Properties', url: '/properties', aliases: ['properties', 'property', 'listings', 'estates', 'villas', 'penthouses', 'chalets', 'islands', 'mansions'], summary: 'Browse and filter 2,400+ verified estates by location, type, bedrooms, and nightly price.', core: true },
    { id: 'services', title: 'Services', url: '/services', aliases: ['services', 'service', 'white glove', 'white-glove'], summary: 'Explore white-glove services including property management, investment advisory, and interior curation, plus concierge, aviation, yacht, legal, and art services.', core: true },
    { id: 'experiences', title: 'Experiences', url: '/experiences', aliases: ['experiences', 'experience', 'activities', 'adventures'], summary: 'Curated experiences like helicopter tours, private chefs, superyacht charters, spa retreats, wine tastings, and wilderness expeditions.', core: true },
    { id: 'investment', title: 'Investment', url: '/investment', aliases: ['investment', 'investing', 'advisory', 'advisor', 'roi', 'capital'], summary: 'Investment advisory with $12B+ transactions, 8.4% average annual yield, and 2025 top markets insights.', core: true },
    { id: 'concierge', title: 'Concierge', url: '/concierge', aliases: ['concierge', 'personal concierge', 'requests'], summary: '24/7 personal concierge with sub-2 minute response times and a global team of specialists.', core: true },
    { id: 'journal', title: 'Journal', url: '/journal', aliases: ['journal', 'articles', 'blog', 'editorial'], summary: 'Editorial features on design, lifestyle, architecture, investment, travel, and wellness.', core: true },
    { id: 'about', title: 'About', url: '/about', aliases: ['about', 'our story', 'company'], summary: 'Founded in 2007 by Elias Vance, Luxe Estate is built on precision, discretion, and curated excellence.', core: true },
    { id: 'contact', title: 'Contact', url: '/contact', aliases: ['contact', 'contact us', 'reach us', 'get in touch'], summary: 'Direct lines, email, WhatsApp, and global offices for private consultations.', core: true },
    { id: 'gallery', title: 'Gallery', url: '/gallery', aliases: ['gallery', 'photos', 'image gallery'], summary: 'An interactive image gallery with search, likes, and a lightbox viewer.', core: false },
    { id: 'premium', title: 'Premium Hybrid Portfolio', url: '/premium-hybrid', aliases: ['premium hybrid', 'hybrid portfolio', 'premium portfolio'], summary: 'A cinematic portfolio demo with filters, gallery, and immersive visuals.', core: false },
    { id: 'robot', title: 'Robot Demo', url: '/robo', aliases: ['robot', 'ai robot', 'robot demo', 'nexus robot'], summary: 'A 4K AI robot demo with voice and expression effects.', core: false }
  ];

  var SITE_CONTACT = {
    phone: '+1 (800) 123-4567',
    whatsapp: '+1 (555) 123-4567',
    email: 'concierge@luxeestate.com',
    hq: 'One Lux Tower, 15th Floor, Via Condotti, Rome, Italy 00187'
  };

  var SITE_COPY = {
    overview: 'Luxe Estate is a luxury real estate platform and concierge featuring 2,400+ verified estates in 48 countries with 24/7 access and 99% client satisfaction. You can explore properties, services, experiences, investment advisory, the journal, and contact details from the main navigation. I can open any page for you if you want.',
    contact: 'You can reach us at ' + SITE_CONTACT.email + ' or ' + SITE_CONTACT.phone + ', with WhatsApp at ' + SITE_CONTACT.whatsapp + '. Global HQ: ' + SITE_CONTACT.hq + '. Want me to open Contact?',
    properties: 'The Properties page lets you search 2,400+ verified estates by location, type, bedrooms, and price. Signature listings include The Glass Edge (Amalfi), Nocturne Estate (Joshua Tree), Shadow Palm Mansion (Bali), The Obsidian Penthouse (Manhattan), Ironwood Chalet (Zermatt), and Isla Umbra (Bahamas). Want me to open Properties?',
    services: 'White-glove services span property management, investment advisory, and interior curation, plus concierge, private aviation, superyacht charter, legal and tax advisory, and art management. Want me to open Services?',
    experiences: 'Curated experiences include private helicopter tours (from $1,200), private chef (from $500), superyacht charter (from $4,500/day), spa and wellness retreats (from $800), fine wine tastings, and wilderness expeditions. Want me to open Experiences?',
    investment: 'Investment advisory has facilitated $12B+ in transactions with an 8.4% average annual yield. Top markets featured include Dubai, Algarve, Verbier, Amalfi Coast, Mykonos, Manhattan, Bahamas, and Bali. Want me to open Investment?',
    concierge: 'Personal concierge is available 24/7 with sub-2 minute response times, 120 specialists, and 12 languages. Requests cover aviation, dining, yacht charters, private events, shopping, wellness, and security. Want me to open Concierge?',
    about: 'Founded in 2007 by Elias Vance, Luxe Estate focuses on precision, discretion, and curated excellence across 48 countries. The About page covers our story, values, and leadership team.',
    journal: 'The Journal features design, lifestyle, architecture, investment, travel, and wellness pieces, with a featured article titled "The Rise of Invisible Architecture". Want me to open the Journal?',
    gallery: 'The Gallery is an interactive image gallery with search, likes, dark mode, and a lightbox viewer. Want me to open Gallery?',
    premium: 'Premium Hybrid Portfolio is a standalone cinematic portfolio demo with a custom cursor, video hero, filters, and a lightbox gallery. Want me to open it?',
    robot: 'Robot Demo showcases the 4K AI robot with voice and expression effects. Want me to open it?',
    help: 'I can answer real estate questions worldwide, explain Luxe Estate pages and services, and open any page for you. Try "Open properties", "Show experiences", or "Contact concierge".'
  };

  function normalizeText(raw) {
    return (raw || '').toLowerCase().replace(/[^a-z0-9+ ]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function containsWord(text, word) {
    if (!text || !word) return false;
    return new RegExp('\\b' + escapeRegex(word) + '\\b').test(text);
  }

  function containsTerm(text, term) {
    if (!text || !term) return false;
    if (term.indexOf(' ') !== -1) return (' ' + text + ' ').indexOf(' ' + term + ' ') !== -1;
    return containsWord(text, term);
  }

  function hasAny(text, terms) {
    return terms.some(function (term) { return containsTerm(text, term); });
  }

  function isSiteContext(text) {
    return hasAny(text, ['luxe', 'luxe estate', 'this site', 'this website', 'your website', 'your company', 'your site']);
  }

  function isOfferQuery(text) {
    return hasAny(text, ['what do you offer', 'do you offer', 'offer', 'available']);
  }

  function wantsOpen(text) {
    return /\b(open|go to|goto|visit|show|take me to|navigate to|bring me to|switch to|load)\b/.test(text);
  }

  function wantsNewTab(text) {
    return /\b(new tab|new window|another tab|open in new tab)\b/.test(text);
  }

  function findPageInText(text) {
    if (!text) return null;
    for (var i = 0; i < SITE_PAGES.length; i++) {
      var page = SITE_PAGES[i];
      for (var j = 0; j < page.aliases.length; j++) {
        if (containsTerm(text, page.aliases[j])) return page;
      }
    }
    return null;
  }

  function isDirectPageQuery(text, page) {
    if (!text || !page) return false;
    if (text.length > 40) return false;
    for (var i = 0; i < page.aliases.length; i++) {
      var a = page.aliases[i];
      if (text === a || text === a + ' page' || text === 'the ' + a || text === 'the ' + a + ' page') return true;
    }
    return false;
  }

  function isCurrentPageQuery(text) {
    return /\b(where am i|current page|what page is this|what page am i on|which page am i on)\b/.test(text);
  }

  function getCurrentPageInfo() {
    var path = (window.location.pathname || '/').replace(/\/$/, '') || '/';
    var page = SITE_PAGES.find(function (p) { return p.url === path; });
    if (page) return page;
    return { title: document.title || 'this page', url: path || '' };
  }

  function getPagesText() {
    var core = SITE_PAGES.filter(function (p) { return p.core; }).map(function (p) { return p.title; }).join(', ');
    var extra = SITE_PAGES.filter(function (p) { return !p.core; }).map(function (p) { return p.title; }).join(', ');
    if (extra) return 'Main pages: ' + core + '. Extras: ' + extra + '.';
    return 'Pages: ' + core + '.';
  }

  function isSamePage(page) {
    if (!page || !page.url) return false;
    var curPath = (window.location.pathname || '/').replace(/\/$/, '') || '/';
    var pagePath = page.url.replace(/\/$/, '') || '/';
    return curPath === pagePath;
  }

  function openPage(page, newTab) {
    if (!page || !page.url) return;
    if (newTab) { window.open(page.url, '_blank'); return; }
    window.location.href = page.url;
  }

  function isHelpQuery(text) {
    return hasAny(text, ['help', 'what can you do', 'how can you help', 'what do you do', 'capabilities']);
  }

  function isSiteOverviewQuery(text) {
    return hasAny(text, ['luxe estate', 'this site', 'this website', 'your website']) &&
           hasAny(text, ['about', 'what is', 'tell me about', 'overview', 'info']);
  }

  function isSiteMapQuery(text) {
    return hasAny(text, ['pages', 'page list', 'site map', 'sitemap', 'sections', 'navigation', 'nav']);
  }

  function isContactQuery(text) {
    return hasAny(text, ['contact', 'phone', 'email', 'whatsapp', 'call', 'reach', 'address', 'office', 'headquarters', 'hq']);
  }

  function isPropertiesQuery(text) {
    if (hasAny(text, ['properties page', 'property page', 'listings page', 'estates page'])) return true;
    if (hasAny(text, ['our properties', 'our estates', 'your properties', 'luxe properties', 'luxe estate properties', 'site properties'])) return true;
    return isSiteContext(text) && hasAny(text, ['properties', 'property', 'listings', 'estates']);
  }

  function isServicesQuery(text) {
    if (hasAny(text, ['services page', 'service page'])) return true;
    if (hasAny(text, ['our services', 'your services'])) return true;
    return (isSiteContext(text) || isOfferQuery(text)) && hasAny(text, ['services', 'service', 'white glove', 'white-glove']);
  }

  function isExperiencesQuery(text) {
    if (hasAny(text, ['experiences page', 'experience page'])) return true;
    if (hasAny(text, ['our experiences', 'your experiences'])) return true;
    return (isSiteContext(text) || isOfferQuery(text)) && hasAny(text, ['experiences', 'experience', 'activities', 'adventures']);
  }

  function isInvestmentQuery(text) {
    if (hasAny(text, ['investment page', 'investment advisory', 'advisor page'])) return true;
    return isSiteContext(text) && hasAny(text, ['investment', 'investing', 'advisory', 'advisor', 'roi', 'yield', 'capital']);
  }

  function isConciergeQuery(text) {
    if (hasAny(text, ['concierge page', 'concierge services'])) return true;
    if (hasAny(text, ['our concierge', 'your concierge'])) return true;
    return (isSiteContext(text) || isOfferQuery(text)) && hasAny(text, ['concierge', 'request']);
  }

  function isAboutQuery(text) {
    if (hasAny(text, ['about page', 'company page'])) return true;
    return (isSiteContext(text) || hasAny(text, ['about'])) && hasAny(text, ['about', 'company', 'story', 'values', 'founder']);
  }

  function isJournalQuery(text) {
    if (hasAny(text, ['journal page', 'articles page'])) return true;
    return (isSiteContext(text) || isOfferQuery(text)) && hasAny(text, ['journal', 'articles', 'blog', 'editorial']);
  }

  function isGalleryQuery(text) {
    return hasAny(text, ['gallery', 'image gallery', 'photo gallery']);
  }

  function isPremiumQuery(text) {
    return hasAny(text, ['premium hybrid', 'hybrid portfolio', 'premium portfolio']);
  }

  function isRobotQuery(text) {
    return hasAny(text, ['robot', 'ai robot', 'robot demo', 'nexus robot']);
  }

  function isPageInfoQuery(text) {
    return hasAny(text, ['tell me about', 'info about', 'information about', 'what is on', 'what is in']);
  }

  function handleLocalIntent(raw) {
    var t = normalizeText(raw);
    if (!t) return null;

    var page = findPageInText(t);
    var openRequested = wantsOpen(t) || isDirectPageQuery(t, page);

    if (page && openRequested) {
      if (isSamePage(page)) {
        return { reply: 'You are already on the ' + page.title + ' page. Want a quick overview?' };
      }
      return {
        reply: 'Opening the ' + page.title + ' page now.',
        action: function () { setTimeout(function () { openPage(page, wantsNewTab(t)); }, 500); }
      };
    }

    if (isCurrentPageQuery(t)) {
      var cur = getCurrentPageInfo();
      return { reply: 'You are on the ' + cur.title + ' page. Want a summary or another section opened?' };
    }

    if (isHelpQuery(t)) return { reply: SITE_COPY.help };
    if (isSiteOverviewQuery(t)) return { reply: SITE_COPY.overview };
    if (isSiteMapQuery(t)) return { reply: getPagesText() };
    if (isContactQuery(t)) return { reply: SITE_COPY.contact };
    if (isPropertiesQuery(t)) return { reply: SITE_COPY.properties };
    if (isServicesQuery(t)) return { reply: SITE_COPY.services };
    if (isExperiencesQuery(t)) return { reply: SITE_COPY.experiences };
    if (isInvestmentQuery(t)) return { reply: SITE_COPY.investment };
    if (isConciergeQuery(t)) return { reply: SITE_COPY.concierge };
    if (isAboutQuery(t)) return { reply: SITE_COPY.about };
    if (isJournalQuery(t)) return { reply: SITE_COPY.journal };
    if (isGalleryQuery(t)) return { reply: SITE_COPY.gallery };
    if (isPremiumQuery(t)) return { reply: SITE_COPY.premium };
    if (isRobotQuery(t)) return { reply: SITE_COPY.robot };

    if (page && isPageInfoQuery(t)) {
      return { reply: page.summary + ' If you want, say "open ' + page.title + '".' };
    }

    return null;
  }

  function showSuggestions() {
    var el = document.getElementById('nexusSuggestions');
    if (!el) return;
    el.innerHTML = SUGGESTIONS.map(function (s) {
      return '<button class="ai-chat-chip" data-q="' + s.replace(/'/g, '&#39;') + '">' + s + '</button>';
    }).join('');
    el.querySelectorAll('.ai-chat-chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        el.innerHTML = '';
        sendMessageText(btn.getAttribute('data-q'));
      });
    });
  }

  /* ══════════════════════════════════════════════════════════
     MESSAGES UI
  ══════════════════════════════════════════════════════════ */
  function addMessage(role, text) {
    var msgs = document.getElementById('nexusChatMessages');
    if (!msgs) return;

    var wrap   = document.createElement('div');
    wrap.className = 'ai-chat-msg ' + role;

    var avatar = document.createElement('div');
    avatar.className = 'ai-chat-msg-avatar';
    avatar.textContent = role === 'nexus' ? 'N' : 'U';

    var bubble = document.createElement('div');
    bubble.className = 'ai-chat-bubble';
    bubble.innerHTML = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    if (role === 'nexus') {
      wrap.appendChild(avatar);
      wrap.appendChild(bubble);
    } else {
      wrap.appendChild(bubble);
      wrap.appendChild(avatar);
    }

    msgs.appendChild(wrap);
    msgs.scrollTop = msgs.scrollHeight;
    if (isChatOpen) positionChatPanel();
  }

  function showTyping(show) {
    var el = document.getElementById('nexusTyping');
    if (el) el.classList.toggle('show', show);
  }

  function pushHistory(role, text) {
    chatHistory.push({ role: role, parts: [{ text: text }] });
    if (chatHistory.length > 30) chatHistory = chatHistory.slice(-30);
  }

  /* ══════════════════════════════════════════════════════════
     SEND MESSAGE
  ══════════════════════════════════════════════════════════ */
  function sendMessage() {
    var inp = document.getElementById('nexusChatInput');
    if (!inp) return;
    var text = inp.value.trim();
    if (!text) return;
    inp.value = '';
    sendMessageText(text);
  }

  function sendMessageText(text) {
    if (!text || !text.trim()) return;
    var sugg = document.getElementById('nexusSuggestions');
    if (sugg) sugg.innerHTML = '';

    addMessage('user', text);
    pushHistory('user', text);

    var local = handleLocalIntent(text);
    if (local && local.reply) {
      showTyping(true);
      setStatus('PROCESSING...', 'rgba(201,169,110,0.8)');
      setMouthTalking(false);
      cancelSpeech();
      setTimeout(function () {
        showTyping(false);
        addMessage('nexus', local.reply);
        pushHistory('model', local.reply);
        setStatus('NEXUS IS SPEAKING...', 'rgba(255,255,255,0.8)');
        speakBack(local.reply);
        if (typeof local.action === 'function') local.action();
      }, 350);
      return;
    }

    showTyping(true);
    setStatus('PROCESSING...', 'rgba(201,169,110,0.8)');
    setMouthTalking(false);
    cancelSpeech();

    getAIResponse(text).then(function (reply) {
      showTyping(false);
      addMessage('nexus', reply);
      pushHistory('model', reply);

      setStatus('NEXUS IS SPEAKING...', 'rgba(255,255,255,0.8)');
      speakBack(reply);
    }).catch(function () {
      showTyping(false);
      var err = 'I apologise — connection issue. Please try again or contact concierge@luxeestate.com or call +1 (800) 123-4567.';
      addMessage('nexus', err);
      setStatus('SYSTEM READY');
    });
  }

  /* ══════════════════════════════════════════════════════════
     AI ENGINE — Gemini + Built-in fallback
  ══════════════════════════════════════════════════════════ */
  async function getAIResponse(text) {
    if (GEMINI_API_KEY && GEMINI_API_KEY.length > 10 && GEMINI_API_KEY !== 'PASTE_YOUR_KEY_HERE') {
      try {
        var reply = await callGemini(text);
        if (reply && reply.trim().length > 10) return reply;
      } catch (e) {
        console.warn('[Nexus] Gemini unavailable:', e.message);
      }
    }
    return builtInHousingAI(text);
  }

  async function callGemini(userText) {
    var ctrl  = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 22000);
    try {
      var res = await fetch(GEMINI_URL + '?key=' + GEMINI_API_KEY, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: AI_SYSTEM_PROMPT }] },
          contents: chatHistory.slice(-14).concat([{ role: 'user', parts: [{ text: userText }] }]),
          generationConfig: { temperature: 0.7, maxOutputTokens: 400 }
        }),
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if (!res.ok) { var e = await res.json().catch(function(){return{};}); throw new Error((e.error && e.error.message) || 'HTTP ' + res.status); }
      var d     = await res.json();
      var parts = (d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts) || [];
      var t     = parts.map(function (p) { return p.text || ''; }).join('').trim();
      if (!t || t.length < 8) throw new Error('empty response');
      return t;
    } finally {
      clearTimeout(timer);
    }
  }

  /* ══════════════════════════════════════════════════════════
     BUILT-IN HOUSING INTELLIGENCE
     Covers: 30+ countries, all property types, all topics
  ══════════════════════════════════════════════════════════ */
  function builtInHousingAI(raw) {
    var t   = (raw || '').toLowerCase().trim();
    var has = function () { return [].slice.call(arguments).some(function (w) { return t.indexOf(w) !== -1; }); };

    // Greetings
    if (/^(hi+|hello+|hey+|howdy|good\s*(morning|afternoon|evening|night)|hiya|yo+|sup+|greetings|salam|namaste|bonjour|hola|ciao)\b/.test(t))
      return "Hello! I'm Nexus, your AI housing and real estate expert. I can answer any question about renting, buying, pricing, tenant rights, neighborhoods, or property investment — anywhere in the world. What would you like to know?";

    // Complaints / frustration
    if (/\b(fool|stupid|dumb|idiot|useless|rubbish|trash|terrible|worst|hate|awful|not working|not smart|fake ai|bad answer|wrong answer|you suck|shut up|pathetic)\b/.test(t))
      return "Fair point — I want to do better for you! Try asking me something specific like 'What is the average rent in Dubai?' or 'What are tenant rights in the UK?' or 'How do I get a mortgage in the USA?' — I'll give you expert, detailed answers.";

    // Testing
    if (/^(test|testing|check|are you (there|working|alive)|can you hear me|is (this|it) working|ping)\??$/.test(t))
      return "Yes, I'm here and fully operational! I'm Nexus — your AI housing and real estate expert. Ask me anything about renting, buying, property prices, tenant rights, or real estate markets in any country.";

    // Who are you / capabilities
    if (has('what can you do', 'who are you', 'what are you', 'your capabilities', 'how can you help'))
      return "I'm Nexus, your AI real estate and housing expert for Luxe Estate. I can answer housing questions worldwide, explain our site pages and services, and open any page you want. Try asking about properties, services, experiences, investment, or say 'open contact'.";

    // Site overview and navigation
    if (has('luxe estate', 'this website', 'this site', 'your website') && has('about', 'what is', 'tell me about', 'overview', 'info'))
      return SITE_COPY.overview;

    if (has('page', 'pages', 'site map', 'sitemap', 'sections', 'navigation'))
      return getPagesText();

    if (has('contact', 'phone', 'email', 'whatsapp', 'call', 'address', 'office', 'headquarters', 'hq'))
      return SITE_COPY.contact;

    if (has('services', 'service') && (has('luxe', 'estate', 'site', 'website', 'offer') || has('what do you offer')))
      return SITE_COPY.services;

    if (has('experiences', 'experience') && (has('luxe', 'estate', 'site', 'website', 'offer') || has('what do you offer')))
      return SITE_COPY.experiences;

    if (has('investment', 'advisory') && has('luxe', 'estate', 'site', 'website'))
      return SITE_COPY.investment;

    if (has('concierge') && (has('luxe', 'estate', 'site', 'website', 'offer') || has('what do you offer')))
      return SITE_COPY.concierge;

    if (has('about') && has('luxe', 'estate'))
      return SITE_COPY.about;

    if (has('journal', 'articles', 'blog') && (has('luxe', 'estate', 'site', 'website') || has('what do you offer')))
      return SITE_COPY.journal;

    // Our specific properties
    if (/glass edge|amalfi coast.*villa/.test(t)) return "The Glass Edge on the Amalfi Coast is a 5-bed, 6-bath villa at $4,500/night — infinity pool, private chef, helipad, and wine cellar, suspended over the Tyrrhenian Sea. Contact concierge@luxeestate.com to check availability.";
    if (/nocturne|joshua tree/.test(t))           return "Nocturne Estate in Joshua Tree is a minimalist 4-bed estate at $3,200/night with a stargazing deck, heated pool, and fire pit set against the desert sky. Reserve via concierge@luxeestate.com.";
    if (/shadow palm|bali.*mansion/.test(t))       return "Shadow Palm Mansion in Bali is a 6-bed jungle estate at $2,800/night with a private beach, jungle spa, and yoga pavilion. Book via concierge@luxeestate.com.";
    if (/obsidian|manhattan.*pent/.test(t))        return "The Obsidian Penthouse is 80 floors above Manhattan at $5,500/night — 3 beds, rooftop pool, private elevator, and wine vault wrapped in dark glass. Contact concierge@luxeestate.com.";
    if (/ironwood|zermatt|switzerland.*chalet/.test(t)) return "Ironwood Chalet in Zermatt is a ski-in/ski-out 7-bed mountain retreat at $6,000/night with indoor pool, sauna, and Matterhorn views. Book at concierge@luxeestate.com.";
    if (/isla umbra|bahamas.*island|private island/.test(t)) return "Isla Umbra is a complete private island in the Exumas — 10 beds, 12 baths, yacht dock, full staff — at $15,000/night. Our most exclusive listing. Enquire at concierge@luxeestate.com.";
    if (has('your properties','all properties','list properties','show properties','our estates') && has('propert','estate','villa','island'))
      return "Our 6 extraordinary properties:\n\n**The Glass Edge** – Amalfi Coast, $4,500/nt\n**Nocturne Estate** – Joshua Tree, $3,200/nt\n**Shadow Palm Mansion** – Bali, $2,800/nt\n**The Obsidian Penthouse** – Manhattan, $5,500/nt\n**Ironwood Chalet** – Zermatt, $6,000/nt\n**Isla Umbra** – Bahamas, $15,000/nt\n\nContact concierge@luxeestate.com for availability.";

    // Booking
    if (has('book','reserv','availab','enquir','check in','check out'))
      return "To book or check availability for any of our properties, contact our 24/7 concierge team at concierge@luxeestate.com or call +1 (800) 123-4567. We respond within 2 hours.";

    // Location-specific intelligence
    var LOC_DATA = [
      [/dubai|uae\b|emirates|abu dhabi/, 'Dubai / UAE', 'AED 55–90k/year', 'AED 90–160k/year', 'Zero income tax, RERA-governed. All tenancies must be Ejari-registered. 90-day notice required for rent increases.'],
      [/london|uk\b|england|britain/,    'London', '£1,800–£3,000/mo', '£2,800–£5,500/mo', 'Deposits must be in government scheme within 30 days. 2-month Section 21 notice. 2024 Renters Rights Bill abolishes no-fault evictions.'],
      [/new york|nyc|manhattan|brooklyn/, 'New York City', '$3,200–$5,500/mo', '$5,000–$8,500/mo', 'One of the world\'s tightest markets. Rent-stabilized units have strict increase limits. Strongest US tenant protections.'],
      [/paris|france\b/,                 'Paris', '€1,400–€2,600/mo', '€2,200–€4,200/mo', 'Rent control (encadrement des loyers) applies in central arrondissements. Evictions virtually impossible in winter months.'],
      [/berlin|germany|munich|hamburg/,  'Germany', '€1,000–€2,000/mo', '€1,600–€3,400/mo', 'Europe\'s strongest tenant protections. Mietpreisbremse rent brake caps increases. Deposits capped at 3 months cold rent.'],
      [/sydney|melbourne|australia/,     'Australia', 'AUD 2,000–3,800/mo', 'AUD 3,200–5,500/mo', 'Bonds capped at 4 weeks, held by state authority. 24–48 hours notice for inspections. Severe national housing shortage.'],
      [/toronto|vancouver|canada/,       'Canada', 'CAD 2,000–3,600/mo', 'CAD 3,200–5,500/mo', 'Among North America\'s least affordable markets. Low vacancy rates. Government rent control applies in some provinces.'],
      [/singapore/,                      'Singapore', 'SGD 2,800–5,000/mo', 'SGD 4,500–8,500/mo', 'Asia\'s priciest market. 60% ABSD for foreign property buyers. Expats usually negotiate housing allowances with employers.'],
      [/tokyo|japan\b|osaka/,            'Japan', '¥100–220k/month', '¥160–380k/month', 'Requires key money (reikin) and guarantor. 2-year renewable contracts. Foreigner-friendly process with agent support.'],
      [/mumbai|delhi|bangalore|india\b/, 'India', '₹20–80k/month', '₹35–150k/month', 'Enormous city variation. Mumbai and Bangalore lead metro markets. 11-month rental agreements standard to avoid registration costs.'],
      [/bangkok|thailand|bali|indonesia|southeast asia/, 'Southeast Asia', '$500–$1,800/mo', '$900–$3,200/mo', 'Highly affordable for expats. Bali and Bangkok are STR-friendly. Foreigners cannot own land freehold in Indonesia or Thailand.'],
      [/lisbon|portugal\b/,              'Lisbon', '€1,100–€2,200/mo', '€1,700–€3,500/mo', 'Prices surged due to Golden Visa and digital nomad demand. NHR tax regime popular for expats. Supply very constrained.'],
      [/madrid|spain|barcelona/,         'Spain', '€900–€1,800/mo', '€1,400–€2,900/mo', '2023 Housing Law caps rent hikes in stressed areas. Large landlords face stricter affordability rules.'],
      [/riyadh|saudi|ksa\b/,             'Saudi Arabia', 'SAR 25–55k/year', 'SAR 45–100k/year', 'RERA governs residential rental contracts. Ownership zones opened for expats in designated areas.'],
      [/cape town|johannesburg|south africa/, 'South Africa', 'R 8–18k/month', 'R 14–30k/month', 'Cape Town leads premium market. Consumer Protection Act governs deposits. Security estates command top rates.'],
    ];

    var loc = null;
    for (var i = 0; i < LOC_DATA.length; i++) {
      if (LOC_DATA[i][0].test(t)) { loc = LOC_DATA[i]; break; }
    }

    // Rental prices
    if (has('how much','average rent','cost to rent','rental price','per month','monthly rent','afford')) {
      if (loc) return 'Rental prices in ' + loc[1] + ' typically run ' + loc[2] + '/mo for a 1-bed and ' + loc[3] + '/mo for a 2-bed. ' + loc[4] + ' Prices also vary by neighborhood, floor level, furnishing, and proximity to transport.';
      return "Rental costs vary enormously worldwide. Studios/1-beds: $400–800/mo (SE Asia, Eastern Europe) up to $3,500–6,000+/mo in NYC, London, Singapore, Hong Kong. Key factors: location, size, furnishing, utilities included. Which city are you looking at? I'll give you specific pricing.";
    }

    // Tenant rights
    if (has('tenant right','landlord','eviction','deposit return','notice','rental law','repair','habitab','rent control')) {
      if (loc) return 'In ' + loc[1] + ': ' + loc[4] + ' For specific advice, consulting a local tenant rights organization is recommended.';
      return "Tenant rights vary by country. Universal: landlords must maintain habitable conditions, handle deposits properly, and provide notice before entry. Key resources: Shelter (UK), HUD.gov (USA), RERA (Dubai), Tenants Union (Australia). Which country are you asking about?";
    }

    // Investing / yields
    if (has('invest','yield','buy to let','return','cap rate','cash flow','roi','rental income','off market')) {
      if (loc) return loc[1] + ' typically delivers gross rental yields of 4–8% for long-term lets, and 8–15%+ on short-term rentals in high-demand areas. Net yield: subtract management fees (8–12%), maintenance (1%), and vacancy (5–10%). Our Investment Advisory team can provide off-market analysis — contact concierge@luxeestate.com.';
      return "Top luxury rental yield markets 2025: Dubai 8–12%, Bahamas 12.4%, Bali 9–15% (STR), Mykonos 9.8%, Algarve 9.1%, Germany 5–7%, Manhattan 5.2%. Net yield is always lower than gross — subtract management, maintenance, and vacancy. Our advisory team has off-market access across all these markets.";
    }

    // Buying / mortgage
    if (has('buy','purchas','mortgage','home loan','down payment','first time buyer','stamp duty','closing cost')) {
      if (loc) return 'To buy in ' + loc[1] + ': ' + loc[4] + ' Our advisors can connect you with local specialists for legal and mortgage guidance — contact concierge@luxeestate.com.';
      return "Key buying costs: deposit (5–25% depending on country/loan), transfer/stamp duty (1–5%), legal fees, mortgage arrangement fees, survey. In UK: 5–20% deposit, stamp duty from £425k. In USA: 3–20% down, FHA 3.5% with 580+ credit. In Dubai: 20–25% down, 4% DLD transfer fee. Which country?";
    }

    // Airbnb / STR
    if (has('airbnb','short term','vacation rental','holiday let','str'))
      return "STR rules by city: NYC requires host presence (effectively banning whole-unit STR). London: 90 nights/year. Dubai: DTCM Holiday Home permit. Bali: STR-friendly but requires local company for foreigners. Paris: 120 nights/year cap. Always verify local licensing before investing in a short-term strategy.";

    // Relocation
    if (has('relocat','moving','expat','move abroad','golden visa'))
      return "For international relocation: (1) Research neighborhoods via Numbeo and local expat groups; (2) Budget first month + 1–3 months deposit + agency fee; (3) Check visa-linked housing rules — golden visa programs in UAE, Portugal, Greece, Malta may require property purchase; (4) Hire a bilingual agent for lease review. Our concierge team assists with full relocation — concierge@luxeestate.com.";

    // Thanks
    if (has('thank','thanks','great','helpful','appreciate') && raw.split(/\s+/).length < 8)
      return "Happy to help! I'm always here for any housing or property questions — whether it's finding the best rental markets, understanding lease agreements, or exploring our Luxe Estate properties. What else can I assist you with?";

    // Off-topic
    if (/\b(recipe|cook|football score|cricket|sports result|song lyrics|movie|weather today|bitcoin|stock price|medical advice|how to code|celebrity|election news)\b/.test(t) &&
        !/rent|hous|propert|real estate|villa|buy|invest|mortgage|tenant|landlord|luxe|concierge|services|experiences|journal|gallery|contact|about|investment/.test(t))
      return "I'm your dedicated housing and real estate specialist — that topic is outside my area! I'm best at property rentals, buying, tenant rights, real estate markets, and housing worldwide. What property or housing question can I help you with?";

    // Fallback
    return "I'd love to help! Could you give a bit more detail — are you looking to rent, buy, or invest? And which city or country? I have detailed knowledge of real estate markets, tenant rights, and property prices in every major city worldwide.";
  }

  /* ══════════════════════════════════════════════════════════
     SPEECH SYNTHESIS — Robot speaks responses aloud
  ══════════════════════════════════════════════════════════ */
  var synth = window.speechSynthesis;

  function speakBack(text) {
    if (!synth) return;
    cancelSpeech();

    // Truncate for speech (don't read markdown symbols or very long texts)
    var spokenText = text
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\n/g, '. ')
      .replace(/concierge@luxeestate\.com/gi, 'our email address')
      .replace(/\+1 \(800\) 123-4567/g, 'our phone number')
      .substring(0, 350);

    var utter = new SpeechSynthesisUtterance(spokenText);

    // Try to use a smooth English voice
    var voices = synth.getVoices();
    var preferred = voices.find(function (v) {
      return v.name.includes('Google UK English Male') ||
             v.name.includes('Samantha') ||
             v.name.includes('Daniel') ||
             v.lang === 'en-GB';
    }) || voices.find(function (v) { return v.lang.startsWith('en'); });
    if (preferred) utter.voice = preferred;

    utter.pitch = 1.05;
    utter.rate  = 0.98;

    var boundarySeen = false;
    var fallbackTimer = null;

    utter.onstart = function () {
      setStatus('NEXUS IS SPEAKING...', 'rgba(255,255,255,0.9)');
      fallbackTimer = setTimeout(function () {
        if (!boundarySeen) setMouthTalking(true);
      }, 220);
    };

    utter.onboundary = function (e) {
      if (!boundarySeen) {
        boundarySeen = true;
        clearTimeout(fallbackTimer);
        setMouthTalking(false);
      }
      var idx = typeof e.charIndex === 'number' ? e.charIndex : 0;
      pulseMouth(spokenText.charAt(idx));
    };

    var finishSpeech = function () {
      clearTimeout(fallbackTimer);
      setMouthTalking(false);
      resetRobotState();
    };
    utter.onend = finishSpeech;
    utter.onerror = finishSpeech;

    synth.speak(utter);

    // Initialize voices if not ready
    if (synth.onvoiceschanged !== undefined && voices.length === 0) {
      synth.onvoiceschanged = function () { synth.getVoices(); };
    }
  }

  function cancelSpeech() {
    if (synth && synth.speaking) synth.cancel();
    setMouthTalking(false);
  }

  /* ══════════════════════════════════════════════════════════
     SPEECH RECOGNITION — Voice input
  ══════════════════════════════════════════════════════════ */
  function initSpeechRecognition() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;

    recognition = new SR();
    recognition.continuous  = false;
    recognition.lang        = 'en-US';

    recognition.onstart = function () {
      isListening = true;
      setListeningState(true);
      setStatus('LISTENING...', '#ff4444');
      cancelSpeech();
    };

    recognition.onresult = function (e) {
      var text = e.results[0][0].transcript;
      setListeningState(false);
      isListening = false;
      setStatus('PROCESSING...', 'rgba(201,169,110,0.8)');
      if (!isChatOpen) openChat();
      // Short delay so chat opens before message appears
      setTimeout(function () { sendMessageText(text); }, 300);
    };

    recognition.onerror = function (e) {
      isListening = false;
      setListeningState(false);
      setStatus('ERROR: ' + ((e.error || 'try again').toUpperCase()));
      setTimeout(function () { setStatus('SYSTEM READY'); }, 2000);
    };

    recognition.onend = function () {
      if (isListening) {
        isListening = false;
        setListeningState(false);
        setStatus('SYSTEM READY');
      }
    };
  }

  function toggleVoice() {
    if (isListening) { stopVoice(); return; }
    startVoice();
  }

  function startVoice() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      if (window.showToast) showToast('Voice input is not supported in this browser.');
      return;
    }
    if (!recognition) initSpeechRecognition();
    if (synth && synth.speaking) synth.cancel();
    try {
      recognition.start();
    } catch (e) {
      // Already started — ignore
    }
  }

  function stopVoice() {
    isListening = false;
    setListeningState(false);
    if (recognition) {
      try { recognition.stop(); } catch (e) {}
    }
    setStatus('SYSTEM READY');
  }

  /* ══════════════════════════════════════════════════════════
     INIT
  ══════════════════════════════════════════════════════════ */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectRobot);
  } else {
    injectRobot();
  }

  /* Expose for external use */
  window.nexusOpen  = function () { if (!isChatOpen) openChat(); };
  window.nexusClose = closeChat;
  window.nexusSay   = function (text) { if (!isChatOpen) openChat(); sendMessageText(text); };

})();
