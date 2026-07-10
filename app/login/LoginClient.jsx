'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiUrl } from '../lib/api';

export default function LoginPage() {
  const router     = useRouter();
  const [showPwd, setShowPwd]       = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]           = useState('');
  const emailRef = useRef(null);
  const pwdRef   = useRef(null);

  /* Redirect already-logged-in users away */
  useEffect(() => {
    try {
      const token = localStorage.getItem('luxe_token');
      if (token) router.replace('/');
    } catch {}
  }, [router]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const email    = emailRef.current?.value?.trim() || '';
    const password = pwdRef.current?.value || '';
    if (!email || !password) { setError('Please enter your email and password.'); return; }

    setSubmitting(true);
    try {
      const res  = await fetch(apiUrl('/api/auth/login'), {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Invalid email or password.'); setSubmitting(false); return; }
      if (data.token) { try { localStorage.setItem('luxe_token', data.token); } catch {} }
      let returnUrl = '/';
      try {
        returnUrl = localStorage.getItem('luxe_return_url') || '/';
        localStorage.removeItem('luxe_return_url');
      } catch {}
      router.push(returnUrl);
    } catch {
      setError('Connection error. Please try again.');
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-visual">
        <div className="auth-visual-img" />
        <div className="auth-visual-overlay" />
        <div className="auth-visual-content">
          <Link href="/" className="auth-logo">LUXE <span>Estate</span></Link>
          <div className="auth-tagline">
            <div className="auth-tagline-eyebrow">Members Only</div>
            <h2 className="auth-tagline-title">Access the<br /><em>Extraordinary</em></h2>
            <p className="auth-tagline-sub">
              Your private portal to the world&apos;s most exclusive estates.
              Off-market listings, concierge services and bespoke investment
              opportunities — reserved for our distinguished members.
            </p>
            <div className="auth-stats">
              <div><div className="auth-stat-num">2,400+</div><div className="auth-stat-lbl">Exclusive Estates</div></div>
              <div><div className="auth-stat-num">48</div><div className="auth-stat-lbl">Countries</div></div>
              <div><div className="auth-stat-num">24/7</div><div className="auth-stat-lbl">Concierge</div></div>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-inner">
          <div className="auth-panel-eyebrow">Member Access</div>
          <h1 className="auth-panel-title">Welcome back</h1>
          <p className="auth-panel-sub">
            New to Luxe Estate?{' '}
            <Link href="/signup">Create your account ›</Link>
          </p>

          {error && (
            <div style={{ background: 'rgba(220,50,50,.12)', border: '1px solid rgba(220,50,50,.35)', borderRadius: '6px', padding: '.75rem 1rem', marginBottom: '1.25rem', fontSize: '.82rem', color: '#e05555' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate autoComplete="on">
            <div className="auth-field">
              <div className="auth-field-wrap">
                <input
                  ref={emailRef}
                  type="email"
                  name="email"
                  id="loginEmail"
                  placeholder=" "
                  autoComplete="email"
                />
                <label htmlFor="loginEmail">Email address</label>
              </div>
            </div>

            <div className="auth-field">
              <div className="auth-field-wrap">
                <input
                  ref={pwdRef}
                  type={showPwd ? 'text' : 'password'}
                  name="password"
                  id="loginPwd"
                  placeholder=" "
                  autoComplete="current-password"
                  style={{ paddingRight: '3rem' }}
                />
                <label htmlFor="loginPwd">Password</label>
                <button type="button" className="auth-pwd-toggle" onClick={() => setShowPwd(v => !v)} aria-label="Toggle password">
                  {showPwd
                    ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
            </div>

            <div className="auth-row">
              <label className="auth-check-label">
                <input type="checkbox" name="remember" /> Remember me
              </label>
              <Link href="/forgot-password" className="auth-forgot">Forgot password?</Link>
            </div>

            <button type="submit" className="auth-btn" disabled={submitting} style={submitting ? { opacity: 0.7, cursor: 'not-allowed' } : {}}>
              {submitting ? 'Signing in…' : 'Sign In to Your Account'}
            </button>
          </form>

          <div className="auth-form-footer">
            By signing in you agree to our <a href="#">Privacy Policy</a> &amp; <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </div>
  );
}
