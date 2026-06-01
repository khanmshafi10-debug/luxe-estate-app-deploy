import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="luxury-footer">
      <video
        className="footer-waves-video"
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        data-src="/waves.mp4"
        aria-hidden="true"
      >
        <source src="/waves.mp4" type="video/mp4" />
      </video>
      <div className="footer-waves-overlay" aria-hidden="true"></div>
      <div style={{ position: 'relative', zIndex: 2 }}>
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">
                LUXE<span> ESTATE</span>
              </div>
              <p className="footer-tagline">
                The world&apos;s most exclusive luxury real estate platform.
                Discover extraordinary estates worldwide with absolute
                discretion.
              </p>
              <div className="footer-social">
                <a href="#" title="Instagram">IG</a>
                <a href="#" title="LinkedIn">LI</a>
                <a href="#" title="X">𝕏</a>
                <a
                  href="https://wa.me/15551234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="WhatsApp"
                >
                  WA
                </a>
                <a href="mailto:concierge@luxeestate.com" title="Email">✉</a>
              </div>
            </div>
            <div>
              <div className="footer-head">Properties</div>
              <ul className="footer-links">
                <li><Link href="/properties">All Properties</Link></li>
                <li><Link href="/properties">Villas</Link></li>
                <li><Link href="/properties">Penthouses</Link></li>
                <li><Link href="/properties">Private Islands</Link></li>
                <li><Link href="/properties">Estates</Link></li>
              </ul>
            </div>
            <div>
              <div className="footer-head">Services</div>
              <ul className="footer-links">
                <li><Link href="/services">All Services</Link></li>
                <li><Link href="/concierge">Concierge</Link></li>
                <li><Link href="/investment">Investment</Link></li>
                <li><Link href="/experiences">Experiences</Link></li>
                <li><Link href="/services">Management</Link></li>
              </ul>
            </div>
            <div>
              <div className="footer-head">Company</div>
              <ul className="footer-links">
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/journal">Journal</Link></li>
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="/about">Careers</Link></li>
                <li><Link href="/about">Press</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-copy">
              &copy; 2025 Luxe Estate International. All rights reserved.
            </p>
            <div className="footer-legal">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
