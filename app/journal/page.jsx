'use client';

import { useState } from 'react';
import Link from 'next/link';
import SimpleNavbar from '../components/SimpleNavbar';
import SimpleFooter from '../components/SimpleFooter';
import BackToTop from '../components/BackToTop';
import PageScripts from '../components/PageScripts';

const ARTICLES = [
  {
    cat: 'Design', date: 'April 2025', read: '9 min', author: 'Marcus Thorne',
    img: '/pic/1.jpg',
    title: 'The Rise of Invisible Architecture',
    excerpt: 'How modern estates are blending seamlessly into rugged landscapes, erasing the border between built form and nature.',
    body: `<p>The most extraordinary estates of the last decade share a paradox: they are simultaneously magnificent and almost unseen. Architects like John Pawson and Peter Zumthor have pioneered a philosophy of radical restraint — the idea that true luxury is not what you see, but what you feel when a space perfectly disappears into its landscape.</p><p style="margin-top:1.5rem">In Mallorca, the Finca de Miramar estate emerges from its hillside as if it were always there — its pale stone echoing the limestone cliffs, its pools reflecting the Mediterranean sky. The architect, a Pritzker laureate, spent three years studying the site before drawing a single line.</p><p style="margin-top:1.5rem">This is the new luxury: not the ostentatious display of wealth, but the profound quiet that comes from absolute design intelligence.</p>`,
  },
  {
    cat: 'Lifestyle', date: 'March 2025', read: '7 min', author: 'Sophia Laurent',
    img: '/pic/5.jpg',
    title: 'Curating the Ultimate Wine Cellar',
    excerpt: 'A guide to building an investment-grade collection in your villa — from First Growths to rare verticals.',
    body: `<p>A great wine cellar is not merely a collection — it is a biography. Every bottle tells a story of a vintage, a place, a decision made in good faith about the future. Building one with intention requires the same rigour we bring to any significant investment.</p><p style="margin-top:1.5rem">At Luxe Estate, we have facilitated the curation of over forty private wine libraries — from a 3,000-bottle château cave in Bordeaux to a 600-bottle humidity-controlled room in a Manhattan penthouse. Each begins with a conversation about identity, not just inventory.</p>`,
  },
  {
    cat: 'Architecture', date: 'February 2025', read: '11 min', author: 'Elias Vance',
    img: '/pic/4.jpg',
    title: "Billionaire's Row: The New Era",
    excerpt: 'Exploring the super-tall luxury penthouses redefining the skyline and the lives lived within them.',
    body: `<p>At 1,428 feet, 432 Park Avenue is the tallest residential building in the Western Hemisphere. From its upper floors, you see the curvature of the Earth. This is not metaphor. The horizon bends.</p><p style="margin-top:1.5rem">The super-tall is a new typology of home — one that its residents inhabit not just as shelter, but as a philosophical statement. To live above the cloud line is to have permanently redefined one's relationship with the city below.</p>`,
  },
  {
    cat: 'Investment', date: 'January 2025', read: '14 min', author: 'Marcus Thorne',
    img: '/pic/3.jpg',
    title: 'Global Property Markets: 2025 Outlook',
    excerpt: "Our annual analysis of the world's most compelling ultra-luxury real estate markets and where capital is flowing.",
    body: `<p>After a period of recalibration, the global ultra-luxury property market is entering a new phase — one defined not by speculation, but by genuine lifestyle demand from an expanding tier of ultra-high-net-worth individuals.</p><p style="margin-top:1.5rem">The critical shift: buyers are increasingly seeking properties that offer both lifestyle excellence and capital resilience. The era of pure trophy asset acquisition — disconnected from livability — appears to be concluding.</p>`,
  },
  {
    cat: 'Travel', date: 'December 2024', read: '8 min', author: 'Elena Rostova',
    img: '/pic/Aerial_view_of_luxury_villa_202605212225.jpeg',
    title: 'The Art of the Private Island',
    excerpt: 'What separates a great private island from the merely expensive — and how to choose the right one for your vision.',
    body: `<p>There are approximately 180,000 islands on Earth. Fewer than 6,000 are privately owned. Of those, perhaps 200 could genuinely be described as extraordinary. The market for private islands is, in the truest sense, a rarefied one.</p><p style="margin-top:1.5rem">Our island advisory team has facilitated over thirty private island acquisitions across the Caribbean, Indian Ocean, Mediterranean, and South Pacific. In every case, the critical variables were not size or price — they were accessibility, weather patterns, marine ecology, and infrastructure.</p>`,
  },
  {
    cat: 'Wellness', date: 'November 2024', read: '6 min', author: 'Elena Rostova',
    img: '/pic/Ultra-luxury_living_room_interior,_high_202605212226.jpeg',
    title: 'Designing the Perfect Home Spa',
    excerpt: "From hot spring plunge pools to cryotherapy chambers — how the world's finest estates are integrating wellness.",
    body: `<p>The home spa has evolved from a simple steam room into a complete wellness ecosystem. The most sophisticated estates now incorporate thermal circuits, cryotherapy chambers, halotherapy salt rooms, infrared saunas, and dedicated meditation pavilions as standard features.</p><p style="margin-top:1.5rem">At Luxe Estate, our Interior Curation division has partnered with leading wellness architects to develop what we call the Total Wellness Environment — a holistic approach that considers acoustics, air quality, biophilic design, and lighting in perfect conjunction.</p>`,
  },
];

const CATEGORIES = ['All', 'Design', 'Lifestyle', 'Architecture', 'Investment', 'Travel', 'Wellness'];

export default function JournalPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleArticles, setVisibleArticles] = useState(6);
  const [openIdx, setOpenIdx] = useState(null);

  const filtered = activeCategory === 'All' ? ARTICLES : ARTICLES.filter((a) => a.cat === activeCategory);
  const visible = filtered.slice(0, visibleArticles);

  function subscribeJournal(e) {
    e.preventDefault();
    if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
      window.showToast('You are now on the private list. Welcome.');
    } else alert('You are now on the private list. Welcome.');
    e.target.reset();
  }

  return (
    <>
      <SimpleNavbar />

      <div className="page-hero" style={{ minHeight: '50vh' }}>
        <div className="page-hero-bg parallax-bg" style={{ background: "url('/pic/1.jpg') center/cover" }}></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <div className="container">
            <div className="section-eyebrow" data-reveal="fade">Intelligence &amp; Inspiration</div>
            <h1
              style={{ fontSize: 'clamp(3.5rem,9vw,8rem)', fontFamily: 'var(--font-display)', fontWeight: 300, lineHeight: '.95' }}
              data-typewrite
            >
              The <em>Journal</em>
            </h1>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="featured-article" data-reveal="scale" onClick={() => setOpenIdx(0)}>
            <img src={ARTICLES[0].img} alt="Featured" />
            <div className="featured-article-overlay"></div>
            <div className="featured-article-body">
              <div className="article-cat">✦ Featured · Design</div>
              <h2 className="article-title">The Rise of Invisible Architecture</h2>
              <p className="article-excerpt">
                How modern estates are blending seamlessly into rugged landscapes, erasing the border between built form and nature — and why the world&apos;s most discerning buyers are paying a premium for invisibility.
              </p>
              <div className="article-meta">By Marcus Thorne · April 2025 · 9 min read</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cat-filters" id="cat-filters">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={`cat-btn${activeCategory === c ? ' active' : ''}`}
                data-cat={c}
                onClick={() => { setActiveCategory(c); setVisibleArticles(6); }}
              >
                {c === 'All' ? 'All Articles' : c}
              </button>
            ))}
          </div>

          <div className="article-grid" id="article-grid">
            {visible.map((a, i) => {
              const idx = ARTICLES.indexOf(a);
              return (
                <div
                  key={idx}
                  className="article-card"
                  data-reveal="up"
                  data-delay={String(i % 3)}
                  onClick={() => setOpenIdx(idx)}
                >
                  <div className="article-card-img">
                    <img src={a.img} alt={a.title} loading="lazy" />
                  </div>
                  <div className="article-card-body">
                    <div className="article-cat">{a.cat}</div>
                    <h3 className="article-card-title">{a.title}</h3>
                    <p className="article-card-excerpt">{a.excerpt}</p>
                    <div className="article-card-footer">
                      <span>{a.date} · {a.read} read</span>
                      <span className="read-more">Read &#8594;</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {visible.length < filtered.length && (
            <div className="text-center mt-5">
              <button className="btn-outline" onClick={() => setVisibleArticles((v) => v + 3)}>
                Load More Articles
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section-sm" style={{ background: 'var(--dark-1)' }}>
        <div className="container">
          <div className="journal-nl" data-reveal="up">
            <div className="journal-nl-text">
              <div className="section-eyebrow" style={{ marginBottom: '1rem' }}>Private Intelligence</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '.75rem' }}>
                The <em>Private List</em>
              </h3>
              <p style={{ color: 'var(--text-dim)', fontSize: '.875rem', maxWidth: '320px' }}>
                Receive exclusive market intelligence, off-market property alerts, and curated articles — before the public.
              </p>
            </div>
            <form className="journal-nl-form" onSubmit={subscribeJournal}>
              <input type="email" className="lux-input" placeholder="Your email address" required style={{ flex: 1 }} />
              <button className="btn-gold" type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </section>

      {openIdx !== null && (
        <div
          className="article-modal-overlay open"
          id="article-modal-overlay"
          onClick={(e) => { if (e.target === e.currentTarget) setOpenIdx(null); }}
        >
          <div className="article-modal" id="article-modal">
            <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '1rem 1rem 0' }}>
              <button className="article-close" onClick={() => setOpenIdx(null)}>×</button>
            </div>
            <div className="article-modal-img">
              <img src={ARTICLES[openIdx].img} alt={ARTICLES[openIdx].title} />
            </div>
            <div className="article-modal-body">
              <div className="article-cat">
                {ARTICLES[openIdx].cat} · {ARTICLES[openIdx].date} · {ARTICLES[openIdx].read} read
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', margin: '1rem 0 .5rem', lineHeight: 1.1 }}>
                {ARTICLES[openIdx].title}
              </h2>
              <p style={{ fontSize: '.8rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                By {ARTICLES[openIdx].author}
              </p>
              <div className="lux-divider"></div>
              <div style={{ marginTop: '2rem' }} dangerouslySetInnerHTML={{ __html: ARTICLES[openIdx].body }} />
              <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '1rem' }}>
                <button className="btn-outline" onClick={() => setOpenIdx(null)} style={{ padding: '.65em 1.5em' }}>
                  &#8592; Back to Journal
                </button>
                <Link href="/contact" className="btn-gold" style={{ padding: '.65em 1.5em' }}>
                  Speak to an Advisor &#8594;
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <SimpleFooter
        tagline="Insight and inspiration for extraordinary lives."
        columns={[
          { head: 'Categories', links: [{ href: '/journal', label: 'Design' }, { href: '/journal', label: 'Lifestyle' }, { href: '/journal', label: 'Investment' }, { href: '/journal', label: 'Travel' }] },
          { head: 'Services',   links: [{ href: '/services', label: 'All Services' }, { href: '/concierge', label: 'Concierge' }, { href: '/investment', label: 'Investment' }] },
          { head: 'Company',    links: [{ href: '/about', label: 'About' }, { href: '/contact', label: 'Contact' }, { href: '/properties', label: 'Properties' }] },
        ]}
      />
      <BackToTop />
      <PageScripts />
    </>
  );
}
