const ITEMS = [
  { r: 158, ry: 67,  a0: 0.3,  sz: 150, img: '/pic/1.jpg',     name: 'Amalfi Villa' },
  { r: 245, ry: 102, a0: 1.5,  sz: 132, img: '/pic/2.jpg',     name: 'Nocturne Estate' },
  { r: 185, ry: 78,  a0: 2.85, sz: 116, img: '/pic/3.jpg',     name: 'Bali Villa' },
  { r: 310, ry: 130, a0: 0.85, sz: 142, img: '/pic/back4.jpg', name: 'The Obsidian' },
  { r: 218, ry: 92,  a0: 4.25, sz: 122, img: '/pic/5.jpg',     name: 'Ironwood Chalet' },
  { r: 275, ry: 115, a0: 3.55, sz: 128, img: '/pic/Aerial_view_of_luxury_villa_202605212225.jpeg', name: 'Isla Umbra' },
];

export default function CircuCD() {
  return (
    <div className="ccd-wrapper" id="ccdWrapper" data-bg="/pic/back 2.jpg">
      <div className="ccd-sticky">
        <div className="ccd-title">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: '.3rem' }}>
              Portfolio
            </div>
            <h2
              className="section-title"
              style={{ fontSize: 'clamp(1.8rem,4vw,3.2rem)', margin: 0 }}
            >
              In <em>Orbit</em>
            </h2>
          </div>
          <a href="/properties" className="btn-outline">
            All Properties &#8594;
          </a>
        </div>

        <div className="ccd-progress-bar" id="ccdBar"></div>

        <div className="ccd-stage" id="ccdStage">
          <div className="ccd-ring" id="ccdR0"></div>
          <div className="ccd-ring" id="ccdR1"></div>
          <div className="ccd-ring" id="ccdR2"></div>

          <div className="ccd-hub">
            <div className="ccd-hub-dot">
              <div className="ccd-hub-lbl">
                LUXE
                <br />
                ESTATE
              </div>
            </div>
          </div>

          {ITEMS.map((it, i) => (
            <div
              key={i}
              className="ccd-item"
              data-r={it.r}
              data-ry={it.ry}
              data-a0={it.a0}
              data-sz={it.sz}
            >
              <div className="ccd-photo">
                <img src={it.img} alt={it.name} loading="lazy" />
              </div>
              <div className="ccd-name">{it.name}</div>
            </div>
          ))}
        </div>

        <div className="ccd-scroll-hint" id="ccdHint">
          <div className="ccd-drop"></div>
          <span>Scroll</span>
        </div>
      </div>
    </div>
  );
}
