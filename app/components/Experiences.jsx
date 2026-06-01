const ITEMS = [
  { img: '/pic/1.jpg', alt: 'Helicopter', tag: 'Aerial',   name: 'Helicopter Tours', price: 'From $1,200 / 2 hrs' },
  { img: '/pic/2.jpg', alt: 'Yacht',      tag: 'On Water', name: 'Yacht Charters',   price: 'From $4,500 / day' },
  { img: '/pic/3.jpg', alt: 'Spa',        tag: 'Wellness', name: 'Spa Retreats',     price: 'From $800 / half day' },
  { img: '/pic/4.jpg', alt: 'Chef',       tag: 'Culinary', name: 'Private Chef',     price: 'From $500 / meal' },
];

export default function Experiences() {
  return (
    <section className="section" data-bg="/pic/back 3.jpg">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow" data-reveal="fade">
              Curated Moments
            </div>
            <h2 className="section-title" data-reveal="up">
              Extraordinary <em>Experiences</em>
            </h2>
          </div>
          <a
            href="/experiences"
            className="btn-outline"
            data-reveal="right"
          >
            All Experiences &#8594;
          </a>
        </div>
        <div className="grid-4">
          {ITEMS.map((it, i) => (
            <div
              key={i}
              className="exp-card"
              data-reveal="up"
              {...(i > 0 ? { 'data-delay': String(i) } : {})}
            >
              <img src={it.img} alt={it.alt} />
              <div className="exp-card-overlay"></div>
              <div className="exp-card-body">
                <div className="exp-tag">{it.tag}</div>
                <div className="exp-name">{it.name}</div>
                <div className="exp-price">{it.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
