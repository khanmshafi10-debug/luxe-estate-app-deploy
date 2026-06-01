'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../hooks/useAuth';

/* All CSS lives in /public/luxury.css — no inline styles here = no hydration errors */

const PAGE_META = {
  '/properties':  { icon: '🏛', title: 'Exclusive Estates',       sub: 'Browse 2,400+ verified luxury properties across 48 countries — private islands, penthouses and mountain chalets.' },
  '/experiences': { icon: '✨', title: 'Curated Experiences',      sub: 'Access private helicopter tours, superyacht charters, Michelin-starred dining and bespoke wellness — exclusively for members.' },
  '/investment':  { icon: '📈', title: 'Investment Intelligence',  sub: 'Off-market assets, yield projections and $12B+ advisory intelligence reserved for our private client network.' },
  '/concierge':   { icon: '🎩', title: 'Personal Concierge',       sub: 'Your dedicated 24/7 concierge — anticipating needs, arranging the extraordinary. Available to members only.' },
};

const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  left:             ((7 + i * 4.3) % 97) + '%',
  width:            (2 + (i % 4)) + 'px',
  height:           (2 + (i % 4)) + 'px',
  opacity:          0.15 + (i % 5) * 0.12,
  animationDelay:   (i * 0.38) + 's',
  animationDuration:(5 + (i % 6)) + 's',
  bottom:           '-10px',
}));

export default function AuthGuard({ children }) {
  const { isLoggedIn, loading } = useAuth();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  const meta = PAGE_META[pathname] || {
    icon: '🔒',
    title: 'Members Only',
    sub: 'This content is exclusively available to Luxe Estate members.',
  };

  useEffect(() => {
    setMounted(true);
    if (!loading && !isLoggedIn) {
      try { localStorage.setItem('luxe_return_url', pathname); } catch {}
    }
  }, [loading, isLoggedIn, pathname]);

  /* Server render & pre-mount: show spinner (safe, no conditional content) */
  if (!mounted || loading) {
    return (
      <div className="ag-loading">
        <div className="ag-spinner" />
      </div>
    );
  }

  /* Logged in: render the page normally */
  if (isLoggedIn) return <>{children}</>;

  /* ── Cinematic lock screen (CSS in luxury.css, no inline <style>) ── */
  return (
    <div className="ag-root">
      <div className="ag-aura" />

      {PARTICLES.map((s, i) => (
        <div key={i} className="ag-particle" style={s} />
      ))}

      <div className="ag-panel">
        <div className="ag-corner-tl" />
        <div className="ag-corner-tr" />
        <div className="ag-corner-bl" />
        <div className="ag-corner-br" />

        <div className="ag-icon-ring">{meta.icon}</div>
        <div className="ag-eyebrow">Luxe Estate · Members Only</div>
        <h2 className="ag-title">{meta.title}</h2>
        <div className="ag-line" />
        <p className="ag-sub">{meta.sub}</p>

        <div className="ag-btns">
          <Link href="/login" className="ag-btn-gold">Sign In</Link>
          <Link href="/signup" className="ag-btn-outline">Join Free</Link>
        </div>

        <Link href="/" className="ag-back">← Back to Home</Link>
      </div>
    </div>
  );
}
