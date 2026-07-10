'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiUrl } from '../lib/api';

/* password strength (same scale as signup) */
function pwdScore(v) {
  let s = 0;
  if (v.length >= 8) s++;
  if (/[A-Z]/.test(v)) s++;
  if (/[0-9]/.test(v)) s++;
  if (/[^A-Za-z0-9]/.test(v)) s++;
  return s;
}
const LABELS = ['', 'Weak', 'Fair', 'Strong', 'Very strong'];
const COLORS = ['', '#e74c3c', '#f39c12', '#27ae60', '#27ae60'];

export default function ResetClient() {
  const router = useRouter();
  const [token, setToken]     = useState(null); // null = reading, '' = missing
  const [pwd, setPwd]         = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError]     = useState('');
  const [busy, setBusy]       = useState(false);
  const [done, setDone]       = useState(false);

  /* Read the token from the URL once mounted (avoids useSearchParams Suspense rules) */
  useEffect(() => {
    try {
      const t = new URLSearchParams(window.location.search).get('token') || '';
      setToken(t);
    } catch { setToken(''); }
  }, []);

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (pwd.length < 8)    { setError('Password must be at least 8 characters.'); return; }
    if (pwd !== confirm)   { setError('Passwords do not match.'); return; }

    setBusy(true);
    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const res = await fetch(apiUrl('/api/auth/reset-password'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password: pwd, origin }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setError(data.error || 'Could not reset your password.'); setBusy(false); return; }
      if (data.token) { try { localStorage.setItem('luxe_token', data.token); } catch {} }
      setDone(true);
      setTimeout(() => router.push('/'), 2200);
    } catch {
      setError('Connection error. Please try again.');
      setBusy(false);
    }
  }

  const score = pwdScore(pwd);

  return (
    <div className="auth-wrap">
      <div className="auth-visual">
        <div className="auth-visual-img" />
        <div className="auth-visual-overlay" />
        <div className="auth-visual-content">
          <Link href="/" className="auth-logo">LUXE <span>Estate</span></Link>
          <div className="auth-tagline">
            <div className="auth-tagline-eyebrow">Secure Reset</div>
            <h2 className="auth-tagline-title">Choose a<br /><em>New Password</em></h2>
            <p className="auth-tagline-sub">
              Your security is paramount. Pick a strong password — ideally with a mix of
              upper and lower case letters, numbers and a symbol.
            </p>
          </div>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-inner">
          {/* No token in the link */}
          {token === '' ? (
            <>
              <div style={{ fontSize: '2.6rem', marginBottom: '1rem' }}>⚠️</div>
              <div className="auth-panel-eyebrow">Invalid link</div>
              <h1 className="auth-panel-title">Reset link missing</h1>
              <p className="auth-panel-sub" style={{ lineHeight: 1.7 }}>
                This page needs a valid reset link. Please request a new one.
              </p>
              <Link href="/forgot-password" className="auth-btn" style={{ display: 'inline-block', textAlign: 'center', textDecoration: 'none', marginTop: '1rem' }}>
                Request a new link
              </Link>
            </>
          ) : done ? (
            <>
              <div style={{ fontSize: '2.6rem', marginBottom: '1rem' }}>✅</div>
              <div className="auth-panel-eyebrow">All set</div>
              <h1 className="auth-panel-title">Password updated</h1>
              <p className="auth-panel-sub" style={{ lineHeight: 1.7 }}>
                Your password has been changed and a confirmation has been emailed to you.
                Signing you in…
              </p>
            </>
          ) : (
            <>
              <div className="auth-panel-eyebrow">Password Reset</div>
              <h1 className="auth-panel-title">Set a new password</h1>
              <p className="auth-panel-sub">
                Almost done — choose a new password for your account.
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
                      type={showPwd ? 'text' : 'password'}
                      id="rpPwd"
                      placeholder=" "
                      autoComplete="new-password"
                      style={{ paddingRight: '3rem' }}
                      value={pwd}
                      onChange={(e) => setPwd(e.target.value)}
                      autoFocus
                    />
                    <label htmlFor="rpPwd">New password</label>
                    <button type="button" className="auth-pwd-toggle" onClick={() => setShowPwd(v => !v)} aria-label="Toggle password">
                      {showPwd
                        ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                        : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                      }
                    </button>
                  </div>
                  {pwd.length > 0 && (
                    <div style={{ fontSize: '.72rem', marginTop: '.4rem', color: COLORS[score] }}>{LABELS[score]}</div>
                  )}
                </div>

                <div className="auth-field">
                  <div className="auth-field-wrap">
                    <input
                      type="password"
                      id="rpConfirm"
                      placeholder=" "
                      autoComplete="new-password"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                    />
                    <label htmlFor="rpConfirm">Confirm new password</label>
                  </div>
                </div>

                <button type="submit" className="auth-btn" disabled={busy || token === null} style={(busy || token === null) ? { opacity: 0.7, cursor: 'not-allowed' } : {}}>
                  {busy ? 'Updating…' : 'Update Password'}
                </button>
              </form>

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
