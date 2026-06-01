export default function AboutSplit() {
  return (
    <section
      className="section section-dark-alt"
      data-bg="/pic/back 4.jpg"
      style={{ background: 'var(--dark-1)' }}
    >
      <div className="container">
        <div className="about-split">
          <div className="about-img-wrap" data-reveal="left">
            <img
              className="about-main-img"
              src="/pic/3.jpg"
              alt="About Luxe Estate"
            />
            <img
              className="about-accent-img"
              src="/pic/4.jpg"
              alt="Interior"
            />
            <div className="about-badge">
              <div className="about-badge-num">18</div>
              <div className="about-badge-text">
                Years of
                <br />
                Excellence
              </div>
            </div>
          </div>
          <div data-reveal="right">
            <div className="section-eyebrow">Our Story</div>
            <h2 className="section-title">
              The Standard of <em>Exceptional</em>
            </h2>
            <p style={{ marginBottom: '1.5rem' }}>
              Founded in 2007 by Elias Vance, Luxe Estate was built on a
              singular conviction: true luxury is not about excess &mdash; it is
              about the absolute perfection of every detail.
            </p>
            <p style={{ marginBottom: '2.5rem' }}>
              From our origins curating a select portfolio of Italian coastal
              villas, we have grown into the world&apos;s most trusted luxury
              property platform, operating across 48 countries with a team of
              320 specialists dedicated to your singular vision.
            </p>
            <div className="lux-divider"></div>
            <div className="grid-2" style={{ marginTop: '2.5rem' }}>
              <div>
                <div className="stat-num count-up" data-count="2400" data-suffix="+">
                  2400+
                </div>
                <div className="stat-lbl">Verified Estates</div>
              </div>
              <div>
                <div className="stat-num count-up" data-count="320">
                  320
                </div>
                <div className="stat-lbl">Global Specialists</div>
              </div>
              <div>
                <div className="stat-num count-up" data-count="48">
                  48
                </div>
                <div className="stat-lbl">Countries</div>
              </div>
              <div>
                <div className="stat-num count-up" data-count="99" data-suffix="%">
                  99%
                </div>
                <div className="stat-lbl">Satisfaction Rate</div>
              </div>
            </div>
            <a
              href="/about"
              className="btn-gold"
              style={{ marginTop: '3rem' }}
            >
              Discover Our Story &#8594;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
