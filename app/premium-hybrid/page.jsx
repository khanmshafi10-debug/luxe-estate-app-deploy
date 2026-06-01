'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const WORDS = ['Elegant.', 'Fast.', 'Modern.', 'Premium.'];
const GALLERY = [
  { id: 1, type: 'nature',   url: '/pic/1.jpg' },
  { id: 2, type: 'tech',     url: '/pic/2.jpg' },
  { id: 3, type: 'abstract', url: '/pic/3.jpg' },
  { id: 4, type: 'nature',   url: '/pic/4.jpg' },
  { id: 5, type: 'tech',     url: '/pic/4.jpg' },
  { id: 6, type: 'abstract', url: '/pic/5.jpg' },
];
const FILTERS = ['all', 'nature', 'tech', 'abstract'];

export default function PremiumHybridPage() {
  const [typed, setTyped] = useState('');
  const [filter, setFilter] = useState('all');
  const [liked, setLiked] = useState({});
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    let i = 0, j = 0, deleting = false, t = null;
    function step() {
      const word = WORDS[i];
      if (deleting) {
        setTyped(word.substring(0, j - 1));
        j--;
      } else {
        setTyped(word.substring(0, j + 1));
        j++;
      }
      let speed = deleting ? 50 : 100;
      if (!deleting && j === word.length) { speed = 2000; deleting = true; }
      else if (deleting && j === 0) { deleting = false; i = (i + 1) % WORDS.length; speed = 500; }
      t = setTimeout(step, speed);
    }
    step();
    return () => clearTimeout(t);
  }, []);

  const filtered = filter === 'all' ? GALLERY : GALLERY.filter((g) => g.type === filter);

  function openLightbox(idx) {
    setLightboxIdx(idx);
  }
  function closeLightbox() { setLightboxIdx(null); }
  function prevImg() {
    setLightboxIdx((i) => (i > 0 ? i - 1 : filtered.length - 1));
  }
  function nextImg() {
    setLightboxIdx((i) => (i < filtered.length - 1 ? i + 1 : 0));
  }

  return (
    <div className="ph-root">
      <Link
        href="/"
        style={{
          position: 'fixed',
          top: 22, left: 22,
          color: 'rgba(255,255,255,.55)',
          fontSize: '.65rem',
          letterSpacing: '.18em',
          textTransform: 'uppercase',
          textDecoration: 'none',
          zIndex: 100,
        }}
      >
        ← Home
      </Link>

      <section className="ph-hero">
        <div>
          <h1>
            We Build <br />
            <span className="ph-typing">{typed}</span>
          </h1>
          <p>Elevate your digital presence with premium, immersive experiences.</p>
        </div>
      </section>

      <section className="ph-section">
        <div className="ph-stats-grid">
          <div className="ph-glass-card ph-stat-card">
            <div className="ph-stat-num">1500+</div>
            <p>Global Clients</p>
          </div>
          <div className="ph-glass-card ph-stat-card">
            <div className="ph-stat-num">320+</div>
            <p>Projects Delivered</p>
          </div>
          <div className="ph-glass-card ph-stat-card">
            <div className="ph-stat-num">99%</div>
            <p>Satisfaction</p>
          </div>
        </div>
      </section>

      <section className="ph-section">
        <h2 style={{ textAlign: 'center', marginBottom: 20, fontSize: '2rem' }}>Curated Gallery</h2>
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`ph-filter-btn${filter === f ? ' active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="ph-gallery-grid">
          {filtered.map((img, idx) => (
            <div key={img.id} className="ph-gallery-item">
              <img src={img.url} alt={img.type} onClick={() => openLightbox(idx)} />
              <button
                className={`ph-like-btn${liked[img.id] ? ' liked' : ''}`}
                onClick={() => setLiked((s) => ({ ...s, [img.id]: !s[img.id] }))}
              >
                {liked[img.id] ? '❤' : '🤍'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {lightboxIdx !== null && (
        <div className="ph-lightbox" onClick={(e) => { if (e.target === e.currentTarget) closeLightbox(); }}>
          <button className="ph-lb-close" onClick={closeLightbox}>×</button>
          <button className="ph-lb-nav ph-lb-prev" onClick={prevImg}>‹</button>
          <img src={filtered[lightboxIdx].url} alt="Fullscreen" />
          <button className="ph-lb-nav ph-lb-next" onClick={nextImg}>›</button>
        </div>
      )}
    </div>
  );
}
