const ITEMS = [
  {
    text: '"An absolutely transcendent experience. The property exceeded every expectation — a flawless fusion of design and absolute solitude."',
    initials: 'AV',
    name: 'Alexandra Volkov',
    meta: 'Amalfi Coast Villa · March 2025',
  },
  {
    text: '"This is what luxury actually means — not ostentation, but perfection in every quiet detail. The concierge was remarkable."',
    initials: 'JP',
    name: 'James Pemberton',
    meta: 'Swiss Mountain Chalet · January 2025',
  },
  {
    text: '"The Ironwood Chalet exceeded every superlative I can conjure. Absolute perfection from the first inquiry to final departure."',
    initials: 'VM',
    name: 'Victoria Marchetti',
    meta: 'Private Island · February 2025',
  },
];

export default function Testimonials() {
  return (
    <section className="section" data-bg="/pic/back 6.jpg">
      <div className="container">
        <div className="text-center mb-5">
          <div className="section-eyebrow" data-reveal="fade">
            Client Voices
          </div>
          <h2 className="section-title" data-reveal="up">
            What Our <em>Clients</em> Say
          </h2>
        </div>
        <div className="testi-grid">
          {ITEMS.map((it, i) => (
            <div
              key={i}
              className="testi-card"
              data-reveal="up"
              {...(i > 0 ? { 'data-delay': String(i) } : {})}
            >
              <div className="testi-stars">★★★★★</div>
              <p className="testi-text">{it.text}</p>
              <div className="testi-author">
                <div className="testi-avatar">{it.initials}</div>
                <div>
                  <div className="testi-name">{it.name}</div>
                  <div className="testi-meta">{it.meta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
