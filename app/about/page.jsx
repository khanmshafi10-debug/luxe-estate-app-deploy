import Link from 'next/link';
import SimpleNavbar from '../components/SimpleNavbar';
import SimpleFooter from '../components/SimpleFooter';
import BackToTop from '../components/BackToTop';
import PageScripts from '../components/PageScripts';

const VALUES = [
  { icon: '🎯', title: 'Precision',          desc: 'Every detail, every interaction, every arrangement — executed with surgical precision. We do not approximate excellence.' },
  { icon: '🔒', title: 'Discretion',         desc: 'Absolute confidentiality is not a policy — it is a founding principle. Your privacy is sacred to us, without exception.' },
  { icon: '🌍', title: 'Global Intelligence', desc: '320 specialists across 48 countries provide localised expertise with a global perspective — your competitive advantage in every market.' },
  { icon: '⏰', title: 'Responsiveness',     desc: 'Extraordinary service knows no time zone. Our concierge team is available 24 hours a day, 365 days a year, without exception.' },
  { icon: '💎', title: 'Curation',           desc: 'We add fewer than 80 properties to our portfolio annually. Quality over quantity is not a strategy — it is our identity.' },
  { icon: '🤝', title: 'Partnership',        desc: 'We work with our clients for decades, not transactions. Your satisfaction is the metric by which we measure every success.' },
];

const TEAM = [
  { img: '/pic/muhammed-shafi.jpeg',     name: 'Muhammed Shafi',             role: 'Founder & Chief Executive',    bio: 'Former Goldman Sachs director who pivoted to luxury real estate after acquiring his first Amalfi estate in 2005.' },
  { img: '/pic/muhammed-usman.png',      name: 'Muhammed Usman',             role: 'Head of Global Acquisitions',  bio: "Oversees our portfolio of 2,400+ estates. Former Sotheby's International Realty partner with 22 years of experience." },
  { img: '/pic/rashaf-jamil-khan.jpeg',  name: 'Muhammed Rashaf Jamil Khan', role: 'Chief Architecture Officer',   bio: 'Award-winning architect whose bespoke development division has completed 180 private estates across 32 countries.' },
  { img: '/pic/muhammed-hassaan.jpeg',   name: 'Muhammed Hassaan',           role: 'Director of Global Concierge', bio: 'Leads our 120-strong concierge team. Previously Head of Guest Experience at Aman Resorts for a decade.' },
];

const TIMELINE = [
  { year: '2007', event: 'Luxe Estate founded in Florence. First portfolio of 12 Amalfi and Tuscan villas.' },
  { year: '2010', event: 'Expanded to 8 countries. First private island listing in the Caribbean. Global concierge team launched.' },
  { year: '2014', event: 'Investment Advisory division launched. Off-market portfolio reaches 400 properties across 20 countries.' },
  { year: '2018', event: 'Introduced AI-powered property matching. 1,000th verified estate added to portfolio.' },
  { year: '2022', event: 'Architecture & Development division established. Team grows to 280 global specialists.' },
  { year: '2025', event: '2,400+ properties. 48 countries. 320 specialists. Nexus AI Concierge launched globally.' },
];

const AWARDS = [
  { year: '2024', name: 'Best Global Luxury Platform — Forbes Real Estate Awards' },
  { year: '2024', name: 'Top Concierge Service — Condé Nast Traveler' },
  { year: '2023', name: 'Most Innovative Property Platform — Wallpaper* Design Awards' },
  { year: '2023', name: 'Best Investment Advisory — Financial Times Luxury Awards' },
  { year: '2022', name: 'Global Client Satisfaction Award — Elite Traveler' },
];

export const metadata = { title: 'About | LUXE ESTATE' };

export default function AboutPage() {
  return (
    <>
      <SimpleNavbar withBookTour />

      <div className="page-hero" style={{ minHeight: '70vh' }}>
        <div className="page-hero-bg parallax-bg" style={{ background: "url('/pic/2.jpg') center/cover" }}></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <div className="container">
            <div className="section-eyebrow" data-reveal="fade">Est. 2007</div>
            <h1
              style={{ fontSize: 'clamp(3rem,8vw,7.5rem)', fontFamily: 'var(--font-display)', fontWeight: 300, lineHeight: '.95', marginBottom: '1.5rem' }}
              data-typewrite
            >
              The Standard of <em>Exceptional</em>
            </h1>
            <p className="section-lead" data-reveal="up" data-delay="1">
              Eighteen years defining luxury. Across 48 countries. For the world&apos;s most discerning clients.
            </p>
          </div>
        </div>
      </div>

      <section className="section-sm" style={{ background: 'var(--dark-1)', borderBottom: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div className="grid-4">
            <div className="stat-item text-center" data-reveal="up">
              <span className="stat-num count-up" data-count="2400" data-suffix="+">2400+</span>
              <span className="stat-lbl">Verified Estates</span>
            </div>
            <div className="stat-item text-center" data-reveal="up" data-delay="1">
              <span className="stat-num count-up" data-count="48">48</span>
              <span className="stat-lbl">Countries</span>
            </div>
            <div className="stat-item text-center" data-reveal="up" data-delay="2">
              <span className="stat-num count-up" data-count="320">320</span>
              <span className="stat-lbl">Global Specialists</span>
            </div>
            <div className="stat-item text-center" data-reveal="up" data-delay="3">
              <span className="stat-num count-up" data-count="99" data-suffix="%">99%</span>
              <span className="stat-lbl">Client Satisfaction</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="mission-split">
            <div data-reveal="left">
              <div className="mission-img cinema-img">
                <img src="/pic/1.jpg" alt="Founder" />
              </div>
            </div>
            <div data-reveal="right">
              <div className="section-eyebrow">Our Philosophy</div>
              <h2 className="section-title">Not Excess —<br />But <em>Perfection</em></h2>
              <p style={{ marginBottom: '1.5rem' }}>
                Founded in 2007 by Muhammed Shafi, Luxe Estate was built on a singular conviction: true luxury is not
                about excess — it is about the absolute perfection of every detail. The weight of a door handle.
                The silence of a morning. The precision of a welcome.
              </p>
              <p style={{ marginBottom: '1.5rem' }}>
                From our origins curating a select portfolio of Italian coastal villas, we have grown into the world&apos;s
                most trusted luxury property platform — yet our philosophy has never changed.
              </p>
              <p style={{ marginBottom: '2.5rem' }}>
                We work with fewer than 400 clients globally. This is intentional. We do not seek scale. We seek mastery.
              </p>
              <div className="lux-divider"></div>
              <blockquote
                style={{
                  fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontStyle: 'italic',
                  color: 'var(--gold)', marginTop: '2rem', lineHeight: '1.4',
                }}
              >
                &ldquo;Perfection is not a standard. It is the only option.&rdquo;
                <footer
                  style={{
                    fontFamily: 'var(--font-body)', fontSize: '.72rem', fontStyle: 'normal',
                    color: 'var(--text-muted)', marginTop: '.75rem', letterSpacing: '.1em', textTransform: 'uppercase',
                  }}
                >
                  — Muhammed Shafi, Founder
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--dark-1)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" data-reveal="fade">What Guides Us</div>
            <h2 className="section-title" data-reveal="up">Our <em>Core Values</em></h2>
          </div>
          <div className="values-grid">
            {VALUES.map((v, i) => (
              <div
                key={i}
                className="value-card"
                data-reveal="up"
                {...(i % 3 !== 0 ? { 'data-delay': String(i % 3) } : {})}
              >
                <div className="value-icon">{v.icon}</div>
                <h3 className="value-title">{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="team">
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" data-reveal="fade">Senior Leadership</div>
            <h2 className="section-title" data-reveal="up">The People Behind <em>Excellence</em></h2>
          </div>
          <div className="team-grid">
            {TEAM.map((p, i) => (
              <div
                key={i}
                className="team-card"
                data-reveal="up"
                {...(i > 0 ? { 'data-delay': String(i) } : {})}
              >
                <div className="team-photo"><img src={p.img} alt={p.name} /></div>
                <div className="team-body">
                  <div className="team-name">{p.name}</div>
                  <div className="team-role">{p.role}</div>
                  <p className="team-bio">{p.bio}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link href="/contact" className="btn-outline">Join Our Team &#8594;</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--dark-1)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'start' }}>
            <div>
              <div className="section-eyebrow" data-reveal="fade">Our Journey</div>
              <h2 className="section-title" data-reveal="up">Eighteen Years of <em>Excellence</em></h2>
              <p data-reveal="up">
                From a single office in Florence to a global presence across 48 countries — each year defined by a commitment to going further for our clients.
              </p>
            </div>
            <div className="timeline" data-reveal="right">
              {TIMELINE.map((t, i) => (
                <div
                  key={i}
                  className="timeline-item"
                  {...(i === TIMELINE.length - 1 ? { style: { marginBottom: 0 } } : {})}
                >
                  <div className="timeline-dot"></div>
                  <div className="timeline-year">{t.year}</div>
                  <p className="timeline-event">{t.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" data-reveal="fade">Recognition</div>
            <h2 className="section-title" data-reveal="up">Industry <em>Awards</em></h2>
          </div>
          <div className="awards-grid">
            {AWARDS.map((a, i) => (
              <div
                key={i}
                className="award-item"
                data-reveal="up"
                {...(i > 0 ? { 'data-delay': String(i) } : {})}
              >
                <div className="award-year">{a.year}</div>
                <div className="award-name">{a.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ background: 'var(--dark-1)' }}>
        <div className="container">
          <div
            style={{
              background: 'var(--dark-2)', border: '1px solid var(--glass-border)',
              borderRadius: 'var(--r-lg)', padding: '5rem', textAlign: 'center',
              position: 'relative', overflow: 'hidden',
            }}
            data-reveal="scale"
          >
            <div
              style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse at center,rgba(201,169,110,.06) 0%,transparent 70%)',
                pointerEvents: 'none',
              }}
            ></div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 className="section-title">Begin Your <em>Journey</em> with Us</h2>
              <p style={{ color: 'var(--text-dim)', maxWidth: '480px', margin: '0 auto 2.5rem' }}>
                Speak with a senior advisor today. We&apos;d be honoured to welcome you to the Luxe Estate family.
              </p>
              <Link href="/contact" className="btn-gold">Schedule a Private Consultation &#8594;</Link>
            </div>
          </div>
        </div>
      </section>

      <SimpleFooter
        tagline="Est. 2007 · 48 Countries · 320 Specialists · One Standard: Excellence."
        columns={[
          { head: 'Company',  links: [{ href: '/about', label: 'About Us' }, { href: '/about', label: 'Leadership' }, { href: '/about', label: 'Careers' }, { href: '/contact', label: 'Press' }] },
          { head: 'Services', links: [{ href: '/services', label: 'All Services' }, { href: '/concierge', label: 'Concierge' }, { href: '/investment', label: 'Investment' }] },
          { head: 'Contact',  links: [{ href: '/contact', label: 'Get in Touch' }, { href: '/contact', label: 'Offices' }, { href: '/journal', label: 'Journal' }] },
        ]}
      />
      <BackToTop />
      <PageScripts />
    </>
  );
}