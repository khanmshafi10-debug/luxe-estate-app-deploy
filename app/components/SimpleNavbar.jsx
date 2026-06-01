'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../hooks/useAuth';
import { useAdmin } from '../hooks/useAdmin';

export default function SimpleNavbar({ withBookTour = false }) {
  const [open, setOpen]     = useState(false);
  const [dropOpen, setDrop] = useState(false);
  const [clientReady, setClientReady] = useState(false);
  const { user, loading, logout } = useAuth();
  const { isAdmin } = useAdmin();

  useEffect(() => { setClientReady(true); }, []);

  const initials = user
    ? (user.firstName?.[0] || '') + (user.lastName?.[0] || user.firstName?.[1] || '')
    : '';

  return (
    <>
      <nav className="luxury-nav">
        <div className="nav-inner">
          <Link href="/" className="nav-logo">LUXE<span> ESTATE</span></Link>

          <ul className="nav-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/properties">Properties</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/experiences">Experiences</Link></li>
            <li><Link href="/investment">Investment</Link></li>
            <li><Link href="/concierge">Concierge</Link></li>
            <li><Link href="/journal">Journal</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>

          <div className="nav-cta">
            {clientReady && isAdmin && (
              <Link href="/admin" className="nav-book-tour" style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }} title="Admin Console">
                ⚙ Admin
              </Link>
            )}
            {withBookTour && (
              <Link href="/contact" className="nav-book-tour">
                Book a Tour
              </Link>
            )}

            {clientReady && !loading && (
              user ? (
                <div className="nav-user" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
                  <div className="nav-user-btn">
                    <div className="nav-user-avatar">{initials.toUpperCase()}</div>
                    <span className="nav-user-name">
                      {user.firstName}
                    </span>
                    <svg className="nav-user-caret" viewBox="0 0 10 6" fill="none">
                      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  {dropOpen && (
                    <div className="nav-user-dropdown">
                      <div className="nav-user-dropdown-header">
                        <div className="nav-user-dropdown-avatar-row">
                          <div className="nav-user-avatar" style={{ width:'40px',height:'40px',fontSize:'.85rem',flexShrink:0 }}>{initials.toUpperCase()}</div>
                          <div>
                            <div className="nav-user-dropdown-name">{user.firstName} {user.lastName}</div>
                            <div className="nav-user-dropdown-email">{user.email}</div>
                          </div>
                        </div>
                        <div className="nav-user-dropdown-badge">{user.tier?.toUpperCase() || 'ELITE'} MEMBER</div>
                      </div>
                      <Link href="/properties" className="nav-user-dropdown-item">
                        <span>🏠</span> Browse Properties
                      </Link>
                      <Link href="/concierge" className="nav-user-dropdown-item">
                        <span>🎩</span> My Concierge
                      </Link>
                      <Link href="/experiences" className="nav-user-dropdown-item">
                        <span>✨</span> Book Experiences
                      </Link>
                      <div className="nav-user-dropdown-divider" />
                      <button className="nav-user-dropdown-item nav-user-logout" onClick={logout}>
                        <span>↩</span> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link href="/login" className="nav-auth-link">Sign In</Link>
                  <Link href="/signup" className="nav-auth-join">Join Free</Link>
                </>
              )
            )}
          </div>

          <button className="nav-hamburger" aria-label="Menu" onClick={() => setOpen(v => !v)}>
            <span/><span/><span/>
          </button>
        </div>
      </nav>

      <div className={`nav-mobile${open ? ' open' : ''}`}>
        <div className="nav-mobile-links">
          <Link href="/">Home</Link>
          <Link href="/properties">Properties</Link>
          <Link href="/services">Services</Link>
          <Link href="/experiences">Experiences</Link>
          <Link href="/investment">Investment</Link>
          <Link href="/concierge">Concierge</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>

        {clientReady && !loading && (
          user ? (
            <div style={{ marginTop: '2rem', padding: '1.25rem', background: 'rgba(201,169,110,.06)', borderRadius: '8px', border: '1px solid rgba(201,169,110,.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', marginBottom: '1rem' }}>
                <div className="nav-user-avatar" style={{ width: '38px', height: '38px', fontSize: '.85rem' }}>{initials.toUpperCase()}</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>{user.firstName} {user.lastName}</div>
                  <div style={{ fontSize: '.65rem', color: 'var(--gold)', letterSpacing: '.1em', textTransform: 'uppercase' }}>{user.tier} Member</div>
                </div>
              </div>
              <button onClick={logout} style={{ width: '100%', padding: '.7em', background: 'transparent', border: '1px solid var(--glass-border)', borderRadius: '4px', color: 'var(--text-dim)', fontSize: '.7rem', letterSpacing: '.1em', cursor: 'pointer' }}>
                SIGN OUT
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '.75rem', marginTop: '2rem' }}>
              <Link href="/login" className="btn-ghost" style={{ flex: 1, textAlign: 'center', padding: '.75em 1em', fontSize: '.65rem' }}>Sign In</Link>
              <Link href="/signup" className="btn-gold" style={{ flex: 1, textAlign: 'center' }}>Join Free</Link>
            </div>
          )
        )}

        {withBookTour && (
          <Link href="/contact" className="btn-outline" style={{ marginTop: '.75rem', display: 'block', textAlign: 'center', padding: '.75em' }}>
            Book a Tour
          </Link>
        )}
      </div>
    </>
  );
}
