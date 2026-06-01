const CARDS = [
  { rot: '-2.4deg', delay: '0s',   dur: '4.2s', img: '/pic/5.jpg',     alt: 'Clifftop Villa', tag: 'Villa',     name: 'Clifftop Amalfi' },
  { rot: '1.6deg',  delay: '0.7s', dur: '3.8s', img: '/pic/1.jpg',     alt: 'Pool Estate',    tag: 'Estate',    name: 'Infinity Pool' },
  { rot: '-1.1deg', delay: '1.3s', dur: '4.6s', img: '/pic/2.jpg',     alt: 'Palm Shore',     tag: 'Retreat',   name: 'Palm Shore' },
  { rot: '2.1deg',  delay: '0.4s', dur: '3.6s', img: '/pic/3.jpg',     alt: 'Penthouse',      tag: 'Penthouse', name: 'Sky Terrace' },
  { rot: '-2.7deg', delay: '1s',   dur: '4.4s', img: '/pic/4.jpg',     alt: 'Suite',          tag: 'Suite',     name: 'Azure Suite' },
  { rot: '1.4deg',  delay: '1.6s', dur: '3.9s', img: '/pic/back4.jpg', alt: 'Obsidian',       tag: 'Penthouse', name: 'The Obsidian' },
];

function Card({ c, i }) {
  return (
    <div
      className="flt-card"
      style={{ '--rot': c.rot, '--delay': c.delay, '--dur': c.dur }}
    >
      <div className="flt-inner" id={`fi${i}`}>
        <img src={c.img} alt={c.alt} loading="lazy" />
        <div className="flt-inner-overlay"></div>
        <div className="flt-label">
          <span className="flt-label-tag">{c.tag}</span>
          <span className="flt-label-name">{c.name}</span>
        </div>
        <div className="flt-glare" id={`fg${i}`}></div>
      </div>
    </div>
  );
}

export default function FloatingGrid() {
  const left = CARDS.slice(0, 3);
  const right = CARDS.slice(3);

  return (
    <section
      className="section flt-section"
      id="fltSection"
      data-bg="/pic/back 5.jpg"
    >
      <div className="flt-bg-text" aria-hidden="true">
        <div className="flt-bg-track">
          <span>LUXE ESTATE</span>
          <span className="flt-bg-dot">&#9671;</span>
          <span>PRIVATE COLLECTION</span>
          <span className="flt-bg-dot">&#9671;</span>
          <span>EXTRAORDINARY LIVING</span>
          <span className="flt-bg-dot">&#9671;</span>
          <span>CURATED SPACES</span>
          <span className="flt-bg-dot">&#9671;</span>
          <span>LUXE ESTATE</span>
          <span className="flt-bg-dot">&#9671;</span>
          <span>PRIVATE COLLECTION</span>
          <span className="flt-bg-dot">&#9671;</span>
          <span>EXTRAORDINARY LIVING</span>
          <span className="flt-bg-dot">&#9671;</span>
          <span>CURATED SPACES</span>
          <span className="flt-bg-dot">&#9671;</span>
        </div>
      </div>

      <div
        className="container"
        style={{ position: 'relative', zIndex: 2 }}
      >
        <div className="section-header" style={{ marginBottom: '4rem' }}>
          <div>
            <div className="section-eyebrow" data-reveal="fade">
              The Collection
            </div>
            <h2 className="section-title" data-reveal="up">
              Spaces That <em>Move</em> You
            </h2>
          </div>
          <a href="/gallery" className="btn-outline" data-reveal="right">
            View Gallery &#8594;
          </a>
        </div>

        <div className="flt-scene" id="fltScene">
          <div className="flt-grid" id="fltGrid">
            <div className="flt-col">
              {left.map((c, i) => (
                <Card key={i} c={c} i={i} />
              ))}
            </div>
            <div className="flt-col">
              {right.map((c, i) => (
                <Card key={i + 3} c={c} i={i + 3} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
