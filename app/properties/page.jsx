'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import SimpleNavbar from '../components/SimpleNavbar';
import { useAuth } from '../hooks/useAuth';
import { useAdmin, adminFetch } from '../hooks/useAdmin';
import SimpleFooter from '../components/SimpleFooter';
import BackToTop from '../components/BackToTop';
import PageScripts from '../components/PageScripts';
import PropertyEditor from '../components/PropertyEditor';

/* Fallback catalogue — only used if the database/API is unreachable, so the page is never empty */
const FALLBACK_PROPS = [
  { id: 'p1',  title: 'The Glass Edge',          loc: 'Amalfi Coast, Italy',         price: 4500,  type: 'Villa',            img: '/pic/1.jpg', beds: 5,  baths: 6,  sqft: 6200,  rating: 4.98, tag: 'Sea View',     desc: 'A striking modern masterpiece suspended over the Tyrrhenian Sea.' },
  { id: 'p2',  title: 'Nocturne Estate',         loc: 'Joshua Tree, California',     price: 3200,  type: 'Estate',           img: '/pic/2.jpg', beds: 4,  baths: 4,  sqft: 4800,  rating: 4.95, tag: 'Desert',       desc: 'Minimalist concrete forms meet the vast desert sky.' },
  { id: 'p3',  title: 'Shadow Palm Mansion',     loc: 'Bali, Indonesia',             price: 2800,  type: 'Mansion',          img: '/pic/3.jpg', beds: 6,  baths: 7,  sqft: 8400,  rating: 4.99, tag: 'Jungle',       desc: 'Concealed within ancient jungle canopy above a private beach.' },
  { id: 'p4',  title: 'The Obsidian Penthouse',  loc: 'Manhattan, New York',         price: 5500,  type: 'Penthouse',        img: '/pic/Modern_luxury_penthouse_interior,_floor-to-ceiling_202605212229.jpeg', beds: 3,  baths: 4,  sqft: 3900,  rating: 4.92, tag: 'City',         desc: 'Eighty stories above the city, wrapped in dark metal and glass.' },
  { id: 'p5',  title: 'Ironwood Chalet',         loc: 'Zermatt, Switzerland',        price: 6000,  type: 'Mountain Retreat', img: '/pic/5.jpg', beds: 7,  baths: 8,  sqft: 9100,  rating: 5.0,  tag: 'Ski-in/out',   desc: 'A commanding presence in the snow. Ski-in, ski-out perfection.' },
  { id: 'p6',  title: 'Isla Umbra',              loc: 'Exuma, Bahamas',              price: 15000, type: 'Private Island',   img: '/pic/Aerial_view_of_luxury_villa_202605212225.jpeg', beds: 10, baths: 12, sqft: 14000, rating: 4.97, tag: 'Island',       desc: 'An entire private island shrouded in exclusivity.' },
  { id: 'p7',  title: 'Versailles Sur Mer',       loc: "Côte d'Azur, France",         price: 9800,  type: 'Villa',            img: '/pic/Luxury_real_estate_exterior_at_202605212227.jpeg', beds: 8,  baths: 9,  sqft: 11200, rating: 4.96, tag: 'Riviera',      desc: 'Baroque grandeur meets contemporary luxury on the French Riviera.' },
  { id: 'p8',  title: 'The Arctic Lodge',        loc: 'Tromsø, Norway',              price: 4200,  type: 'Mountain Retreat', img: '/pic/back 7.jpeg', beds: 5,  baths: 5,  sqft: 5800,  rating: 4.93, tag: 'Aurora',       desc: 'Watch the Northern Lights from your heated glass suite.' },
  { id: 'p9',  title: 'Miramare Palace',         loc: 'Positano, Italy',             price: 7500,  type: 'Estate',           img: '/pic/Ultra-luxury_living_room_interior,_high_202605212226.jpeg', beds: 9,  baths: 10, sqft: 12000, rating: 4.98, tag: 'Clifftop',     desc: 'A Renaissance palazzo above the most photographed coastline in the world.' },
  { id: 'p10', title: 'The Sakura House',         loc: 'Kyoto, Japan',                price: 3800,  type: 'Villa',            img: '/pic/back4.jpg', beds: 4,  baths: 4,  sqft: 4200,  rating: 4.91, tag: 'Zen',          desc: 'A masterwork of wabi-sabi philosophy — imperfect, serene, unforgettable.' },
  { id: 'p11', title: 'Patagonia Wild',           loc: 'Torres del Paine, Chile',     price: 5200,  type: 'Mountain Retreat', img: '/pic/4.jpg', beds: 6,  baths: 6,  sqft: 7200,  rating: 4.94, tag: 'Wild',         desc: 'An untamed landscape. An exquisite lodge. The edge of the world.' },
  { id: 'p12', title: 'Overwater Sanctum',        loc: 'Bora Bora, French Polynesia', price: 8900,  type: 'Villa',            img: '/pic/back 1.jpg', beds: 3,  baths: 4,  sqft: 3600,  rating: 5.0,  tag: 'Overwater',    desc: "Rise each morning directly above the world's clearest lagoon." },
].map((p) => ({ ...p, _id: p.id, planKey: p.id }));

const TYPES = ['All', 'Villa', 'Penthouse', 'Estate', 'Private Island', 'Mountain Retreat', 'Mansion'];
const AMENITIES = ['Pool', 'Helipad', 'Yacht Dock', 'Chef', 'Spa', 'Gym', 'Cinema', 'Sauna'];

const toast = (s) => {
  if (typeof window !== 'undefined' && typeof window.showToast === 'function') window.showToast(s);
  else alert(s);
};

export default function PropertiesPage() {
  const { isLoggedIn } = useAuth();
  const { isAdmin } = useAdmin();

  /* ── property data (from database) ── */
  const [allProps, setAllProps] = useState(FALLBACK_PROPS);
  const [loadingProps, setLoadingProps] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  /* ── admin editor modal ── */
  const [editing, setEditing] = useState(null); // null | {} (new) | property (edit)

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/properties')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (data?.properties?.length) setAllProps(data.properties);
        else setAllProps(FALLBACK_PROPS);
      })
      .catch(() => { if (!cancelled) setAllProps(FALLBACK_PROPS); })
      .finally(() => { if (!cancelled) setLoadingProps(false); });
    return () => { cancelled = true; };
  }, [refreshKey]);

  /* ── filters ── */
  const [searchLoc, setSearchLoc] = useState('');
  const [searchType, setSearchType] = useState('All');
  const [searchBeds, setSearchBeds] = useState(0);
  const [ptype, setPtype] = useState('All');
  const [beds, setBeds] = useState(0);
  const [rating, setRating] = useState(0);
  const [price, setPrice] = useState(20000);
  const [amenitiesSel, setAmenitiesSel] = useState({});
  const [sort, setSort] = useState('rating');
  const [view, setView] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(6);

  const selectedAmenities = Object.keys(amenitiesSel).filter((a) => amenitiesSel[a]);

  const filtered = allProps.filter((p) =>
    (ptype === 'All' || p.type === ptype) &&
    (p.beds || 0) >= beds &&
    (p.rating || 0) >= rating &&
    (p.price || 0) <= price &&
    (!searchLoc || (p.loc || '').toLowerCase().includes(searchLoc.toLowerCase())) &&
    (searchType === 'All' || p.type === searchType) &&
    (p.beds || 0) >= searchBeds &&
    (selectedAmenities.length === 0 || selectedAmenities.every((sa) =>
      (p.amenities || []).some((pa) => String(pa).toLowerCase().includes(sa.toLowerCase()))
    ))
  );

  const sorted = [...filtered].sort((a, b) =>
    sort === 'price-asc' ? a.price - b.price :
    sort === 'price-desc' ? b.price - a.price :
    b.rating - a.rating
  );

  /* Admins (and members) see the full catalogue; guests get a teaser */
  const canSeeAll = isLoggedIn || isAdmin;
  const visible = sorted.slice(0, visibleCount);
  const pct = filtered.length > 0 ? Math.min(100, (visibleCount / filtered.length) * 100) : 0;

  function applySearch() {
    setVisibleCount(6);
    toast('Found ' + filtered.length + ' properties');
  }

  function clearFilters() {
    setPtype('All'); setBeds(0); setRating(0); setPrice(20000);
    setSearchLoc(''); setSearchType('All'); setSearchBeds(0);
    setAmenitiesSel({}); setVisibleCount(6);
  }

  function toggleAmenity(a) {
    setVisibleCount(6);
    setAmenitiesSel((s) => ({ ...s, [a]: !s[a] }));
  }

  /* ── admin delete ── */
  async function deleteProperty(p) {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    try {
      const res = await adminFetch(`/api/properties/${p._id}`, { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { toast(data.error || 'Delete failed'); return; }
      toast(`"${p.title}" deleted.`);
      refresh();
    } catch {
      toast('Connection error while deleting.');
    }
  }

  /* admin reveal cards immediately (no scroll-reveal needed for async data) */
  const AdminCardButtons = ({ p }) => (
    <div className="admin-card-actions" onClick={(e) => e.stopPropagation()}>
      <button className="admin-mini-btn edit" title="Edit property" onClick={() => setEditing(p)}>✎ Edit</button>
      <button className="admin-mini-btn del" title="Delete property" onClick={() => deleteProperty(p)}>🗑 Delete</button>
    </div>
  );

  return (
    <>
      <SimpleNavbar withBookTour />

      <style>{`
        .admin-bar {
          display:flex; align-items:center; justify-content:space-between; gap:1rem;
          flex-wrap:wrap; padding:1rem 1.25rem; margin-bottom:1.5rem; border-radius:12px;
          background:linear-gradient(135deg,rgba(201,169,110,.12),rgba(201,169,110,.03));
          border:1px solid rgba(201,169,110,.35);
        }
        .admin-bar-left { display:flex; align-items:center; gap:.7rem; }
        .admin-badge {
          font-size:.6rem; letter-spacing:.18em; text-transform:uppercase; font-weight:700;
          color:#0a0a0e; background:var(--gold,#c9a96e); padding:.3rem .6rem; border-radius:5px;
        }
        .admin-bar-text { font-size:.82rem; color:rgba(240,236,228,.75); }
        .admin-add-btn {
          display:inline-flex; align-items:center; gap:.5rem; cursor:pointer;
          background:var(--gold,#c9a96e); color:#0a0a0e; font-weight:700; font-size:.8rem;
          letter-spacing:.04em; border:none; border-radius:7px; padding:.7rem 1.3rem;
          transition:transform .15s, box-shadow .2s;
        }
        .admin-add-btn:hover { transform:translateY(-1px); box-shadow:0 8px 22px rgba(201,169,110,.3); }
        .admin-card-actions {
          position:absolute; top:10px; left:10px; right:10px; display:flex; gap:.5rem; z-index:5;
        }
        .prop-card-img { position:relative; }
        .admin-mini-btn {
          flex:1; cursor:pointer; font-size:.66rem; font-weight:700; letter-spacing:.03em;
          padding:.45rem .6rem; border-radius:6px; border:1px solid transparent;
          backdrop-filter:blur(6px); transition:all .18s;
        }
        .admin-mini-btn.edit { background:rgba(10,10,16,.82); color:var(--gold,#c9a96e); border-color:rgba(201,169,110,.5); }
        .admin-mini-btn.edit:hover { background:var(--gold,#c9a96e); color:#0a0a0e; }
        .admin-mini-btn.del { background:rgba(40,10,10,.82); color:#ff8d8d; border-color:rgba(224,85,85,.5); }
        .admin-mini-btn.del:hover { background:#e05555; color:#fff; }
        .admin-list-actions { display:flex; gap:.5rem; }
      `}</style>

      <div className="prop-hero">
        <div className="prop-hero-bg"><div className="parallax-bg"></div></div>
        <div className="prop-hero-overlay"></div>
        <div className="prop-hero-content" style={{ width: '100%' }}>
          <div className="container">
            <div className="section-eyebrow" data-reveal="fade">2,400+ Verified Estates</div>
            <h1
              className="hero-title"
              style={{ fontSize: 'clamp(3rem,7vw,6.5rem)', marginBottom: '1rem' }}
              data-typewrite
            >
              Find Your <em>Perfect</em> Estate
            </h1>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="search-bar" data-reveal="up">
            <div className="search-field">
              <label className="lux-label">Location</label>
              <input
                type="text"
                className="lux-input"
                placeholder="Amalfi, Bali, New York..."
                id="loc-input"
                value={searchLoc}
                onChange={(e) => setSearchLoc(e.target.value)}
              />
            </div>
            <div className="search-field" style={{ minWidth: '140px' }}>
              <label className="lux-label">Type</label>
              <select className="lux-input" value={searchType} onChange={(e) => setSearchType(e.target.value)}>
                {TYPES.map((t) => <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>)}
              </select>
            </div>
            <div className="search-field" style={{ minWidth: '120px' }}>
              <label className="lux-label">Bedrooms</label>
              <select className="lux-input" value={searchBeds} onChange={(e) => setSearchBeds(parseInt(e.target.value))}>
                <option value="0">Any</option>
                <option value="3">3+</option>
                <option value="5">5+</option>
                <option value="8">8+</option>
              </select>
            </div>
            <button className="btn-gold" onClick={applySearch}>Search Estates</button>
          </div>

          {/* ── Admin toolbar (only visible to signed-in admin) ── */}
          {isAdmin && (
            <div className="admin-bar" style={{ marginTop: '2rem' }}>
              <div className="admin-bar-left">
                <span className="admin-badge">Admin</span>
                <span className="admin-bar-text">
                  You have full control — add, edit or remove any property. Changes appear instantly.
                </span>
              </div>
              <button className="admin-add-btn" onClick={() => setEditing({})}>＋ Add Property</button>
            </div>
          )}

          <div className="listings-layout" style={{ marginTop: isAdmin ? '1.5rem' : '4rem' }}>
            <aside className="filter-sidebar">
              <div className="filter-panel">
                <div className="filter-section-title">Property Type</div>
                <div className="filter-options">
                  {TYPES.map((t) => (
                    <label key={t} className="filter-opt">
                      <input
                        type="radio"
                        name="ptype"
                        value={t}
                        checked={ptype === t}
                        onChange={() => { setPtype(t); setVisibleCount(6); }}
                      />{' '}
                      {t === 'All' ? 'All Types' : t}
                    </label>
                  ))}
                </div>
              </div>

              <div className="filter-panel">
                <div className="filter-section-title">Price Per Night</div>
                <div className="price-range">
                  <input
                    type="range"
                    min="1000"
                    max="20000"
                    step="500"
                    value={price}
                    onChange={(e) => { setPrice(parseFloat(e.target.value)); setVisibleCount(6); }}
                  />
                  <div className="price-labels">
                    <span>$1,000</span>
                    <span>{price >= 20000 ? '$20,000+' : '$' + price.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="filter-panel">
                <div className="filter-section-title">Bedrooms</div>
                <div className="filter-options">
                  {[
                    { v: 0, label: 'Any' },
                    { v: 3, label: '3+ Bedrooms' },
                    { v: 5, label: '5+ Bedrooms' },
                    { v: 8, label: '8+ Bedrooms' },
                  ].map((b) => (
                    <label key={b.v} className="filter-opt">
                      <input
                        type="radio"
                        name="beds"
                        value={b.v}
                        checked={beds === b.v}
                        onChange={() => { setBeds(b.v); setVisibleCount(6); }}
                      />{' '}
                      {b.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="filter-panel">
                <div className="filter-section-title">Amenities</div>
                <div className="amenity-grid">
                  {AMENITIES.map((a) => (
                    <div
                      key={a}
                      className={`amenity-chip${amenitiesSel[a] ? ' selected' : ''}`}
                      onClick={() => toggleAmenity(a)}
                    >
                      {a}
                    </div>
                  ))}
                </div>
              </div>

              <div className="filter-panel">
                <div className="filter-section-title">Guest Rating</div>
                <div className="filter-options">
                  {[
                    { v: 0,    label: 'Any Rating' },
                    { v: 4.5,  label: '★ 4.5 & Above' },
                    { v: 4.8,  label: '★ 4.8 & Above' },
                    { v: 5.0,  label: '★ Perfect 5.0' },
                  ].map((r) => (
                    <label key={r.v} className="filter-opt">
                      <input
                        type="radio"
                        name="rating"
                        value={r.v}
                        checked={rating === r.v}
                        onChange={() => { setRating(r.v); setVisibleCount(6); }}
                      />{' '}
                      {r.label}
                    </label>
                  ))}
                </div>
              </div>

              <button className="btn-ghost w-100" onClick={clearFilters} style={{ justifyContent: 'center' }}>
                Clear All Filters
              </button>
            </aside>

            <div>
              <div className="sort-bar">
                <div className="results-count">
                  Showing <strong>{filtered.length}</strong> properties
                  {loadingProps && <span style={{ color: 'var(--text-muted)', marginLeft: '.5rem' }}>· loading…</span>}
                </div>
                <div className="sort-controls">
                  <select
                    className="lux-input"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    style={{ width: 'auto', padding: '.5em 1em' }}
                  >
                    <option value="rating">Top Rated</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                  <div className="view-toggle">
                    <button
                      className={`view-btn${view === 'grid' ? ' active' : ''}`}
                      onClick={() => setView('grid')}
                      title="Grid view"
                    >
                      ⊞
                    </button>
                    <button
                      className={`view-btn${view === 'list' ? ' active' : ''}`}
                      onClick={() => setView('list')}
                      title="List view"
                    >
                      ☰
                    </button>
                  </div>
                </div>
              </div>

              {view === 'grid' ? (
                <div className="grid-auto">
                  {(canSeeAll ? visible : visible.slice(0, 3)).map((p) => (
                    <div key={p._id} className="prop-card">
                      <div className="prop-card-img">
                        {isAdmin && <AdminCardButtons p={p} />}
                        <img src={p.img} alt={p.title} loading="lazy" />
                        <div className="prop-badge">{p.type}</div>
                      </div>
                      <div className="prop-card-body">
                        <div className="prop-card-loc">{p.loc}</div>
                        <div className="prop-card-name">{p.title}</div>
                        <div className="prop-card-meta">
                          <span className="prop-meta-item">🛏 {p.beds}</span>
                          <span className="prop-meta-item">🚿 {p.baths}</span>
                          <span className="prop-meta-item">📐 {(p.sqft || 0).toLocaleString()} ft²</span>
                          <span className="prop-meta-item">★ {p.rating}</span>
                        </div>
                        <div className="prop-card-foot">
                          <div className="prop-price">${(p.price || 0).toLocaleString()}<sub>/night</sub></div>
                          <div style={{ display:'flex', gap:'.4rem' }}>
                            {p.planKey && (
                              <Link
                                href={`/floorplan/${p.planKey}`}
                                className="btn-ghost"
                                style={{ padding: '.5em .9em', fontSize: '.64rem' }}
                              >
                                📐 Plan
                              </Link>
                            )}
                            <button
                              className="btn-ghost"
                              style={{ padding: '.5em 1em', fontSize: '.64rem' }}
                              onClick={() => toast(`Viewing ${p.title} — contact us to book.`)}
                            >
                              View
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {/* ── Teaser unlock banner for guests (hidden for admins/members) ── */}
                  {!canSeeAll && (
                    <>
                      {sorted.slice(3, 6).map((p) => (
                        <div key={p._id + '-blur'} className="prop-blurred-card">
                          <img src={p.img} alt="" />
                          <div className="prop-blurred-overlay">
                            <div className="prop-blurred-lock">🔒</div>
                            <div className="prop-blurred-label">Members Only</div>
                          </div>
                        </div>
                      ))}

                      <div className="prop-unlock">
                        <div className="prop-unlock-icon">🏛</div>
                        <div className="prop-unlock-count">
                          {Math.max(0, filtered.length - 3)}+ More Exclusive Properties
                        </div>
                        <div className="prop-unlock-sub">
                          Sign in to access our full collection of luxury estates worldwide
                        </div>
                        <div className="prop-unlock-btns">
                          <Link href="/login" className="btn-gold">Sign In to Unlock All</Link>
                          <Link href="/signup" className="btn-outline">Join Free</Link>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div>
                  {(canSeeAll ? visible : visible.slice(0, 3)).map((p) => (
                    <div key={p._id} className="prop-list-item">
                      <div className="prop-list-img" style={{ position: 'relative' }}>
                        {isAdmin && <AdminCardButtons p={p} />}
                        <img src={p.img} alt={p.title} loading="lazy" />
                      </div>
                      <div className="prop-list-body">
                        <div>
                          <div className="prop-list-tags">
                            <span className="badge badge-gold">{p.type}</span>
                            {p.tag && <span className="badge badge-green">{p.tag}</span>}
                          </div>
                          <div className="prop-card-loc">{p.loc}</div>
                          <div className="prop-card-name" style={{ fontSize: '1.7rem', marginBottom: '.75rem' }}>{p.title}</div>
                          <p style={{ fontSize: '.875rem', color: 'var(--text-dim)', marginBottom: '1rem' }}>{p.desc}</p>
                          <div className="prop-card-meta">
                            <span className="prop-meta-item">🛏 {p.beds} Beds</span>
                            <span className="prop-meta-item">🚿 {p.baths} Baths</span>
                            <span className="prop-meta-item">📐 {(p.sqft || 0).toLocaleString()} ft²</span>
                            <span className="prop-meta-item">★ {p.rating}</span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1.25rem', borderTop: '1px solid var(--glass-border)' }}>
                          <div className="prop-price">${(p.price || 0).toLocaleString()}<sub>/night</sub></div>
                          <div style={{ display: 'flex', gap: '.75rem' }}>
                            {isAdmin ? (
                              <div className="admin-list-actions">
                                <button className="btn-ghost" style={{ padding: '.6em 1.2em', fontSize: '.65rem' }} onClick={() => setEditing(p)}>✎ Edit</button>
                                <button className="btn-ghost" style={{ padding: '.6em 1.2em', fontSize: '.65rem', color: '#ff8d8d', borderColor: 'rgba(224,85,85,.5)' }} onClick={() => deleteProperty(p)}>🗑 Delete</button>
                              </div>
                            ) : (
                              <>
                                {p.planKey && (
                                  <Link
                                    href={`/floorplan/${p.planKey}`}
                                    className="btn-ghost"
                                    style={{ padding: '.6em 1.2em', fontSize: '.65rem' }}
                                  >
                                    📐 Floor Plan
                                  </Link>
                                )}
                                <button
                                  className="btn-ghost"
                                  style={{ padding: '.6em 1.2em', fontSize: '.65rem' }}
                                  onClick={() => toast('Added to wishlist!')}
                                >
                                  ♡ Save
                                </button>
                                {isLoggedIn ? (
                                  <button
                                    className="btn-gold"
                                    style={{ padding: '.6em 1.4em', fontSize: '.65rem' }}
                                    onClick={() => toast(`Enquiry sent for ${p.title} — we will contact you shortly.`)}
                                  >
                                    Enquire
                                  </button>
                                ) : (
                                  <Link href="/login" className="btn-outline" style={{ padding: '.6em 1.4em', fontSize: '.65rem' }}>
                                    Sign In to Enquire
                                  </Link>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {canSeeAll && filtered.length > visibleCount && (
                <div className="load-more-wrap">
                  <div className="progress-line">
                    <div className="progress-fill" style={{ width: pct + '%' }}></div>
                  </div>
                  <button
                    className="btn-outline"
                    onClick={() => setVisibleCount((c) => Math.min(c + 3, filtered.length))}
                  >
                    Load More Estates
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Admin property editor modal ── */}
      {editing && (
        <PropertyEditor
          property={editing._id ? editing : null}
          onClose={() => setEditing(null)}
          onSaved={() => { setEditing(null); refresh(); }}
          toast={toast}
        />
      )}

      <SimpleFooter
        tagline="The world's most exclusive luxury real estate platform. Absolute discretion guaranteed."
        columns={[
          { head: 'Properties', links: [{ href: '/properties', label: 'All Properties' }, { href: '/properties', label: 'Villas' }, { href: '/properties', label: 'Penthouses' }, { href: '/properties', label: 'Islands' }] },
          { head: 'Services',   links: [{ href: '/services', label: 'All Services' }, { href: '/concierge', label: 'Concierge' }, { href: '/investment', label: 'Investment' }] },
          { head: 'Company',    links: [{ href: '/about', label: 'About' }, { href: '/journal', label: 'Journal' }, { href: '/contact', label: 'Contact' }] },
        ]}
      />
      <BackToTop />
      <PageScripts />
    </>
  );
}
