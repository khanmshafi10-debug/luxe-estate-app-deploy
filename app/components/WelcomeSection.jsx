export default function WelcomeSection() {
  return (
    <section className="welc-section" id="welcomeSection">
      <img
        className="welc-bg-video"
        id="welcVideo"
        src="/pic/Luxury_real_estate_exterior_at_202605212227.jpeg"
        alt="A grand luxury estate at dusk"
        loading="eager"
        fetchPriority="high"
      />

      <div className="welc-overlay"></div>
      <div className="welc-glow"></div>

      <div className="welc-eye" id="welcEye">
        Luxe Estate &nbsp;&mdash;&nbsp; Private Collection
      </div>

      <div className="welc-content" id="welcContent">
        <span className="welc-big" id="welcBig">
          WELCOME
        </span>

        <div className="welc-bottom-row">
          <div className="welc-tagline" id="welcTagline">
            Where <em>Luxury</em>
            <br />
            Meets Legacy
          </div>

          <div className="welc-right-col">
            <p className="welc-desc" id="welcDesc">
              You have arrived at the world&apos;s most exclusive address. Where
              architecture becomes art and every estate is a statement of
              absolute refinement &mdash; curated for those who demand the
              extraordinary.
            </p>
            <div className="welc-btns" id="welcBtns">
              <a href="/properties" className="btn-gold">
                Explore Estates &#8594;
              </a>
              <a
                href="/concierge"
                className="btn-ghost"
                style={{ padding: '.72em 1.7em' }}
              >
                Meet Concierge
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="welc-scroll-hint">
        <span>Scroll</span>
        <div className="welc-scroll-drop"></div>
      </div>
    </section>
  );
}
