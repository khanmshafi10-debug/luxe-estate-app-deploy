'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiUrl } from '../lib/api';

/* ── password strength ── */
function pwdScore(v) {
  let s = 0;
  if (v.length >= 8) s++;
  if (/[A-Z]/.test(v)) s++;
  if (/[0-9]/.test(v)) s++;
  if (/[^A-Za-z0-9]/.test(v)) s++;
  return s;
}
const LEVELS = ['', 'weak', 'fair', 'strong', 'strong'];
const LABELS = ['', 'Weak', 'Fair', 'Strong', 'Very strong'];
const COLORS = ['', '#e74c3c', '#f39c12', '#27ae60', '#27ae60'];

/* ── per-step right-panel content ── */
const STEP_VISUAL = [
  {
    img:   '/pic/1.jpg',
    eye:   'Step 1 of 3',
    title: 'Your Journey\nBegins',
    sub:   'Join a private network of discerning clients spanning 48 countries.',
    perks: [
      { icon: '🏛', label: '2,400+ Verified Estates' },
      { icon: '✈️', label: 'Exclusive Global Access' },
      { icon: '🎩', label: '24/7 Personal Concierge' },
      { icon: '📈', label: 'Investment Intelligence' },
    ],
  },
  {
    img:   '/pic/Modern_luxury_penthouse_interior,_floor-to-ceiling_202605212229.jpeg',
    eye:   'Step 2 of 3',
    title: 'Bank-Grade\nSecurity',
    sub:   'Your credentials are protected by industry-leading encryption at every layer.',
    perks: [
      { icon: '🔐', label: '256-bit AES Encryption' },
      { icon: '🛡️', label: 'Secure Token Storage' },
      { icon: '🔒', label: 'Private by Design' },
      { icon: '✅', label: 'GDPR Compliant' },
    ],
  },
  {
    img:   '/pic/Aerial_view_of_luxury_villa_202605212225.jpeg',
    eye:   'Step 3 of 3',
    title: 'Choose Your\nAccess Level',
    sub:   'Every tier grants direct access to our concierge team from day one.',
    perks: [
      { icon: '💎', label: 'Elite — Full Curated Listings' },
      { icon: '👑', label: 'Signature — Off-Market Access' },
      { icon: '🌟', label: 'Priority Concierge Response' },
      { icon: '🌍', label: 'Global Estate Network' },
    ],
  },
];

/* ── Country list ── */
const COUNTRIES = [
  'United Kingdom','United States','United Arab Emirates',
  'France','Switzerland','Italy','Germany',
  'Singapore','Australia','Canada','Japan',
  'Hong Kong','Monaco','Spain','Portugal','Other',
];

/* ── Fully styled custom dropdown (replaces native <select>) ── */
function CountrySelect({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    function onDown(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  return (
    <div className="cs-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`cs-trigger${open ? ' open' : ''}${value ? ' has-val' : ''}`}
        onClick={() => setOpen(v => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="cs-val">{value || ' '}</span>
        <svg className="cs-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </button>
      <label className={`cs-label${value || open ? ' floated' : ''}`}>Country of residence</label>

      {open && (
        <ul className="cs-dropdown" role="listbox">
          {COUNTRIES.map(c => (
            <li key={c} role="option" aria-selected={value === c}
              className={`cs-option${value === c ? ' selected' : ''}`}
              onMouseDown={() => { onChange(c); setOpen(false); }}>
              {value === c && <span className="cs-tick">✓</span>}
              {c}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ── main component ── */
export default function SignupClient() {
  const router = useRouter();

  /* form state */
  const [step,        setStep]        = useState(0);
  const [showPwd,     setShowPwd]     = useState(false);
  const [tier,        setTier]        = useState('elite');
  const [pwd,         setPwd]         = useState('');
  const [submitting,  setSubmitting]  = useState(false);
  const [errorMsg,    setErrorMsg]    = useState('');

  /* saved field values — persisted when steps unmount from DOM */
  const [savedFields, setSavedFields] = useState({
    firstName: '', lastName: '', email: '', phone: '', password: '', country: '',
  });

  /* cinematic transition state */
  const [displayStep,   setDisplayStep]   = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [animClass,     setAnimClass]     = useState('su-enter-fwd');
  const [exitClass,     setExitClass]     = useState('');
  const [visualKey,     setVisualKey]     = useState(0);

  /* refs */
  const firstNameRef = useRef(null);
  const lastNameRef  = useRef(null);
  const emailRef     = useRef(null);
  const phoneRef     = useRef(null);
  const pwdRef       = useRef(null);
  const pwdConfRef   = useRef(null);
  const termsRef     = useRef(null);

  /* ── cinematic step transition ── */
  function goTo(next) {
    if (transitioning) return;
    const fwd = next > step;
    setErrorMsg('');
    setTransitioning(true);
    setExitClass(fwd ? 'su-exit-fwd' : 'su-exit-bwd');

    setTimeout(() => {
      setStep(next);
      setDisplayStep(next);
      setAnimClass(fwd ? 'su-enter-fwd' : 'su-enter-bwd');
      setExitClass('');
      setVisualKey(k => k + 1);
      setTimeout(() => setTransitioning(false), 520);
    }, 320);
  }

  /* ── validation ── */
  function next1() {
    const fn    = firstNameRef.current?.value?.trim() || '';
    const ln    = lastNameRef.current?.value?.trim()  || '';
    const email = emailRef.current?.value?.trim()     || '';
    const phone = phoneRef.current?.value?.trim()     || '';
    if (!fn)    { firstNameRef.current?.focus(); setErrorMsg('Please enter your first name.'); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailRef.current?.focus(); setErrorMsg('Please enter a valid email address.'); return;
    }
    /* ✅ Save values BEFORE step unmounts from DOM */
    setSavedFields(prev => ({ ...prev, firstName: fn, lastName: ln, email, phone }));
    goTo(1);
  }

  function next2() {
    const p1 = pwdRef.current?.value    || '';
    const p2 = pwdConfRef.current?.value || '';
    if (p1.length < 8) { pwdRef.current?.focus(); setErrorMsg('Password must be at least 8 characters.'); return; }
    if (p1 !== p2)     { pwdConfRef.current?.focus(); setErrorMsg('Passwords do not match.'); return; }
    /* ✅ Save password BEFORE step unmounts from DOM */
    setSavedFields(prev => ({ ...prev, password: p1 }));
    goTo(2);
  }

  async function submitSignup(e) {
    e.preventDefault();
    setErrorMsg('');
    if (!termsRef.current?.checked) { setErrorMsg('Please agree to the Terms of Service.'); return; }

    /* ✅ Read from savedFields — refs are null on Step 3 (inputs unmounted) */
    const firstName  = savedFields.firstName;
    const lastName   = savedFields.lastName;
    const email      = savedFields.email;
    const password   = savedFields.password;
    const phone      = savedFields.phone;
    const nationality = savedFields.country;

    setSubmitting(true);
    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const res  = await fetch(apiUrl('/api/auth/signup'), {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, email, password, phone, nationality, tier, origin }),
      });
      const data = await res.json();
      if (!res.ok) { setErrorMsg(data.error || 'Registration failed.'); setSubmitting(false); return; }
      if (data.token) { try { localStorage.setItem('luxe_token', data.token); } catch {} }
      let returnUrl = '/';
      try { returnUrl = localStorage.getItem('luxe_return_url') || '/'; localStorage.removeItem('luxe_return_url'); } catch {}
      router.push(returnUrl);
    } catch {
      setErrorMsg('Connection error. Please try again.');
      setSubmitting(false);
    }
  }

  const score   = pwdScore(pwd);
  const visual  = STEP_VISUAL[displayStep];

  return (
    <>
      {/* ── All cinematic CSS (safe here: ssr:false via dynamic import) ── */}
      <style>{`
        /* ── Step form transitions ── */
        @keyframes suEnterFwd {
          from { opacity:0; transform:translate3d(72px,0,-120px) scale(.92); filter:blur(4px); }
          to   { opacity:1; transform:translate3d(0,0,0) scale(1); filter:blur(0); }
        }
        @keyframes suExitFwd {
          from { opacity:1; transform:translate3d(0,0,0) scale(1); filter:blur(0); }
          to   { opacity:0; transform:translate3d(-72px,0,-120px) scale(.92); filter:blur(4px); }
        }
        @keyframes suEnterBwd {
          from { opacity:0; transform:translate3d(-72px,0,-120px) scale(.92); filter:blur(4px); }
          to   { opacity:1; transform:translate3d(0,0,0) scale(1); filter:blur(0); }
        }
        @keyframes suExitBwd {
          from { opacity:1; transform:translate3d(0,0,0) scale(1); filter:blur(0); }
          to   { opacity:0; transform:translate3d(72px,0,-120px) scale(.92); filter:blur(4px); }
        }
        .su-enter-fwd { animation:suEnterFwd .52s cubic-bezier(.16,1,.3,1) forwards; }
        .su-enter-bwd { animation:suEnterBwd .52s cubic-bezier(.16,1,.3,1) forwards; }
        .su-exit-fwd  { animation:suExitFwd .32s cubic-bezier(.4,0,1,1) forwards; pointer-events:none; }
        .su-exit-bwd  { animation:suExitBwd .32s cubic-bezier(.4,0,1,1) forwards; pointer-events:none; }

        /* ── Right visual transitions ── */
        @keyframes suImgIn {
          from { opacity:0; transform:scale(1.14); filter:blur(8px) brightness(.4); }
          to   { opacity:1; transform:scale(1.06); filter:blur(0) brightness(1); }
        }
        @keyframes suVisTextIn {
          from { opacity:0; transform:translateY(28px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes suPerkIn {
          from { opacity:0; transform:translateX(-18px); }
          to   { opacity:1; transform:translateX(0); }
        }
        .su-img-anim   { animation:suImgIn .75s cubic-bezier(.16,1,.3,1) forwards; }
        .su-text-anim  { animation:suVisTextIn .55s cubic-bezier(.16,1,.3,1) .18s both; }
        .su-perk-anim  { opacity:0; animation:suPerkIn .45s cubic-bezier(.16,1,.3,1) both; }

        /* ── Progress tracker ── */
        .su-progress { display:flex; align-items:center; gap:0; margin-bottom:2.25rem; }
        .su-prog-dot {
          width:32px; height:32px; border-radius:50%; flex-shrink:0;
          border:1.5px solid rgba(201,169,110,.25);
          background:#0f0f14;
          display:flex; align-items:center; justify-content:center;
          font-size:.65rem; font-weight:700; color:rgba(240,236,228,.3);
          transition:all .4s cubic-bezier(.16,1,.3,1); position:relative; z-index:1;
        }
        .su-prog-dot.done {
          background:var(--gold,#c9a96e); border-color:var(--gold,#c9a96e);
          color:#0a0a0e; box-shadow:0 0 0 4px rgba(201,169,110,.15);
        }
        .su-prog-dot.active {
          border-color:var(--gold,#c9a96e); color:var(--gold,#c9a96e);
          box-shadow:0 0 0 6px rgba(201,169,110,.12), 0 0 20px rgba(201,169,110,.2);
          animation:suDotPulse 2.4s ease-in-out infinite;
        }
        @keyframes suDotPulse {
          0%,100%{ box-shadow:0 0 0 4px rgba(201,169,110,.12),0 0 20px rgba(201,169,110,.15); }
          50%    { box-shadow:0 0 0 8px rgba(201,169,110,.08),0 0 30px rgba(201,169,110,.25); }
        }
        .su-prog-line {
          flex:1; height:1px; position:relative; overflow:hidden; background:rgba(201,169,110,.1);
        }
        .su-prog-line-fill {
          position:absolute; inset:0; background:linear-gradient(90deg,var(--gold,#c9a96e),rgba(201,169,110,.4));
          transition:transform .55s cubic-bezier(.16,1,.3,1);
          transform-origin:left;
        }
        .su-prog-label {
          font-size:.6rem; letter-spacing:.12em; text-transform:uppercase;
          color:rgba(240,236,228,.35); margin-top:.45rem; font-weight:500;
        }
        .su-prog-dot-wrap { display:flex; flex-direction:column; align-items:center; }

        /* ── Step stage ── */
        .su-stage { perspective:900px; }
        .su-stage-inner { position:relative; }

        /* ── Visual panel extras ── */
        .su-visual-eye {
          font-size:.58rem; letter-spacing:.22em; text-transform:uppercase;
          color:var(--gold,#c9a96e); font-weight:700; margin-bottom:.6rem;
          display:flex; align-items:center; gap:.6rem;
        }
        .su-visual-eye::before {
          content:''; display:block; width:28px; height:1px;
          background:var(--gold,#c9a96e);
        }
        .su-visual-title {
          font-family:'Cormorant Garamond',serif;
          font-size:clamp(2.2rem,4vw,3rem); font-weight:300;
          line-height:1.1; color:#f0ece4; margin-bottom:.75rem;
          white-space:pre-line;
        }
        .su-visual-sub {
          font-size:.82rem; color:rgba(240,236,228,.45);
          line-height:1.75; max-width:340px; margin-bottom:2rem;
        }
        .su-perks { display:flex; flex-direction:column; gap:.85rem; }
        .su-perk {
          display:flex; align-items:center; gap:.9rem;
          padding:.7rem 1rem; border-radius:8px;
          background:rgba(201,169,110,.05); border:1px solid rgba(201,169,110,.1);
          backdrop-filter:blur(4px);
          transition:all .3s ease;
        }
        .su-perk:hover { background:rgba(201,169,110,.09); border-color:rgba(201,169,110,.2); }
        .su-perk-icon { font-size:1.1rem; flex-shrink:0; width:28px; text-align:center; }
        .su-perk-label { font-size:.78rem; color:rgba(240,236,228,.7); letter-spacing:.03em; }

        /* ── Error box ── */
        .su-error {
          background:rgba(220,50,50,.1); border:1px solid rgba(220,50,50,.3);
          border-radius:6px; padding:.7rem 1rem; margin-bottom:1rem;
          font-size:.82rem; color:#e05555;
          animation:suEnterFwd .3s ease;
        }

        /* ── Membership tier buttons ── */
        .su-tier-grid { display:grid; grid-template-columns:1fr 1fr; gap:.75rem; margin-bottom:1.5rem; }
        .su-tier-btn {
          padding:1.1rem 1rem; border-radius:10px; cursor:pointer;
          background:rgba(10,10,16,.6); border:1px solid rgba(201,169,110,.15);
          text-align:center; transition:all .3s cubic-bezier(.16,1,.3,1);
        }
        .su-tier-btn:hover { border-color:rgba(201,169,110,.35); background:rgba(201,169,110,.06); }
        .su-tier-btn.active {
          border-color:var(--gold,#c9a96e); background:rgba(201,169,110,.1);
          box-shadow:0 0 0 3px rgba(201,169,110,.12), 0 8px 24px rgba(201,169,110,.1);
        }
        .su-tier-name {
          font-family:'Cormorant Garamond',serif; font-size:1.2rem;
          color:#f0ece4; margin-bottom:.3rem;
        }
        .su-tier-desc { font-size:.7rem; color:rgba(240,236,228,.4); line-height:1.5; }
        .su-tier-btn.active .su-tier-name { color:var(--gold,#c9a96e); }
        .su-tier-btn.active .su-tier-desc { color:rgba(240,236,228,.6); }

        /* ── Submit success pulse ── */
        @keyframes suSubmitPulse {
          0%,100%{ box-shadow: 0 0 0 0 rgba(201,169,110,.4); }
          50%    { box-shadow: 0 0 0 12px rgba(201,169,110,0); }
        }
        .auth-btn:not(:disabled):active { animation:suSubmitPulse .3s ease; }

        /* ══════════════════════════════════════════════
           CUSTOM COUNTRY SELECT — fully dark-themed
           Replaces browser native <select> dropdown
        ══════════════════════════════════════════════ */
        .cs-wrap {
          position: relative;
          margin-bottom: 1.4rem;
        }

        /* The trigger button (looks like a text field) */
        .cs-trigger {
          width: 100%;
          background: rgba(255,255,255,.04);
          border: 1px solid rgba(255,255,255,.1);
          border-radius: 6px;
          padding: 1.35rem 2.8rem .65rem 1.1rem;
          font-family: 'Inter', sans-serif;
          font-size: .9rem;
          color: #f0ece4;
          text-align: left;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          outline: none;
          transition: border-color .3s, background .3s, box-shadow .3s;
        }
        .cs-trigger:hover {
          border-color: rgba(201,169,110,.25);
          background: rgba(201,169,110,.02);
        }
        .cs-trigger.open,
        .cs-trigger:focus {
          border-color: rgba(201,169,110,.55);
          background: rgba(201,169,110,.04);
          box-shadow: 0 0 0 3px rgba(201,169,110,.1);
        }

        /* Placeholder value span */
        .cs-val {
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          min-height: 1.2em;
          color: rgba(240,236,228,.9);
        }

        /* Chevron arrow */
        .cs-chevron {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          width: 16px; height: 16px;
          color: rgba(240,236,228,.35);
          transition: transform .28s cubic-bezier(.22,1,.36,1), color .2s;
          flex-shrink: 0;
          pointer-events: none;
        }
        .cs-trigger.open .cs-chevron {
          transform: translateY(-50%) rotate(180deg);
          color: var(--gold, #c9a96e);
        }

        /* Floating label */
        .cs-label {
          position: absolute;
          left: 1.1rem;
          top: 50%;
          transform: translateY(-50%);
          font-size: .84rem;
          color: rgba(240,236,228,.38);
          pointer-events: none;
          transition: all .25s cubic-bezier(.22,1,.36,1);
          z-index: 1;
        }
        .cs-label.floated {
          top: .55rem;
          transform: none;
          font-size: .58rem;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--gold, #c9a96e);
        }

        /* Dropdown list */
        @keyframes csDropIn {
          from { opacity:0; transform:translateY(-8px) scaleY(.95); }
          to   { opacity:1; transform:translateY(0) scaleY(1); }
        }
        .cs-dropdown {
          position: absolute;
          top: calc(100% + 6px);
          left: 0; right: 0;
          background: #13131c;
          border: 1px solid rgba(201,169,110,.22);
          border-radius: 8px;
          z-index: 9999;
          overflow: hidden;
          overflow-y: auto;
          max-height: 258px;
          box-shadow:
            0 24px 64px rgba(0,0,0,.75),
            0 0 0 1px rgba(201,169,110,.06),
            inset 0 1px 0 rgba(255,255,255,.04);
          transform-origin: top center;
          animation: csDropIn .22s cubic-bezier(.22,1,.36,1) forwards;
          list-style: none;
          padding: .3rem 0;
          margin: 0;
        }

        /* Custom scrollbar inside dropdown */
        .cs-dropdown::-webkit-scrollbar { width: 4px; }
        .cs-dropdown::-webkit-scrollbar-track { background: transparent; }
        .cs-dropdown::-webkit-scrollbar-thumb {
          background: rgba(201,169,110,.25);
          border-radius: 4px;
        }

        /* Each option */
        .cs-option {
          padding: .72rem 1.1rem .72rem 2rem;
          font-size: .85rem;
          color: rgba(240,236,228,.62);
          cursor: pointer;
          transition: background .15s, color .15s;
          border-bottom: 1px solid rgba(255,255,255,.03);
          position: relative;
          user-select: none;
        }
        .cs-option:last-child { border-bottom: none; }
        .cs-option:hover {
          background: rgba(201,169,110,.09);
          color: #f0ece4;
        }
        .cs-option.selected {
          background: rgba(201,169,110,.12);
          color: var(--gold, #c9a96e);
          font-weight: 500;
        }

        /* Checkmark for selected option */
        .cs-tick {
          position: absolute;
          left: .65rem;
          top: 50%;
          transform: translateY(-50%);
          font-size: .7rem;
          color: var(--gold, #c9a96e);
          line-height: 1;
        }

        /* ── Form panel scrollable on short screens ── */
        .auth-form-panel {
          overflow-y: auto;
          max-height: 100vh;
        }
        .auth-form-panel::-webkit-scrollbar { width: 4px; }
        .auth-form-panel::-webkit-scrollbar-track { background: transparent; }
        .auth-form-panel::-webkit-scrollbar-thumb {
          background: rgba(201,169,110,.15);
          border-radius: 4px;
        }
      `}</style>

      <div className="auth-wrap signup-layout">

        {/* ── LEFT: Form Panel ── */}
        <div className="auth-form-panel">
          <div className="auth-form-inner">
            <div className="auth-panel-eyebrow">New Membership</div>
            <h1 className="auth-panel-title">Create your account</h1>
            <p className="auth-panel-sub">Already a member? <Link href="/login">Sign in ›</Link></p>

            {/* ── Animated Progress Tracker ── */}
            <div className="su-progress">
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', flex: i < 2 ? 1 : 0 }}>
                  <div className="su-prog-dot-wrap">
                    <div className={`su-prog-dot${step === i ? ' active' : ''}${step > i ? ' done' : ''}`}>
                      {step > i ? '✓' : i + 1}
                    </div>
                    <div className="su-prog-label">
                      {['Details', 'Security', 'Tier'][i]}
                    </div>
                  </div>
                  {i < 2 && (
                    <div className="su-prog-line" style={{ marginBottom: '1.2rem' }}>
                      <div className="su-prog-line-fill"
                        style={{ transform: `scaleX(${step > i ? 1 : 0})` }} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* ── Error message ── */}
            {errorMsg && <div className="su-error">{errorMsg}</div>}

            {/* ── Step Stage (cinematic transitions) ── */}
            <div className="su-stage">
              <form onSubmit={submitSignup} noValidate>
                <div className={`su-stage-inner ${exitClass || animClass}`}>

                  {/* STEP 1 — Personal Details */}
                  {displayStep === 0 && (
                    <div>
                      <div className="auth-step-label" style={{ marginBottom: '1.5rem' }}>
                        Personal <span style={{ color: 'var(--gold,#c9a96e)' }}>Details</span>
                      </div>
                      <div className="auth-field-row">
                        <div className="auth-field">
                          <input ref={firstNameRef} type="text" name="firstName" placeholder=" " autoComplete="given-name" />
                          <label>First name</label>
                        </div>
                        <div className="auth-field">
                          <input ref={lastNameRef} type="text" name="lastName" placeholder=" " autoComplete="family-name" />
                          <label>Last name</label>
                        </div>
                      </div>
                      <div className="auth-field">
                        <input ref={emailRef} type="email" name="email" placeholder=" " autoComplete="email" />
                        <label>Email address</label>
                      </div>
                      <div className="auth-field">
                        <input ref={phoneRef} type="tel" name="phone" placeholder=" " autoComplete="tel" />
                        <label>Phone number (optional)</label>
                      </div>
                      <button type="button" className="auth-btn" onClick={next1} disabled={transitioning}>
                        Continue ›
                      </button>
                      <div className="auth-form-footer" style={{ marginTop: '1.25rem' }}>
                        Already a member? <Link href="/login">Sign in</Link>
                      </div>
                    </div>
                  )}

                  {/* STEP 2 — Security */}
                  {displayStep === 1 && (
                    <div>
                      <div className="auth-step-label" style={{ marginBottom: '1.5rem' }}>
                        Secure <span style={{ color: 'var(--gold,#c9a96e)' }}>Your Account</span>
                      </div>
                      <div className="auth-field">
                        <div className="auth-field-wrap">
                          <input ref={pwdRef} type={showPwd ? 'text' : 'password'} name="password"
                            placeholder=" " autoComplete="new-password"
                            style={{ paddingRight: '3rem' }} value={pwd} onChange={e => setPwd(e.target.value)} />
                          <label>Create password</label>
                          <button type="button" className="auth-pwd-toggle" onClick={() => setShowPwd(v => !v)}>
                            {showPwd
                              ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                              : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                            }
                          </button>
                        </div>
                        <div className="pwd-strength">
                          {[0,1,2,3].map(i => <div key={i} className={`pwd-bar${i < score ? ' ' + LEVELS[score] : ''}`} />)}
                        </div>
                        {pwd.length > 0 && (
                          <div className="pwd-strength-lbl" style={{ color: COLORS[score] }}>{LABELS[score]}</div>
                        )}
                      </div>
                      <div className="auth-field">
                        <div className="auth-field-wrap">
                          <input ref={pwdConfRef} type="password" name="passwordConfirm"
                            placeholder=" " autoComplete="new-password" style={{ paddingRight: '3rem' }} />
                          <label>Confirm password</label>
                        </div>
                      </div>
                      <div className="auth-nav-btns">
                        <button type="button" className="auth-btn-ghost" onClick={() => goTo(0)} disabled={transitioning}>‹ Back</button>
                        <button type="button" className="auth-btn" onClick={next2} disabled={transitioning}>Continue ›</button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3 — Membership Tier */}
                  {displayStep === 2 && (
                    <div>
                      <div className="auth-step-label" style={{ marginBottom: '1.5rem' }}>
                        Membership <span style={{ color: 'var(--gold,#c9a96e)' }}>Tier</span>
                      </div>
                      <div className="su-tier-grid">
                        {[
                          { id: 'elite',     name: 'Elite',     desc: 'Full curated listings & 24/7 concierge access' },
                          { id: 'signature', name: 'Signature', desc: 'Off-market properties & investment advisory' },
                        ].map(t => (
                          <button key={t.id} type="button"
                            className={`su-tier-btn${tier === t.id ? ' active' : ''}`}
                            onClick={() => setTier(t.id)}>
                            <div className="su-tier-name">{t.name}</div>
                            <div className="su-tier-desc">{t.desc}</div>
                          </button>
                        ))}
                      </div>
                      <CountrySelect
                        value={savedFields.country}
                        onChange={val => setSavedFields(prev => ({ ...prev, country: val }))}
                      />
                      <label className="auth-terms-label">
                        <input ref={termsRef} type="checkbox" name="terms" />
                        I agree to Luxe Estate&apos;s{' '}
                        <a href="#">Terms of Service</a>,{' '}
                        <a href="#">Privacy Policy</a> and consent to curated property communications.
                      </label>
                      <div className="auth-nav-btns">
                        <button type="button" className="auth-btn-ghost" onClick={() => goTo(1)} disabled={transitioning}>‹ Back</button>
                        <button type="submit" className="auth-btn" disabled={submitting || transitioning}
                          style={submitting ? { opacity: 0.6 } : {}}>
                          {submitting ? 'Creating your account…' : 'Create Account ›'}
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              </form>
            </div>

          </div>
        </div>

        {/* ── RIGHT: Cinematic Visual Panel ── */}
        <div className="auth-visual" style={{ position: 'relative', overflow: 'hidden' }}>
          {/* Background image — re-keyed to trigger animation on step change */}
          <div key={`img-${visualKey}`} className="auth-visual-img su-img-anim"
            style={{ backgroundImage: `url('${visual.img}')` }} />
          <div className="auth-visual-overlay" />

          <div className="auth-visual-content">
            <Link href="/" className="auth-logo">LUXE <span>Estate</span></Link>

            {/* Re-keyed content triggers text animations */}
            <div key={`content-${visualKey}`} style={{ marginTop: 'auto' }}>
              <div className="su-visual-eye su-text-anim">{visual.eye}</div>
              <h2 className="su-visual-title su-text-anim"
                style={{ animationDelay: '.1s' }}>{visual.title}</h2>
              <p className="su-visual-sub su-text-anim"
                style={{ animationDelay: '.2s' }}>{visual.sub}</p>

              <div className="su-perks">
                {visual.perks.map((p, i) => (
                  <div key={i} className="su-perk su-perk-anim"
                    style={{ animationDelay: (0.28 + i * 0.09) + 's' }}>
                    <span className="su-perk-icon">{p.icon}</span>
                    <span className="su-perk-label">{p.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
