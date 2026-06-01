const ITEMS = [
  {
    img: '/pic/1.jpg',
    alt: 'Architecture',
    cat: 'Design',
    title: 'The Rise of Invisible Architecture',
    excerpt:
      'How modern estates are blending seamlessly into rugged landscapes, erasing the border between built form and nature.',
    date: 'April 2025',
  },
  {
    img: '/pic/5.jpg',
    alt: 'Wine',
    cat: 'Lifestyle',
    title: 'Curating the Ultimate Wine Cellar',
    excerpt:
      'A guide to building an investment-grade collection in your villa — from First Growths to rare verticals.',
    date: 'March 2025',
  },
  {
    img: '/pic/4.jpg',
    alt: 'Penthouse',
    cat: 'Architecture',
    title: "Billionaire's Row: The New Era",
    excerpt:
      'Exploring the super-tall luxury penthouses redefining the skyline and the lives lived within them.',
    date: 'February 2025',
  },
];

export default function JournalPreview() {
  return (
    <section
      className="section section-dark-alt"
      data-bg="/pic/back 8.jpg"
      style={{ background: 'var(--dark-1)' }}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow" data-reveal="fade">
              Latest Articles
            </div>
            <h2 className="section-title" data-reveal="up">
              The <em>Journal</em>
            </h2>
          </div>
          <a href="/journal" className="btn-outline" data-reveal="right">
            All Articles &#8594;
          </a>
        </div>
        <div className="grid-3">
          {ITEMS.map((it, i) => (
            <div
              key={i}
              className="journal-card"
              data-reveal="up"
              {...(i > 0 ? { 'data-delay': String(i) } : {})}
            >
              <div className="journal-card-img">
                <img src={it.img} alt={it.alt} loading="lazy" />
              </div>
              <div className="journal-card-body">
                <div className="journal-cat">{it.cat}</div>
                <h3 className="journal-title">{it.title}</h3>
                <p className="journal-excerpt">{it.excerpt}</p>
                <div className="journal-date">{it.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
