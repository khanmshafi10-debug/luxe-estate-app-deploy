'use client';

import { useState } from 'react';
import Link from 'next/link';
import SimpleNavbar from '../components/SimpleNavbar';
import SimpleFooter from '../components/SimpleFooter';
import BackToTop from '../components/BackToTop';
import PageScripts from '../components/PageScripts';
import { useAuth } from '../hooks/useAuth';
import AuthGuard from '../components/AuthGuard';

const SERVICES = [
  { icon: '✈️', name: 'Private Aviation',        desc: 'Jet charters, helipad bookings, airport transfers worldwide' },
  { icon: '🏛️', name: 'Restaurant & Event Access', desc: 'Impossible reservations, private dining rooms, exclusive events' },
  { icon: '⚓', name: 'Yacht & Boat Charters',    desc: 'Superyachts, sailing yachts, and private speedboats globally' },
  { icon: '🎪', name: 'Private Events',            desc: 'Weddings, milestone celebrations, corporate retreats, galas' },
  { icon: '🛍️', name: 'Personal Shopping',         desc: 'Bespoke luxury goods, art acquisition, rare collectibles' },
  { icon: '🧘', name: 'Wellness & Health',         desc: 'Private doctors, personal training, in-residence spa arrangements' },
  { icon: '🎓', name: 'Education & Childcare',     desc: 'School placements, tutors, nannies, family travel coordination' },
  { icon: '🔐', name: 'Security & Privacy',        desc: 'Executive protection, advance team, digital privacy management' },
];

const CATEGORIES = [
  { icon: '✈️', label: 'Aviation' },
  { icon: '🍽️', label: 'Dining' },
  { icon: '⚓', label: 'Yacht' },
  { icon: '🎉', label: 'Events' },
  { icon: '🛍️', label: 'Shopping' },
  { icon: '💬', label: 'Other' },
];

const URGENCIES = ['Within the hour', 'Today', 'This week', 'Planning ahead'];

const PROMISES = [
  { title: 'Response in Under 2 Minutes',     desc: 'Every request, every hour of the day. Our team is always on — no exceptions, no delays.' },
  { title: 'The Impossible is Our Speciality', desc: 'No request is declined without exhausting every possible avenue. We thrive on the extraordinary.' },
  { title: 'Your Dedicated Advisor',           desc: 'The same person — who knows your preferences, your family, your standards — every time you reach out.' },
  { title: 'Absolute Discretion',              desc: 'Every interaction, every request, every detail — handled with the same confidentiality as a private bank.' },
  { title: '12 Languages',                     desc: 'English, French, Arabic, Mandarin, Spanish, Russian, Italian, German, Japanese, Portuguese, Hindi, and Greek.' },
  { title: 'Global Network Access',            desc: "Relationships with the world's finest hotels, restaurants, airlines, and institutions — all at your disposal." },
];

const TEAM = [
  { img: '/pic/4.jpg', name: 'Elena Rostova',      role: 'Director of Concierge', langs: 'EN · FR · RU · ES' },
  { img: '/pic/2.jpg', name: 'Amara Chen',         role: 'Asia-Pacific Lead',     langs: 'EN · ZH · JA · KO' },
  { img: '/pic/1.jpg', name: 'Omar Khalid',        role: 'MENA Director',         langs: 'EN · AR · FR' },
  { img: '/pic/3.jpg', name: 'Guillaume Laurent',  role: 'European Lead',         langs: 'EN · FR · IT · DE' },
];

const TESTIMONIALS = [
  { text: "\"I needed a table at Noma in Copenhagen with 4 hours' notice. The concierge made it happen. I still don't know how.\"", initials: 'SK', name: 'Sebastian Koch', meta: 'Copenhagen · Last month' },
  { text: '"A private helicopter from Cannes to Monaco, with champagne and fresh flowers waiting in the aircraft. Arranged in under 20 minutes."', initials: 'NR', name: 'Natasha Roux', meta: "Côte d'Azur · 2 weeks ago" },
  { text: '"My team needed 14 bedrooms in Amalfi for a client event. Fully staffed, catered, filmed. Arranged in 72 hours. Extraordinary."', initials: 'AT', name: 'Alexander Turner', meta: 'Amalfi Coast · March 2025' },
];

function ConciergeContent() {
  const [cat, setCat] = useState('');
  const [urgency, setUrgency] = useState('Today');
  const { user, isLoggedIn, loading } = useAuth();

  async function submitRequest() {
    const toast = (s) => typeof window?.showToast === 'function' ? window.showToast(s) : alert(s);
    const name  = document.getElementById('req-name').value.trim();
    const phone = document.getElementById('req-phone').value.trim();
    const email = document.getElementById('req-email').value.trim();
    const msg   = document.getElementById('req-msg').value.trim();

    if (!name || (!phone && !email)) { toast('Please provide your name and a contact method.'); return; }
    if (!msg) { toast('Please describe your request.'); return; }

    try {
      const res = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, category: cat, urgency, message: msg }),
      });
      const data = await res.json();
      if (!res.ok) { toast(data.error || 'Failed to send. Please try again.'); return; }
      toast(`Request received — ${urgency === 'Within the hour' ? 'calling you within 5 minutes!' : 'responding within 2 minutes.'}`);
      document.getElementById('req-name').value = '';
      document.getElementById('req-phone').value = '';
      document.getElementById('req-email').value = '';
      document.getElementById('req-msg').value = '';
      setCat('');
    } catch {
      toast('Connection error. Please try again.');
    }
  }

  return (
    <>
      <SimpleNavbar />

      <div className="page-hero" style={{ minHeight: '85vh' }}>
        <div className="page-hero-bg parallax-bg" style={{ background: "url('/pic/5.jpg') center/cover" }}></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <div className="container">
            <div className="section-eyebrow" data-reveal="fade">Available 24/7 · 365 Days a Year</div>
            <h1
              style={{ fontSize: 'clamp(3rem,8vw,7.5rem)', fontFamily: 'var(--font-display)', fontWeight: 300, lineHeight: '.95', marginBottom: '1.5rem', maxWidth: '900px' }}
              data-typewrite
            >
              Your Personal<br /><em>Concierge</em>
            </h1>
            <p className="section-lead" data-reveal="up" data-delay="1">
              One dedicated advisor. An entire team behind them. From the impossible to the merely extraordinary — we make it happen.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }} data-reveal="up" data-delay="2">
              <a href="tel:+18001234567" className="btn-gold">Call +1 (800) 123-4567 &#8594;</a>
              <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" className="btn-outline">WhatsApp</a>
            </div>
            <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem', flexWrap: 'wrap' }} data-reveal="up" data-delay="3">
              <div><div style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--gold)' }}>&lt;2<sup style={{ fontSize: '1rem' }}>min</sup></div><div style={{ fontSize: '.65rem', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Average Response</div></div>
              <div><div style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--gold)' }}>120</div><div style={{ fontSize: '.65rem', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Concierge Specialists</div></div>
              <div><div style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--gold)' }}>12</div><div style={{ fontSize: '.65rem', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Languages</div></div>
            </div>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '5rem', alignItems: 'start' }}>
            <div data-reveal="left">
              <div className="section-eyebrow">What We Handle</div>
              <h2 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '2.5rem' }}>Every <em>Request</em> Imaginable</h2>
              <div className="service-menu">
                {SERVICES.map((s, i) => (
                  <div key={i} className="service-menu-item">
                    <div className="smi-icon">{s.icon}</div>
                    <div>
                      <div className="smi-name">{s.name}</div>
                      <div className="smi-desc">{s.desc}</div>
                    </div>
                    <div className="smi-arrow">&#8594;</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="request-form auth-gate" data-reveal="right">
              {/* ── Auth gate overlay for guests ── */}
              {!loading && !isLoggedIn && (
                <div className="auth-gate-overlay">
                  <div className="auth-gate-icon">🎩</div>
                  <h3 className="auth-gate-title">Members Only</h3>
                  <p className="auth-gate-sub">
                    Our 24/7 concierge service is exclusively available to Luxe Estate members.
                    Sign in or create a free account to submit a request.
                  </p>
                  <div className="auth-gate-actions">
                    <Link href="/login" className="btn-gold">Sign In</Link>
                    <Link href="/signup" className="btn-outline">Create Account</Link>
                  </div>
                </div>
              )}

              <div className={!loading && !isLoggedIn ? 'auth-gate-blur' : ''}>
                <div className="section-eyebrow" style={{ marginBottom: '1.5rem' }}>Instant Request</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '.75rem' }}>
                  Make a <em>Request</em>
                </h3>
                {isLoggedIn && (
                  <p style={{ fontSize: '.85rem', color: 'var(--gold)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '.5rem' }}>
                    <span>✓</span> Logged in as <strong>{user?.firstName} {user?.lastName}</strong>
                  </p>
                )}
                <p style={{ fontSize: '.85rem', color: 'var(--text-dim)', marginBottom: '2.5rem' }}>
                  Whatever you need — send it here. Our team responds within 2 minutes.
                </p>

                <div className="lux-form-group">
                  <label className="lux-label">Request Category</label>
                  <div className="req-grid">
                    {CATEGORIES.map((c) => (
                      <div key={c.label} className={`req-chip${cat === c.label ? ' sel' : ''}`} onClick={() => setCat(c.label)}>
                        <div className="req-chip-icon">{c.icon}</div>
                        <span>{c.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lux-form-group">
                  <label className="lux-label">Urgency</label>
                  <div className="urgency-btns">
                    {URGENCIES.map((u) => (
                      <button key={u} className={`urgency-btn${urgency === u ? ' active' : ''}`} onClick={() => setUrgency(u)}>{u}</button>
                    ))}
                  </div>
                </div>

                <div className="lux-form-group">
                  <label className="lux-label">Your Name</label>
                  <input type="text" className="lux-input" id="req-name" placeholder="Full name"
                    defaultValue={user ? `${user.firstName} ${user.lastName}`.trim() : ''} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="lux-form-group">
                    <label className="lux-label">Phone / WhatsApp</label>
                    <input type="tel" className="lux-input" id="req-phone" placeholder="+1 000 000 0000"
                      defaultValue={user?.phone || ''} />
                  </div>
                  <div className="lux-form-group">
                    <label className="lux-label">Email</label>
                    <input type="email" className="lux-input" id="req-email" placeholder="your@email.com"
                      defaultValue={user?.email || ''} />
                  </div>
                </div>
                <div className="lux-form-group">
                  <label className="lux-label">Describe Your Request</label>
                  <textarea className="lux-input" id="req-msg"
                    placeholder="Be as specific as you like — the more detail, the faster we can fulfil your request..."></textarea>
                </div>
                <button className="btn-gold w-100" onClick={submitRequest} style={{ justifyContent: 'center' }}>
                  Send Request &#8594;
                </button>
                <p style={{ textAlign: 'center', fontSize: '.72rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
                  Or call directly: <a href="tel:+18001234567" style={{ color: 'var(--gold)' }}>+1 (800) 123-4567</a>
                  <br />Available 24/7 · Response within 2 minutes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--dark-1)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" data-reveal="fade">The Luxe Estate Pledge</div>
            <h2 className="section-title" data-reveal="up">The <em>Concierge Promise</em></h2>
          </div>
          <div className="promise-grid">
            {PROMISES.map((p, i) => (
              <div
                key={i}
                className="promise-item"
                data-reveal="up"
                {...(i > 0 ? { 'data-delay': String(i % 4) } : {})}
              >
                <div className="promise-check">✦</div>
                <div>
                  <h3 className="promise-title">{p.title}</h3>
                  <p className="promise-desc">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" data-reveal="fade">Your Team</div>
            <h2 className="section-title" data-reveal="up">Meet the <em>Concierge</em></h2>
          </div>
          <div className="conc-team-grid">
            {TEAM.map((m, i) => (
              <div
                key={i}
                className="conc-card"
                data-reveal="up"
                {...(i > 0 ? { 'data-delay': String(i) } : {})}
              >
                <div className="conc-photo"><img src={m.img} alt={m.name} /></div>
                <div className="conc-body">
                  <div className="conc-name">{m.name}</div>
                  <div className="conc-role">{m.role}</div>
                  <div className="conc-langs">{m.langs}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--dark-1)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" data-reveal="fade">Client Voices</div>
            <h2 className="section-title" data-reveal="up">The <em>Impossible</em> We&apos;ve Made Possible</h2>
          </div>
          <div className="testi-grid grid-3">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="testi-card"
                data-reveal="up"
                {...(i > 0 ? { 'data-delay': String(i) } : {})}
              >
                <div className="testi-stars">★★★★★</div>
                <p className="testi-text">{t.text}</p>
                <div className="testi-author">
                  <div className="testi-avatar">{t.initials}</div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-meta">{t.meta}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div
            style={{
              background: 'var(--dark-2)', border: '1px solid var(--glass-gold)',
              borderRadius: 'var(--r-lg)', padding: '5rem',
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center',
            }}
            data-reveal="scale"
          >
            <div>
              <div className="section-eyebrow" style={{ marginBottom: '1.5rem' }}>Always Available</div>
              <h2 className="section-title" style={{ fontSize: '2.5rem' }}>Call Your <em>Concierge</em> Now</h2>
              <p style={{ color: 'var(--text-dim)', marginTop: '1rem' }}>
                No request too complex. No hour unreasonable. Your dedicated concierge is standing by.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a href="tel:+18001234567" className="btn-gold" style={{ justifyContent: 'center' }}>
                📞 +1 (800) 123-4567
              </a>
              <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ justifyContent: 'center' }}>
                💬 WhatsApp Concierge
              </a>
              <a href="mailto:concierge@luxeestate.com" className="btn-ghost" style={{ justifyContent: 'center' }}>
                ✉ concierge@luxeestate.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <SimpleFooter
        tagline="Your personal concierge. Available 24/7. 120 specialists. 12 languages."
        columns={[
          { head: 'Concierge', links: [{ href: '/concierge', label: 'How We Help' }, { href: '/concierge', label: 'Make a Request' }, { href: '/concierge', label: 'Meet the Team' }] },
          { head: 'Services',  links: [{ href: '/services', label: 'All Services' }, { href: '/experiences', label: 'Experiences' }, { href: '/investment', label: 'Investment' }] },
          { head: 'Company',   links: [{ href: '/about', label: 'About' }, { href: '/contact', label: 'Contact' }, { href: '/properties', label: 'Properties' }] },
        ]}
      />
      <BackToTop />
      <PageScripts />
    </>
  );
}

export default function ConciergePage() {
  return <AuthGuard><ConciergeContent /></AuthGuard>;
}
