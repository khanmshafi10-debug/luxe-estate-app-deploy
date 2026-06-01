const ITEMS = [
  'Amalfi Coast',
  'Manhattan Penthouse',
  'Private Island Bahamas',
  'Zermatt Chalet',
  'Bali Jungle Estate',
  "Côte d'Azur Villa",
  'Maldives Retreat',
  'Tokyo Penthouse',
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span className="marquee-item" key={i}>
            {item} <span>&#9670;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
