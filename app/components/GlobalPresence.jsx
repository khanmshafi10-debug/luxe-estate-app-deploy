const ITEMS = [
  { flag: '🇮🇹', city: 'Amalfi',   count: '48 estates' },
  { flag: '🇺🇸', city: 'New York', count: '126 penthouses' },
  { flag: '🇧🇸', city: 'Bahamas',  count: '34 islands' },
  { flag: '🇨🇭', city: 'Zermatt',  count: '67 chalets' },
  { flag: '🇮🇩', city: 'Bali',     count: '92 villas' },
];

export default function GlobalPresence() {
  return (
    <section className="section" data-bg="/pic/back 1.jpg">
      <div className="container">
        <div className="text-center mb-5">
          <div className="section-eyebrow" data-reveal="fade">
            Our Reach
          </div>
          <h2 className="section-title" data-reveal="up">
            Global <em>Presence</em>
          </h2>
        </div>
        <div className="presence-grid" data-reveal="scale">
          {ITEMS.map((it, i) => (
            <div key={i} className="presence-item">
              <div className="presence-flag">{it.flag}</div>
              <div className="presence-city">{it.city}</div>
              <div className="presence-count">{it.count}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
