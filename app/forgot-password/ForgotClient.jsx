'use client';

import { useState } from 'react';
import Link from 'next/link';
import { apiUrl } from '../lib/api';

export default function ForgotClient() {
  const [email, setEmail] = useState('');
  const [sent, setSent]   = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy]   = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError('');
    const clean = email.trim();
    if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setError('Please enter a valid email address.');
      return;
    }
    setBusy(true);
    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const res = await fetch(apiUrl('/api/auth/forgot-password'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: clean, origin }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setError(data.error || 'Something went wrong. Please try again.'); setBusy(false); return; }
      setSent(true);
    } catch {
      setError('Connection error. Please try again.');
      setBusy(false);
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
            <div className="auth-tagline-eyebrow">Account Recovery</div>
            <h2 className="auth-tagline-title">Regain<br /><em>Access</em></h2>
            <p className="auth-tagline-sub">
              Forgotten your password? It happens to the best of us. Enter your email
              and we&apos;ll send a secure link to set a new one — valid for one hour.
            </p>
          </div>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-inner">
          {!sent ? (
            <>
              <div className="auth-panel-eyebrow">Password Reset</div>
              <h1 className="auth-panel-title">Forgot your password?</h1>
              <p className="auth-panel-sub">
                Remembered it? <Link href="/login">Back to sign in ›</Link>
              </p>

              {error && (
                <div style={{ background: 'rgba(220,50,50,.12)', border: '1px solid rgba(220,50,50,.35)', borderRadius: '6px', padding: '.75rem 1rem', marginBottom: '1.25rem', fontSize: '.82rem', color: '#e05555' }}>
                  {error}
                </div>
              )}

              <form onSubmit={submit} noValidate>
                <div className="auth-field">
                  <div className="auth-field-wrap">
                    <input
                      type="email"
                      id="fpEmail"
                      placeholder=" "
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoFocus
                    />
                    <label htmlFor="fpEmail">Email address</label>
                  </div>
                </div>

                <button type="submit" className="auth-btn" disabled={busy} style={busy ? { opacity: 0.7, cursor: 'not-allowed' } : {}}>
                  {busy ? 'Sending link…' : 'Send Reset Link'}
                </button>
              </form>

              <div className="auth-form-footer">
                We&apos;ll only ever email a reset link to a registered account.
              </div>
            </>
          ) : (
            <>
              <div style={{ fontSize: '2.6rem', marginBottom: '1rem' }}>✉️</div>
              <div className="auth-panel-eyebrow">Check your inbox</div>
              <h1 className="auth-panel-title">Link on its way</h1>
              <p className="auth-panel-sub" style={{ lineHeight: 1.7 }}>
                If an account exists for <strong style={{ color: 'var(--gold,#c9a96e)' }}>{email.trim()}</strong>,
                we&apos;ve sent a secure password-reset link. It expires in <strong>1 hour</strong>.
              </p>
              <div style={{ background: 'rgba(201,169,110,.08)', border: '1px solid rgba(201,169,110,.25)', borderRadius: '8px', padding: '1rem 1.2rem', margin: '1.5rem 0', fontSize: '.82rem', color: 'rgba(240,236,228,.7)', lineHeight: 1.7 }}>
                💡 Don&apos;t see it? Check your <strong>Spam / Promotions</strong> folder, then mark it &ldquo;Not spam&rdquo;.
              </div>
              <button type="button" className="auth-btn" onClick={() => { setSent(false); setBusy(false); }} style={{ marginBottom: '1rem' }}>
                Use a different email
              </button>
              <div className="auth-form-footer">
                <Link href="/login">‹ Back to sign in</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
