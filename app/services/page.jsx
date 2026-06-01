import Link from 'next/link';
import SimpleNavbar from '../components/SimpleNavbar';
import SimpleFooter from '../components/SimpleFooter';
import BackToTop from '../components/BackToTop';
import PageScripts from '../components/PageScripts';

const BIG_CARDS = [
  {
    img: '/pic/2.jpg', alt: 'Property Management', num: '01',
    eyebrow: 'Estate Division', title: 'Property Management',
    desc: 'Complete oversight of your estate — from meticulous maintenance schedules and full-time staffing to 24/7 security and seasonal preparation. Your home is immaculate the moment you arrive.',
    badges: ['Maintenance', 'Staffing', 'Security', 'Reporting'],
    cta: { href: '/contact', label: 'Enquire' }, rtl: false,
  },
  {
    img: '/pic/Aerial_view_of_luxury_villa_202605212225.jpeg', alt: 'Investment Advisory', num: '02',
    eyebrow: 'Capital Markets', title: 'Investment Advisory',
    desc: 'Access off-market ultra-luxury assets before they reach the public. Our analysts provide deep market intelligence, yield projections, and portfolio strategy for capital preservation and growth.',
    badges: ['Off-Market', 'Yield Analysis', 'Portfolio'],
    cta: { href: '/investment', label: 'View Advisory' }, rtl: true,
  },
  {
    img: '/pic/Ultra-luxury_living_room_interior,_high_202605212226.jpeg', alt: 'Interior Curation', num: '03',
    eyebrow: 'Design Division', title: 'Interior Curation',
    desc: "Partnering with the world's most renowned designers to source rare materials, commission bespoke furniture, and install museum-grade art collections tailored to your singular vision.",
    badges: ['Bespoke Design', 'Art Acquisition', 'Material Sourcing'],
    cta: { href: '/contact', label: 'Begin Design Journey' }, rtl: false, id: 'interior',
  },
];

const SERVICES = [
  { img: '/pic/5.jpg', alt: 'Concierge',   icon: '🎩', title: 'Personal Concierge',      desc: 'Your dedicated concierge is available 24/7 — anticipating needs, arranging the extraordinary, and ensuring every moment exceeds expectation.', link: '/concierge',  cta: 'Learn More' },
  { img: '/pic/1.jpg', alt: 'Private Jet', icon: '✈️', title: 'Private Aviation',         desc: 'Global fleet access including light jets, heavy jets, and ultra-long-range aircraft. Door-to-door coordination with your accommodation arrivals.', link: '/contact',   cta: 'Charter a Jet' },
  { img: '/pic/Luxury_real_estate_exterior_at_202605212227.jpeg', alt: 'Yacht', icon: '⚓', title: 'Superyacht Charter', desc: 'Access to a global fleet of 150ft+ superyachts, fully crewed and provisioned. Mediterranean, Caribbean, or wherever your course is set.', link: '/experiences', cta: 'Charter a Yacht' },
  { img: '/pic/Modern_luxury_penthouse_interior,_floor-to-ceiling_202605212229.jpeg', alt: 'Legal', icon: '⚖️', title: 'Legal & Tax Advisory', desc: 'International property law specialists across 48 jurisdictions. Structure acquisitions efficiently with our cross-border legal and tax planning team.', link: '/contact', cta: 'Consult Us' },
  { img: '/pic/back 7.jpeg', alt: 'Art',   icon: '🎨', title: 'Art & Asset Management',   desc: 'From masterwork acquisitions to collection insurance and climate-controlled storage — we manage your art portfolio as a lifestyle and investment asset.', link: '/contact', cta: 'Learn More' },
  { img: '/pic/4.jpg', alt: 'Security',    icon: '🛡️', title: 'Security & Privacy',       desc: 'Executive protection, estate security systems, digital privacy management, and absolute discretion protocols for high-profile clients worldwide.', link: '/contact', cta: 'Learn More' },
  { img: '/pic/back4.jpg', alt: 'Development', icon: '🏗️', title: 'Property Development', desc: 'Commission bespoke estates from the ground up. Our development division oversees architecture, planning, construction, and interiors globally.', link: '/contact', cta: 'Start a Project' },
  { img: '/pic/3.jpg', alt: 'Relocation',  icon: '🌍', title: 'Global Relocation',        desc: 'Seamless end-to-end relocation — from school placement and domestic staff recruitment to residency permits and cultural acclimatisation support.', link: '/contact', cta: 'Learn More' },
  { img: '/pic/back 1.jpg', alt: 'Wellness', icon: '🧘', title: 'Wellness & Lifestyle',   desc: 'In-residence wellness programmes, personal training, nutritional planning, and spa curation — a holistic approach to extraordinary living.', link: '/experiences', cta: 'Explore Wellness' },
];

const PROCESS = [
  { num: '01', title: 'Private Consultation', desc: 'A confidential briefing with your dedicated advisor to understand your vision, timeline, and requirements.' },
  { num: '02', title: 'Curated Selection',    desc: 'We present a bespoke shortlist — often including off-market properties never publicly listed.' },
  { num: '03', title: 'Private Viewing',      desc: 'Exclusive tours arranged around your schedule, with full concierge accompaniment and total privacy.' },
  { num: '04', title: 'Seamless Completion',  desc: 'Legal, financial, and logistical elements handled with precision — leaving you to simply arrive and enjoy.' },
];

export const metadata = { title: 'Services | LUXE ESTATE' };

export default function ServicesPage() {
  return (
    <>
      <SimpleNavbar withBookTour />

      <div className="page-hero" style={{ minHeight: '70vh' }}>
        <div className="page-hero-bg parallax-bg" style={{ background: "url('/pic/Luxury_real_estate_exterior_at_202605212227.jpeg') center/cover" }}></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <div className="container">
            <div className="section-eyebrow" data-reveal="fade">Beyond the Property</div>
            <h1 className="svc-hero-title section-title" data-typewrite>
              White-Glove <em>Services</em><br />for Extraordinary Lives
            </h1>
            <p className="section-lead" data-reveal="up" data-delay="1">
              Twelve specialised divisions, unified by one philosophy: no request is too great, no detail too small.
            </p>
            <div data-reveal="up" data-delay="2">
              <Link href="/contact" className="btn-gold">Start a Conversation &#8594;</Link>
            </div>
          </div>
        </div>
      </div>

      <section className="section" id="management">
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" data-reveal="fade">Our Divisions</div>
            <h2 className="section-title" data-reveal="up">Flagship <em>Services</em></h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {BIG_CARDS.map((c, i) => (
              <div
                key={i}
                className="svc-big"
                data-reveal="up"
                {...(c.id ? { id: c.id } : {})}
                style={c.rtl ? { direction: 'rtl' } : undefined}
              >
                <div className="svc-big-img" style={c.rtl ? { direction: 'ltr' } : undefined}>
                  <img src={c.img} alt={c.alt} />
                </div>
                <div className="svc-big-body" style={c.rtl ? { direction: 'ltr' } : undefined}>
                  <div className="svc-big-num">{c.num}</div>
                  <div className="section-eyebrow" style={{ marginBottom: '1rem' }}>{c.eyebrow}</div>
                  <h2 className="section-title" style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>{c.title}</h2>
                  <p style={{ marginBottom: '2rem' }}>{c.desc}</p>
                  <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                    {c.badges.map((b, j) => <span key={j} className="badge badge-gold">{b}</span>)}
                  </div>
                  <Link href={c.cta.href} className="btn-gold">{c.cta.label} &#8594;</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--dark-1)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" data-reveal="fade">All Divisions</div>
            <h2 className="section-title" data-reveal="up">Complete <em>Service Portfolio</em></h2>
          </div>
          <div className="svc-detail-grid">
            {SERVICES.map((s, i) => (
              <div
                key={i}
                className="svc-card"
                data-reveal="up"
                {...(i % 3 !== 0 ? { 'data-delay': String(i % 3) } : {})}
              >
                <div className="svc-img"><img src={s.img} alt={s.alt} loading="lazy" /></div>
                <div className="svc-body">
                  <div className="svc-icon">{s.icon}</div>
                  <h3 className="svc-title">{s.title}</h3>
                  <p className="svc-desc">{s.desc}</p>
                  <Link
                    href={s.link}
                    className="btn-ghost"
                    style={{ padding: '.55em 1.2em', fontSize: '.65rem' }}
                  >
                    {s.cta} &#8594;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" data-reveal="fade">How It Works</div>
            <h2 className="section-title" data-reveal="up">The Luxe Estate <em>Process</em></h2>
          </div>
          <div className="process-grid">
            {PROCESS.map((p, i) => (
              <div
                key={i}
                className="process-step"
                data-reveal="up"
                {...(i > 0 ? { 'data-delay': String(i) } : {})}
              >
                <div className="process-num">{p.num}</div>
                <div>
                  <h3 className="process-title">{p.title}</h3>
                  <p className="process-desc">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="cta-banner" data-reveal="scale">
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div className="section-eyebrow">Start Today</div>
              <h2 className="section-title">Ready to Experience <em>True</em> Service?</h2>
              <p style={{ color: 'var(--text-dim)', maxWidth: '500px', margin: '0 auto 2.5rem' }}>
                Speak with a senior advisor today. Absolute discretion guaranteed. No obligation.
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn-gold">Schedule a Consultation &#8594;</Link>
                <Link href="/concierge" className="btn-outline">Meet Your Concierge</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SimpleFooter
        tagline="Twelve service divisions. One standard: absolute excellence."
        columns={[
          { head: 'Services',  links: [{ href: '/services', label: 'All Services' }, { href: '/concierge', label: 'Concierge' }, { href: '/investment', label: 'Investment' }] },
          { head: 'Properties', links: [{ href: '/properties', label: 'Browse' }, { href: '/experiences', label: 'Experiences' }] },
          { head: 'Company',   links: [{ href: '/about', label: 'About' }, { href: '/contact', label: 'Contact' }] },
        ]}
      />
      <BackToTop />
      <PageScripts />
    </>
  );
}
