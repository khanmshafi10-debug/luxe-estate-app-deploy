export default function ParticleSphere() {
  return (
    <section
      id="ai-sphere-section"
      className="sphere-dark-alt"
      data-bg="/pic/back4.jpg"
      style={{
        position: 'relative',
        height: '680px',
        background: '#050507',
        overflow: 'hidden',
      }}
    >
      <canvas
        id="psCanvas"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
          cursor: 'none',
        }}
      ></canvas>
    </section>
  );
}
