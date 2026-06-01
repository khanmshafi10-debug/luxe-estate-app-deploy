const CARDS = [
  {
    img: '/pic/2.jpg',
    icon: '🏛️',
    title: 'Property Management',
    desc: 'Complete oversight of your estate — meticulous maintenance, staffing, and security ensuring your home is immaculate upon arrival.',
    link: '/services',
  },
  {
    img: '/pic/3.jpg',
    icon: '📈',
    title: 'Investment Advisory',
    desc: 'Access off-market ultra-luxury assets. Our analysts deliver deep market intelligence for portfolio expansion and capital growth.',
    link: '/investment',
  },
  {
    img: '/pic/4.jpg',
    icon: '🎨',
    title: 'Interior Curation',
    desc: 'Partnering with world-renowned designers to source rare materials, bespoke furniture, and museum-grade art for your estate.',
    link: '/services',
  },
];

export default function ServicesOverview() {
  return (
    <section
      className="section section-dark-alt"
      data-bg="/pic/services back.jpg"
      style={{ background: 'var(--dark-1)' }}
    >
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>
      <div
        className="container"
        style={{ position: 'relative', zIndex: 2 }}
      >
        <div className="text-center mb-5">
          <div className="section-eyebrow" data-reveal="fade">
            Beyond the Property
          </div>
          <h2 className="section-title" data-reveal="up">
            White-Glove <em>Services</em>
          </h2>
          <p
            className="section-lead"
            style={{ margin: '0 auto' }}
            data-reveal="up"
            data-delay="1"
          >
            From property management to private jet charters &mdash; we curate
            every facet of your extraordinary life.
          </p>
        </div>
        <div className="grid-3" style={{ marginTop: '4rem' }}>
          {CARDS.map((c, i) => (
            <div
              key={i}
              className="svc-card"
              data-reveal="up"
              {...(i > 0 ? { 'data-delay': String(i) } : {})}
            >
              <div className="svc-img">
                <img src={c.img} alt={c.title} loading="lazy" />
              </div>
              <div className="svc-body">
                <div className="svc-icon">{c.icon}</div>
                <h3 className="svc-title">{c.title}</h3>
                <p className="svc-desc">{c.desc}</p>
                <a
                  href={c.link}
                  className="btn-ghost"
                  style={{ padding: '.6em 1.4em', fontSize: '.66rem' }}
                >
                  Learn More &#8594;
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <a href="/services" className="btn-gold">
            View All Services &#8594;
          </a>
        </div>
      </div>
    </section>
  );
}
