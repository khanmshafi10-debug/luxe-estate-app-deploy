'use client';

import Script from 'next/script';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import SimpleNavbar from '../components/SimpleNavbar';
import SimpleFooter from '../components/SimpleFooter';
import BackToTop from '../components/BackToTop';

const INTERESTS = [
  'Buying a Property',
  'Renting / Holiday',
  'Investment Advisory',
  'Concierge Services',
  'Property Management',
  'Other',
];

const OFFICES = [
  { flag: '🇮🇹', city: 'Rome',      addr: ['One Lux Tower, 15th Floor', 'Via Condotti 12', 'Rome, Italy 00187'],   phone: '+39 06 123 4567',  query: 'Via dei Condotti, Rome, Italy' },
  { flag: '🇺🇸', city: 'New York',  addr: ['Empire Luxe Suite, 80th Floor', '432 Park Avenue', 'New York, NY 10022'], phone: '+1 (212) 555 0100', query: '432 Park Avenue, New York, NY 10022' },
  { flag: '🇦🇪', city: 'Dubai',     addr: ['Burj Al-Lux, Level 88', 'Sheikh Zayed Road', 'Dubai, UAE'],            phone: '+971 4 123 4567', query: 'Sheikh Zayed Road, Dubai, UAE' },
  { flag: '🇬🇧', city: 'London',    addr: ['One Berkeley Street', 'Mayfair', 'London W1J 8DP'],                     phone: '+44 20 7123 4567', query: 'One Berkeley Street, Mayfair, London, UK' },
  { flag: '🇫🇷', city: 'Paris',     addr: ['8 Place Vendôme', '1st Arrondissement', 'Paris, France 75001'],         phone: '+33 1 23 45 67 89', query: 'Place Vendôme, 75001 Paris, France' },
  { flag: '🇸🇬', city: 'Singapore', addr: ['Marina Bay Luxe', '1 Raffles Quay', 'Singapore 048583'],                phone: '+65 6123 4567',   query: '1 Raffles Quay, Singapore 048583' },
];

const FAQS = [
  { q: 'How quickly will I receive a response?', a: 'All enquiries are handled personally by a senior advisor. We guarantee a response within 2 hours — and typically within 30 minutes during business hours across all time zones.' },
  { q: 'Is there an obligation when I make an enquiry?', a: 'Absolutely not. All consultations are entirely without obligation. We are here to provide information and guidance; any next steps are entirely at your discretion.' },
  { q: 'How is my privacy protected?', a: 'Absolute discretion is a founding principle of Luxe Estate. We operate under strict NDAs with all staff. Client information is never shared, traded, or referenced publicly under any circumstances.' },
  { q: 'Do you work with international clients?', a: 'Yes — the majority of our clients are international. We operate across 48 countries and provide multilingual support in English, French, Arabic, Mandarin, Russian, and Spanish.' },
  { q: 'Can you arrange viewings at short notice?', a: 'We excel at arranging at short notice. With private aviation partners and concierge teams based in every key market, we have arranged viewings within 24 hours from initial enquiry on many occasions.' },
  { q: 'What makes Luxe Estate different from other platforms?', a: 'We are not a marketplace — we are a partnership. We work with fewer than 400 clients globally, by design. Every client has a dedicated advisor, every property is personally vetted, and every interaction is managed with the care and precision of a private bank.' },
];

export default function ContactPage() {
  const [selected, setSelected] = useState({});
  const [open, setOpen] = useState({});
  const [errors, setErrors] = useState({});       // { first, email, msg, nda }
  const [notice, setNotice] = useState(null);      // { type:'error'|'success', text }
  const [sending, setSending] = useState(false);
  const [mapOffice, setMapOffice] = useState(0);   // selected office for the map
  const { user } = useAuth();

  function toggleInterest(i) {
    setSelected((s) => ({ ...s, [i]: !s[i] }));
  }

  /* remove a field's red highlight the moment the user fixes it */
  function clearError(field) {
    setErrors((e) => (e[field] ? { ...e, [field]: undefined } : e));
  }

  async function submitContact() {
    setNotice(null);

    const first  = document.getElementById('c-first').value.trim();
    const last   = document.getElementById('c-last')?.value.trim()  || '';
    const email  = document.getElementById('c-email').value.trim();
    const phone  = document.getElementById('c-phone')?.value.trim() || '';
    const pref   = document.getElementById('c-pref')?.value.trim()  || '';
    const msg    = document.getElementById('c-msg')?.value.trim()   || '';
    const ndaChk = document.getElementById('c-ndaChk');

    /* ── Validate mandatory fields ── */
    const next = {};
    if (!first) next.first = 'Please enter your first name.';
    if (!email) next.email = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email address.';
    if (!msg)   next.msg = 'Please write your message.';
    if (!ndaChk.checked) next.nda = 'Please confirm the confidentiality agreement.';

    if (Object.keys(next).length) {
      setErrors(next);
      setNotice({ type: 'error', text: 'Please complete the highlighted fields before sending.' });
      const firstBad = document.getElementById(
        next.first ? 'c-first' : next.email ? 'c-email' : next.msg ? 'c-msg' : 'c-ndaChk'
      );
      firstBad?.focus();
      firstBad?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setErrors({});
    setSending(true);
    try {
      const interests = Object.keys(selected)
        .filter((k) => selected[k])
        .map((k) => INTERESTS[k]);
      if (pref) interests.push(`Preferred: ${pref}`);

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: first, lastName: last, email, phone,
          interests, message: msg, ndaAgreed: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice({ type: 'error', text: data.error || 'Failed to send. Please try again.' });
        setSending(false);
        return;
      }
      setNotice({ type: 'success', text: 'Message sent — a senior advisor will respond within 2 hours.' });
      document.querySelectorAll('.lux-input').forEach((i) => { if (i.tagName !== 'SELECT') i.value = ''; });
      ndaChk.checked = false;
      setSelected({});
      setSending(false);
    } catch {
      setNotice({ type: 'error', text: 'Connection error. Please check your network and try again.' });
      setSending(false);
    }
  }

  return (
    <>
      <SimpleNavbar />

      <div className="page-hero" style={{ minHeight: '55vh' }}>
        <div
          className="page-hero-bg parallax-bg"
          style={{ background: "url('/pic/2.jpg') center/cover" }}
        ></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <div className="container">
            <div className="section-eyebrow" data-reveal="fade">
              Let&apos;s Begin
            </div>
            <h1
              style={{
                fontSize: 'clamp(3rem,7vw,7rem)',
                fontFamily: 'var(--font-display)',
                fontWeight: 300,
                lineHeight: '.95',
                marginBottom: '1rem',
              }}
              data-typewrite
            >
              Get in <em>Touch</em>
            </h1>
            <p className="section-lead" data-reveal="up" data-delay="1">
              Available 24/7 · Response within 2 hours · Absolute discretion
              guaranteed
            </p>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div data-reveal="left">
              <div className="section-eyebrow">Direct Lines</div>
              <h2
                className="section-title"
                style={{ fontSize: '2.5rem', marginBottom: '3rem' }}
              >
                How to <em>Reach Us</em>
              </h2>

              <div className="contact-detail">
                <div className="contact-icon">📞</div>
                <div>
                  <div className="contact-info-label">Global Concierge Line</div>
                  <div className="contact-info-val">
                    <a href="tel:+18001234567" style={{ color: 'var(--gold)' }}>
                      +1 (800) 123-4567
                    </a>
                  </div>
                  <div className="contact-info-sub">
                    24/7 · All time zones · English, French, Arabic, Mandarin
                  </div>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-icon">✉️</div>
                <div>
                  <div className="contact-info-label">Email Concierge</div>
                  <div className="contact-info-val">
                    <a
                      href="mailto:concierge@luxeestate.com"
                      style={{ color: 'var(--gold)' }}
                    >
                      concierge@luxeestate.com
                    </a>
                  </div>
                  <div className="contact-info-sub">
                    Response within 2 hours guaranteed
                  </div>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-icon">💬</div>
                <div>
                  <div className="contact-info-label">WhatsApp Concierge</div>
                  <div className="contact-info-val">
                    <a
                      href="https://wa.me/15551234567"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--gold)' }}
                    >
                      +1 (555) 123-4567
                    </a>
                  </div>
                  <div className="contact-info-sub">
                    Instant response · Secure &amp; encrypted
                  </div>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-icon">📍</div>
                <div>
                  <div className="contact-info-label">Global Headquarters</div>
                  <div className="contact-info-val">
                    One Lux Tower, 15th Floor
                    <br />
                    Via Condotti, Rome, Italy 00187
                  </div>
                  <div className="contact-info-sub">
                    By private appointment only
                  </div>
                </div>
              </div>

              <div className="lux-divider"></div>

              <p
                style={{
                  fontSize: '.85rem',
                  color: 'var(--text-dim)',
                  marginTop: '2rem',
                  lineHeight: '1.85',
                }}
              >
                All communications are handled with absolute discretion. We do
                not share client information under any circumstances. Our
                consultations carry no obligation.
              </p>

              <div style={{ display: 'flex', gap: '.75rem', marginTop: '2rem' }}>
                <a href="#" className="btn-ghost" style={{ padding: '.5em 1em', fontSize: '.7rem' }}>Instagram</a>
                <a href="#" className="btn-ghost" style={{ padding: '.5em 1em', fontSize: '.7rem' }}>LinkedIn</a>
                <a href="#" className="btn-ghost" style={{ padding: '.5em 1em', fontSize: '.7rem' }}>X / Twitter</a>
              </div>
            </div>

            <div className="contact-form-panel" data-reveal="right">
              <div className="section-eyebrow" style={{ marginBottom: '1.5rem' }}>
                Private Consultation
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '.75rem' }}>
                Send a <em>Message</em>
              </h3>
              <p style={{ fontSize: '.85rem', color: 'var(--text-dim)', marginBottom: '2.5rem' }}>
                All enquiries are handled personally by a senior advisor within 2 hours.
              </p>

              <style dangerouslySetInnerHTML={{ __html: `
                .lux-input.err {
                  border-color: #e05555 !important;
                  box-shadow: 0 0 0 3px rgba(224,85,85,.14) !important;
                  animation: cShake .32s cubic-bezier(.36,.07,.19,.97);
                }
                @keyframes cShake {
                  10%,90%{ transform:translateX(-1px); }
                  20%,80%{ transform:translateX(2px); }
                  30%,50%,70%{ transform:translateX(-4px); }
                  40%,60%{ transform:translateX(4px); }
                }
                .field-err {
                  display:flex; align-items:center; gap:.4rem;
                  color:#e05555; font-size:.72rem; margin-top:.4rem;
                  animation:cFade .25s ease;
                }
                .field-err::before { content:'⚠'; font-size:.8rem; }
                .nda-err-box.err label { color:#e05555 !important; }
                @keyframes cFade { from{opacity:0;transform:translateY(-3px);} to{opacity:1;transform:none;} }
                .contact-notice {
                  display:flex; align-items:flex-start; gap:.7rem;
                  padding:.95rem 1.1rem; border-radius:8px; margin-bottom:1.5rem;
                  font-size:.85rem; line-height:1.5; animation:cFade .3s ease;
                }
                .contact-notice.error {
                  background:rgba(224,85,85,.1); border:1px solid rgba(224,85,85,.4); color:#e98080;
                }
                .contact-notice.success {
                  background:rgba(39,174,96,.1); border:1px solid rgba(39,174,96,.45); color:#7ed9a0;
                }
                .contact-notice .cn-icon { font-size:1rem; flex-shrink:0; line-height:1.4; }
              ` }} />

              {notice && (
                <div className={`contact-notice ${notice.type}`} role="alert">
                  <span className="cn-icon">{notice.type === 'success' ? '✅' : '⚠️'}</span>
                  <span>{notice.text}</span>
                </div>
              )}

              <div style={{ marginBottom: '1.5rem' }}>
                <label className="lux-label">I am interested in</label>
                <div className="select-interest">
                  {INTERESTS.map((label, i) => (
                    <div
                      key={i}
                      className={`interest-chip${selected[i] ? ' sel' : ''}`}
                      onClick={() => toggleInterest(i)}
                    >
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="lux-form-group">
                  <label className="lux-label">First Name <span style={{ color: '#e05555' }}>*</span></label>
                  <input type="text" className={`lux-input${errors.first ? ' err' : ''}`} id="c-first" placeholder="First" defaultValue={user?.firstName || ''} onInput={() => clearError('first')} />
                  {errors.first && <div className="field-err">{errors.first}</div>}
                </div>
                <div className="lux-form-group">
                  <label className="lux-label">Last Name</label>
                  <input type="text" className="lux-input" id="c-last" placeholder="Last" />
                </div>
              </div>

              <div className="lux-form-group">
                <label className="lux-label">Email Address <span style={{ color: '#e05555' }}>*</span></label>
                <input type="email" className={`lux-input${errors.email ? ' err' : ''}`} id="c-email" placeholder="your@email.com" defaultValue={user?.email || ''} onInput={() => clearError('email')} />
                {errors.email && <div className="field-err">{errors.email}</div>}
              </div>

              <div className="lux-form-group">
                <label className="lux-label">Phone (Optional)</label>
                <input type="tel" className="lux-input" id="c-phone" placeholder="+1 000 000 0000" />
              </div>

              <div className="lux-form-group">
                <label className="lux-label">Preferred Locations / Budget</label>
                <input
                  type="text"
                  className="lux-input"
                  id="c-pref"
                  placeholder="e.g. Amalfi or Swiss Alps · $5,000–$15,000/night"
                />
              </div>

              <div className="lux-form-group">
                <label className="lux-label">Your Message <span style={{ color: '#e05555' }}>*</span></label>
                <textarea
                  className={`lux-input${errors.msg ? ' err' : ''}`}
                  id="c-msg"
                  placeholder="Tell us about your requirements — the more detail, the better we can serve you..."
                  onInput={() => clearError('msg')}
                ></textarea>
                {errors.msg && <div className="field-err">{errors.msg}</div>}
              </div>

              <div
                className={`lux-form-group nda-err-box${errors.nda ? ' err' : ''}`}
                style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}
              >
                <input
                  type="checkbox"
                  id="c-ndaChk"
                  onChange={() => clearError('nda')}
                  style={{
                    accentColor: 'var(--gold)',
                    width: '16px',
                    height: '16px',
                    cursor: 'pointer',
                    outline: errors.nda ? '2px solid #e05555' : 'none',
                    outlineOffset: '2px',
                  }}
                />
                <label
                  htmlFor="c-ndaChk"
                  style={{ fontSize: '.78rem', color: 'var(--text-dim)', cursor: 'pointer' }}
                >
                  I understand all communications are handled under strict
                  confidentiality. <span style={{ color: '#e05555' }}>*</span>
                </label>
              </div>
              {errors.nda && <div className="field-err" style={{ marginTop: '-.5rem', marginBottom: '1rem' }}>{errors.nda}</div>}

              <button
                className="btn-gold w-100"
                onClick={submitContact}
                disabled={sending}
                style={{ justifyContent: 'center', opacity: sending ? 0.65 : 1, cursor: sending ? 'wait' : 'pointer' }}
              >
                {sending ? 'Sending…' : 'Send Private Message →'}
              </button>
              <p style={{ textAlign: 'center', fontSize: '.72rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
                No obligation · Absolute discretion · Response within 2 hours
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--dark-1)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" data-reveal="fade">Worldwide</div>
            <h2 className="section-title" data-reveal="up">Our Global <em>Offices</em></h2>
          </div>
          <div className="offices-grid">
            {OFFICES.map((o, i) => (
              <div
                key={i}
                className="office-card"
                data-reveal="up"
                {...(i % 3 !== 0 ? { 'data-delay': String(i % 3) } : {})}
              >
                <div className="office-flag">{o.flag}</div>
                <div className="office-city">{o.city}</div>
                <p className="office-addr">
                  {o.addr.map((line, j) => (
                    <span key={j}>
                      {line}
                      {j < o.addr.length - 1 && <br />}
                    </span>
                  ))}
                </p>
                <div className="office-phone">{o.phone}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interactive Google Map ── */}
      <section className="section" style={{ background: 'var(--dark-2, #0a0a0e)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" data-reveal="fade">Find Us</div>
            <h2 className="section-title" data-reveal="up">Visit Our <em>Offices</em></h2>
          </div>

          <style dangerouslySetInnerHTML={{ __html: `
            .map-office-tabs { display:flex; flex-wrap:wrap; gap:.6rem; justify-content:center; margin-bottom:2.5rem; }
            .map-office-tab {
              cursor:pointer; background:rgba(255,255,255,.03); border:1px solid rgba(201,169,110,.22);
              color:var(--text-dim,#9a958c); border-radius:30px; padding:.6rem 1.3rem; font-size:.8rem;
              letter-spacing:.03em; transition:all .25s; display:flex; align-items:center; gap:.5rem;
            }
            .map-office-tab:hover { border-color:rgba(201,169,110,.55); color:var(--text,#f0ece4); }
            .map-office-tab.active { background:var(--gold,#c9a96e); color:#0a0a0e; border-color:var(--gold,#c9a96e); font-weight:600; }
            .map-layout { display:grid; grid-template-columns:1fr 2fr; gap:1.5rem; align-items:stretch; }
            .map-info {
              background:linear-gradient(155deg,rgba(201,169,110,.08),rgba(201,169,110,.01));
              border:1px solid rgba(201,169,110,.22); border-radius:14px; padding:2rem; display:flex; flex-direction:column;
            }
            .map-info-flag { font-size:2.4rem; margin-bottom:.9rem; }
            .map-info-city { font-family:var(--font-display,'Cormorant Garamond',serif); font-size:1.8rem; color:var(--text,#f0ece4); margin-bottom:1rem; }
            .map-info-addr { font-size:.85rem; color:var(--text-dim,#9a958c); line-height:1.95; margin-bottom:1.2rem; }
            .map-info-phone { color:var(--gold,#c9a96e); font-size:.9rem; text-decoration:none; margin-bottom:1.5rem; display:inline-block; }
            .map-info-phone:hover { text-decoration:underline; }
            .map-directions-btn {
              margin-top:auto; display:inline-flex; align-items:center; justify-content:center; gap:.5rem;
              background:transparent; border:1px solid var(--gold,#c9a96e); color:var(--gold,#c9a96e); border-radius:8px;
              padding:.85rem 1.5rem; font-size:.74rem; letter-spacing:.08em; text-transform:uppercase; text-decoration:none; transition:all .2s;
            }
            .map-directions-btn:hover { background:var(--gold,#c9a96e); color:#0a0a0e; }
            .map-frame {
              position:relative; border-radius:14px; overflow:hidden; min-height:430px;
              border:1px solid rgba(201,169,110,.28); box-shadow:0 30px 80px rgba(0,0,0,.55);
            }
            .map-frame iframe { position:absolute; inset:0; width:100%; height:100%; border:0; filter:grayscale(.12) contrast(1.04); }
            @media(max-width:768px){ .map-layout{ grid-template-columns:1fr; } .map-frame{ min-height:340px; } }
          ` }} />

          <div className="map-office-tabs" data-reveal="up">
            {OFFICES.map((o, i) => (
              <button
                key={o.city}
                className={`map-office-tab${mapOffice === i ? ' active' : ''}`}
                onClick={() => setMapOffice(i)}
              >
                <span>{o.flag}</span> {o.city}
              </button>
            ))}
          </div>

          <div className="map-layout" data-reveal="up">
            <div className="map-info">
              <div className="map-info-flag">{OFFICES[mapOffice].flag}</div>
              <div className="map-info-city">{OFFICES[mapOffice].city}</div>
              <div className="map-info-addr">
                {OFFICES[mapOffice].addr.map((line, j) => (
                  <span key={j}>{line}<br /></span>
                ))}
              </div>
              <a className="map-info-phone" href={`tel:${OFFICES[mapOffice].phone.replace(/\s/g, '')}`}>
                {OFFICES[mapOffice].phone}
              </a>
              <a
                className="map-directions-btn"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICES[mapOffice].query)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions ↗
              </a>
            </div>
            <div className="map-frame">
              <iframe
                key={mapOffice}
                title={`Map of Luxe Estate ${OFFICES[mapOffice].city} office`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(OFFICES[mapOffice].query)}&z=15&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" data-reveal="fade">Common Questions</div>
            <h2 className="section-title" data-reveal="up">Frequently <em>Asked</em></h2>
          </div>
          <div className="faq-section" data-reveal="up">
            {FAQS.map((f, i) => (
              <div key={i} className={`faq-item${open[i] ? ' open' : ''}`}>
                <div
                  className="faq-q"
                  onClick={() => setOpen((s) => ({ ...s, [i]: !s[i] }))}
                  style={{ cursor: 'pointer' }}
                >
                  {f.q} <span className="faq-toggle">{open[i] ? '–' : '+'}</span>
                </div>
                {open[i] && (
                  <div className="faq-a">
                    <p>{f.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <SimpleFooter
        tagline="Available 24/7 worldwide. Absolute discretion guaranteed."
        columns={[
          { head: 'Properties', links: [{ href: '/properties', label: 'Browse' }, { href: '/experiences', label: 'Experiences' }] },
          { head: 'Services',   links: [{ href: '/services', label: 'All Services' }, { href: '/concierge', label: 'Concierge' }, { href: '/investment', label: 'Investment' }] },
          { head: 'Company',    links: [{ href: '/about', label: 'About' }, { href: '/journal', label: 'Journal' }, { href: '/contact', label: 'Contact' }] },
        ]}
      />
      <BackToTop />

      <Script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js" strategy="afterInteractive" />
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js" strategy="afterInteractive" />
      <Script src="/transitions.js" strategy="afterInteractive" />
      <Script src="/typewriter.js" strategy="afterInteractive" />
      <Script src="/social-links.js" strategy="afterInteractive" />
      <Script src="/robot-chat.js" strategy="afterInteractive" />
    </>
  );
}
