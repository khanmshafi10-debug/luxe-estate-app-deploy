'use client';

import { useState } from 'react';
import Link from 'next/link';
import SimpleNavbar from '../components/SimpleNavbar';
import SimpleFooter from '../components/SimpleFooter';
import BackToTop from '../components/BackToTop';
import PageScripts from '../components/PageScripts';
import { useAuth } from '../hooks/useAuth';
import AuthGuard from '../components/AuthGuard';

const FILTERS = ['All', 'Aerial', 'Water', 'Culinary', 'Wellness', 'Adventure', 'Cultural'];

const CARDS = [
  { img: '/pic/1.jpg', alt: 'Helicopter', wide: true,  cat: 'Aerial · From $1,200',   title: 'Private Helicopter Tours',         info: ['⏱ 2–8 Hours', '👤 Up to 4 Guests', '🌍 Worldwide'], book: 'Helicopter Tour' },
  { img: '/pic/Ultra-luxury_living_room_interior,_high_202605212226.jpeg', alt: 'Chef', wide: false, cat: 'Culinary · From $500', title: 'Private Chef Experience', info: ['⏱ Per Meal', '👤 Up to 12'], book: 'Private Chef' },
  { img: '/pic/2.jpg', alt: 'Yacht',      wide: false, cat: 'Water · From $4,500',   title: 'Superyacht Charter',               info: ['⏱ Full Day', '👤 Up to 18'],                       book: 'Superyacht Charter' },
  { img: '/pic/3.jpg', alt: 'Spa',        wide: true,  cat: 'Wellness · From $800',  title: 'Private Spa & Wellness Retreat',   info: ['⏱ Half or Full Day', '👤 1–4 Guests'],             book: 'Spa Retreat' },
  { img: '/pic/5.jpg', alt: 'Wine',       wide: false, cat: 'Culinary · From $350',  title: 'Fine Wine Tasting',                info: ['⏱ 3 Hours', '👤 Up to 8'],                          book: 'Wine Tasting' },
  { img: '/pic/Luxury_real_estate_exterior_at_202605212227.jpeg', alt: 'Dinner', wide: false, cat: 'Culinary · From $2,000', title: 'Secret Supper Club', info: ['⏱ Full Evening', '👤 Exclusive'], book: 'Secret Supper Club' },
  { img: '/pic/back 7.jpeg', alt: 'Hike', wide: false, cat: 'Adventure · From $600', title: 'Guided Wilderness Expedition',     info: ['⏱ Full Day', '👤 Up to 6'],                        book: 'Wilderness Expedition' },
];

const DETAIL_ROWS = [
  { icon: '🚁', name: 'Helicopter Tours',         sub: 'Aerial · 2–8 hrs · Up to 4',     price: 'From $1,200' },
  { icon: '⛵', name: 'Superyacht Charter',       sub: 'Water · Full day · Up to 18',    price: 'From $4,500' },
  { icon: '👨‍🍳', name: 'Private Chef Dining',      sub: 'Culinary · Per meal · Up to 12', price: 'From $500' },
  { icon: '🧘', name: 'Spa & Wellness Retreat',   sub: 'Wellness · Half/full day',        price: 'From $800' },
  { icon: '🍷', name: 'Fine Wine Tasting',         sub: 'Culinary · 3 hrs · Up to 8',     price: 'From $350' },
  { icon: '⛷️', name: 'Private Ski Instruction',   sub: 'Adventure · Full day · Zermatt', price: 'From $1,800' },
  { icon: '🏛️', name: 'Cultural Immersion Tour',   sub: 'Cultural · 6 hrs · Expert guide', price: 'From $900' },
  { icon: '🦁', name: 'Private Safari Experience', sub: 'Adventure · 3 days · Africa',     price: 'From $12,000' },
  { icon: '⛳', name: 'Exclusive Golf Retreat',    sub: 'Sport · Full day · World-class',  price: 'From $1,500' },
  { icon: '🔭', name: 'Stargazing Expedition',     sub: 'Culture · Evening · Remote location', price: 'From $400' },
];

const SELECT_OPTIONS = [
  'Helicopter Tour', 'Superyacht Charter', 'Private Chef Dining',
  'Spa & Wellness Retreat', 'Fine Wine Tasting', 'Private Ski Instruction',
  'Cultural Immersion Tour', 'Private Safari', 'Golf Retreat', 'Stargazing Expedition',
];

function ExperiencesContent() {
  const [active, setActive] = useState('All');
  const { user, isLoggedIn, loading } = useAuth();

  function openBooking(name) {
    const sel = document.getElementById('exp-select');
    if (sel) sel.value = name;
    const panel = document.getElementById('booking-form-panel');
    if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  async function submitBooking() {
    const toast = (s) => typeof window?.showToast === 'function' ? window.showToast(s) : alert(s);
    const name  = document.getElementById('b-name').value.trim();
    const email = document.getElementById('b-email').value.trim();
    const experience = document.getElementById('exp-select')?.value || '';
    const notes = document.getElementById('b-notes')?.value.trim() || '';

    if (!name || !email) { toast('Please fill in your name and email.'); return; }
    if (!experience) { toast('Please select an experience.'); return; }

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ experience, name, email, notes }),
      });
      const data = await res.json();
      if (!res.ok) { toast(data.error || 'Failed to send. Please try again.'); return; }
      toast('Booking request sent! Our concierge will contact you within 2 hours.');
      document.getElementById('b-name').value = '';
      document.getElementById('b-email').value = '';
      document.getElementById('b-notes').value = '';
    } catch {
      toast('Connection error. Please try again.');
    }
  }

  return (
    <>
      <SimpleNavbar withBookTour />

      <div className="page-hero" style={{ minHeight: '75vh' }}>
        <div className="page-hero-bg parallax-bg" style={{ background: "url('/pic/2.jpg') center/cover" }}></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <div className="container">
            <div className="section-eyebrow" data-reveal="fade">Curated Moments</div>
            <h1
              style={{
                fontSize: 'clamp(3.5rem,9vw,8rem)',
                fontFamily: 'var(--font-display)',
                fontWeight: 300,
                lineHeight: '.95',
                marginBottom: '1.5rem',
              }}
              data-typewrite
            >
              Extraordinary<br /><em>Experiences</em>
            </h1>
            <p className="section-lead" data-reveal="up" data-delay="1">
              Every experience is conceived, arranged, and executed by our concierge team —
              from aerial adventures to Michelin-starred dinners in your private villa.
            </p>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="exp-filters" id="exp-filters">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`exp-filter-btn${active === f ? ' active' : ''}`}
                data-cat={f}
                onClick={() => setActive(f)}
              >
                {f === 'All' ? 'All Experiences' : f === 'Water' ? 'On Water' : f}
              </button>
            ))}
          </div>

          <div className="exp-grid" id="exp-grid">
            {CARDS.map((c, i) => (
              <div
                key={i}
                className={`exp-big-card${c.wide ? ' wide' : ''}`}
                data-reveal="fade"
                {...(i % 2 ? { 'data-delay': '1' } : {})}
              >
                <img src={c.img} alt={c.alt} />
                <div className="exp-big-card-overlay"></div>
                <div className="exp-big-card-body">
                  <div className="exp-cat">{c.cat}</div>
                  <div className="exp-title">{c.title}</div>
                  <div className="exp-info">
                    {c.info.map((it, j) => <span key={j}>{it}</span>)}
                  </div>
                  <div className="exp-action">
                    <button className="btn-gold" onClick={() => openBooking(c.book)}>
                      Reserve &#8594;
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--dark-1)' }}>
        <div className="container">
          <div className="booking-grid">
            <div>
              <div className="section-eyebrow" data-reveal="fade">All Experiences</div>
              <h2 className="section-title" data-reveal="up">The Complete <em>Catalogue</em></h2>
              <div className="exp-detail-list" data-reveal="up">
                {DETAIL_ROWS.map((r, i) => (
                  <div
                    key={i}
                    className="exp-detail-row"
                    {...(i === DETAIL_ROWS.length - 1 ? { style: { border: 'none' } } : {})}
                  >
                    <div className="exp-detail-icon">{r.icon}</div>
                    <div>
                      <div className="exp-detail-name">{r.name}</div>
                      <div className="exp-detail-sub">{r.sub}</div>
                    </div>
                    <div className="exp-detail-price">{r.price}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="booking-panel auth-gate" data-reveal="right" id="booking-form-panel">
                {!loading && !isLoggedIn && (
                  <div className="auth-gate-overlay">
                    <div className="auth-gate-icon">✨</div>
                    <h3 className="auth-gate-title">Members Only</h3>
                    <p className="auth-gate-sub">
                      Sign in to your Luxe Estate account to reserve exclusive experiences
                      curated by our concierge team.
                    </p>
                    <div className="auth-gate-actions">
                      <Link href="/login" className="btn-gold">Sign In</Link>
                      <Link href="/signup" className="btn-outline">Create Account</Link>
                    </div>
                  </div>
                )}
                <div className="section-eyebrow" style={{ marginBottom: '1.5rem' }}>
                  Reserve an Experience
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: '2rem' }}>
                  Book <em>Your Moment</em>
                </h3>
                <div className="lux-form-group">
                  <label className="lux-label">Experience</label>
                  <select className="lux-input" id="exp-select" defaultValue={SELECT_OPTIONS[0]}>
                    {SELECT_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className="lux-form-group">
                  <label className="lux-label">Your Name</label>
                  <input type="text" className="lux-input" placeholder="Full name" id="b-name"
                    defaultValue={user ? `${user.firstName} ${user.lastName}`.trim() : ''} />
                </div>
                <div className="lux-form-group">
                  <label className="lux-label">Email Address</label>
                  <input type="email" className="lux-input" placeholder="your@email.com" id="b-email"
                    defaultValue={user?.email || ''} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="lux-form-group">
                  <div>
                    <label className="lux-label">Preferred Date</label>
                    <input type="date" className="lux-input" id="b-date" />
                  </div>
                  <div>
                    <label className="lux-label">Guests</label>
                    <select className="lux-input" id="b-guests" defaultValue="1">
                      <option>1</option><option>2</option><option>3</option><option>4</option>
                      <option>5–8</option><option>9–12</option><option>12+</option>
                    </select>
                  </div>
                </div>
                <div className="lux-form-group">
                  <label className="lux-label">Special Requests</label>
                  <textarea
                    className="lux-input"
                    placeholder="Tell us about any preferences or special requirements..."
                    id="b-notes"
                  ></textarea>
                </div>
                <button className="btn-gold w-100" onClick={submitBooking} style={{ justifyContent: 'center' }}>
                  Send Booking Request &#8594;
                </button>
                <p style={{ textAlign: 'center', fontSize: '.72rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
                  Response within 2 hours · Available 24/7
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SimpleFooter
        tagline="Curated experiences for extraordinary lives."
        columns={[
          { head: 'Experiences', links: [
            { href: '/experiences', label: 'All Experiences' },
            { href: '/experiences', label: 'Aerial' },
            { href: '/experiences', label: 'Culinary' },
            { href: '/experiences', label: 'Wellness' },
          ]},
          { head: 'Services', links: [
            { href: '/services', label: 'All Services' },
            { href: '/concierge', label: 'Concierge' },
            { href: '/investment', label: 'Investment' },
          ]},
          { head: 'Company', links: [
            { href: '/about', label: 'About' },
            { href: '/contact', label: 'Contact' },
          ]},
        ]}
      />
      <BackToTop />
      <PageScripts />
    </>
  );
}

export default function ExperiencesPage() {
  return <AuthGuard><ExperiencesContent /></AuthGuard>;
}
