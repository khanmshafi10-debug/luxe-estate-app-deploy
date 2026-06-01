import Link from 'next/link';

export default function SimpleFooter({ tagline, columns }) {
  const defaultColumns = [
    {
      head: 'Properties',
      links: [
        { href: '/properties', label: 'All Properties' },
        { href: '/experiences', label: 'Experiences' },
      ],
    },
    {
      head: 'Services',
      links: [
        { href: '/services', label: 'All Services' },
        { href: '/concierge', label: 'Concierge' },
        { href: '/investment', label: 'Investment' },
      ],
    },
    {
      head: 'Company',
      links: [
        { href: '/about', label: 'About' },
        { href: '/journal', label: 'Journal' },
        { href: '/contact', label: 'Contact' },
      ],
    },
  ];

  const cols = columns || defaultColumns;

  return (
    <footer className="luxury-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              LUXE<span> ESTATE</span>
            </div>
            <p className="footer-tagline">
              {tagline || 'The world\'s most exclusive luxury real estate platform.'}
            </p>
            <div className="footer-social">
              <a href="#">IG</a>
              <a href="#">LI</a>
              <a href="#">𝕏</a>
              <a href="mailto:concierge@luxeestate.com">✉</a>
            </div>
          </div>
          {cols.map((c, i) => (
            <div key={i}>
              <div className="footer-head">{c.head}</div>
              <ul className="footer-links">
                {c.links.map((l, j) => (
                  <li key={j}>
                    {l.href.startsWith('/') ? (
                      <Link href={l.href}>{l.label}</Link>
                    ) : (
                      <a href={l.href}>{l.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">
            © 2025 Luxe Estate International. All rights reserved.
          </p>
          <div className="footer-legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
