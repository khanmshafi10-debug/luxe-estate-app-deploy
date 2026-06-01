'use client';

import { useState } from 'react';

const PROPS = [
  { id: 'p1', title: 'The Glass Edge',     loc: 'Amalfi Coast, Italy',     price: 4500,  type: 'Villa',            img: '/pic/1.jpg',     beds: 5,  baths: 6,  rating: 4.98 },
  { id: 'p2', title: 'Nocturne Estate',    loc: 'Joshua Tree, California', price: 3200,  type: 'Estate',           img: '/pic/2.jpg',     beds: 4,  baths: 4,  rating: 4.95 },
  { id: 'p3', title: 'Shadow Palm Mansion',loc: 'Bali, Indonesia',         price: 2800,  type: 'Villa',            img: '/pic/3.jpg',     beds: 6,  baths: 7,  rating: 4.99 },
  { id: 'p4', title: 'The Obsidian',       loc: 'Manhattan, New York',     price: 5500,  type: 'Penthouse',        img: '/pic/back4.jpg', beds: 3,  baths: 4,  rating: 4.92 },
  { id: 'p5', title: 'Ironwood Chalet',    loc: 'Zermatt, Switzerland',    price: 6000,  type: 'Mountain Retreat', img: '/pic/5.jpg',     beds: 7,  baths: 8,  rating: 5.0  },
  { id: 'p6', title: 'Isla Umbra',         loc: 'Exuma, Bahamas',          price: 15000, type: 'Private Island',   img: '/pic/Aerial_view_of_luxury_villa_202605212225.jpeg', beds: 10, baths: 12, rating: 4.97 },
];

const TABS = [
  'All',
  'Villa',
  'Penthouse',
  'Estate',
  'Private Island',
  'Mountain Retreat',
];

const TAB_LABELS = {
  All: 'All',
  Villa: 'Villas',
  Penthouse: 'Penthouses',
  Estate: 'Estates',
  'Private Island': 'Private Islands',
  'Mountain Retreat': 'Mountain Retreats',
};

function planBtnHoverIn(e) {
  e.currentTarget.style.background = 'rgba(201,169,110,.1)';
}
function planBtnHoverOut(e) {
  e.currentTarget.style.background = 'transparent';
}

function PropCard({ p }) {
  const isP4 = p.id === 'p4';
  return (
    <a
      href="/properties"
      className="prop-card"
      style={{ textDecoration: 'none' }}
      data-reveal="up"
    >
      <div className="prop-card-img">
        <img src={p.img} alt={p.title} loading="lazy" />
        <div className="prop-badge">{p.type}</div>
      </div>
      <div className="prop-card-body">
        <div className="prop-card-loc">{p.loc}</div>
        <div className="prop-card-name">{p.title}</div>
        <div className="prop-card-meta">
          <span className="prop-meta-item">🏠 {p.beds} Beds</span>
          <span className="prop-meta-item">🛏 {p.baths} Baths</span>
          <span className="prop-meta-item">★ {p.rating}</span>
        </div>
        <div className="prop-card-foot">
          <div className="prop-price">
            ${p.price.toLocaleString()}
            <sub>/night</sub>
          </div>
          <div style={{ display: 'flex', gap: '.5rem', alignItems: 'center' }}>
            {isP4 && (
              <span
                role="button"
                tabIndex={0}
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  window.location.href = '/floorplan';
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.stopPropagation();
                    window.location.href = '/floorplan';
                  }
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '.45em .9em',
                  fontSize: '.58rem',
                  border: '1px solid rgba(201,169,110,.35)',
                  borderRadius: '2px',
                  color: 'var(--gold)',
                  cursor: 'pointer',
                  letterSpacing: '.1em',
                  textTransform: 'uppercase',
                  transition: 'all .25s',
                  userSelect: 'none',
                }}
                onMouseEnter={planBtnHoverIn}
                onMouseLeave={planBtnHoverOut}
              >
                Plan &#8250;
              </span>
            )}
            <div
              className="btn-ghost"
              style={{ padding: '.5em 1.1em', fontSize: '.64rem' }}
            >
              View &#8594;
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}

export default function FeaturedProperties() {
  const [activeType, setActiveType] = useState('All');

  const list = activeType === 'All' ? PROPS : PROPS.filter((p) => p.type === activeType);

  return (
    <section className="section" data-bg="/pic/back 1.jpg">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow" data-reveal="fade">
              Curated Selection
            </div>
            <h2 className="section-title" data-reveal="up">
              Featured <em>Estates</em>
            </h2>
            <p className="section-lead" data-reveal="up" data-delay="1">
              Hand-picked by our global acquisition team. Every property vetted
              for absolute excellence.
            </p>
          </div>
          <div data-reveal="right">
            <a href="/properties" className="btn-outline">
              View All Properties &#8594;
            </a>
          </div>
        </div>

        <div className="filter-tabs" id="filter-tabs">
          {TABS.map((t) => (
            <button
              key={t}
              className={`filter-tab${activeType === t ? ' active' : ''}`}
              data-type={t}
              onClick={() => setActiveType(t)}
            >
              {TAB_LABELS[t]}
            </button>
          ))}
        </div>

        <div className="grid-3" id="prop-grid">
          {list.map((p) => (
            <PropCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
