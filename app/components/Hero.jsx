export default function Hero() {
  return (
    <section className="hero">
      <video className="hero-video" autoPlay muted loop playsInline>
        <source src="/hero-bg-video.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-eyebrow" data-reveal="fade">
          Extraordinary Properties Worldwide
        </div>
        <h1 className="hero-title" id="heroTitle">
          Where <em>Luxury</em>
          <br />
          Meets Legacy
        </h1>
        <p className="hero-sub" data-reveal="up" data-delay="1">
          Discover the world&apos;s most coveted estates. From clifftop villas
          on the Amalfi Coast to private islands in the Bahamas &mdash; curated
          exclusively for the discerning few.
        </p>
        <div className="hero-actions" data-reveal="up" data-delay="2">
          <a href="/properties" className="btn-gold">
            Explore Properties &#8594;
          </a>
          <a href="/concierge" className="btn-ghost">
            Meet Your Concierge
          </a>
        </div>
        <div className="hero-stats" data-reveal="up" data-delay="3">
          <div>
            <div className="hero-stat-num count-up" data-count="2400" data-suffix="+">
              2400+
            </div>
            <div className="hero-stat-lbl">Exclusive Estates</div>
          </div>
          <div>
            <div className="hero-stat-num count-up" data-count="48">
              48
            </div>
            <div className="hero-stat-lbl">Countries</div>
          </div>
          <div>
            <div className="hero-stat-num count-up" data-count="99" data-suffix="%">
              99%
            </div>
            <div className="hero-stat-lbl">Client Satisfaction</div>
          </div>
          <div>
            <div className="hero-stat-num">24/7</div>
            <div className="hero-stat-lbl">Concierge Access</div>
          </div>
        </div>
      </div>
      <div className="scroll-hint">
        <div className="scroll-line"></div>
        <span>Scroll</span>
      </div>
    </section>
  );
}
