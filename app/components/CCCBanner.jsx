export default function CCCBanner() {
  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        height: '220px',
        background: '#050507',
      }}
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        data-src="/ccc.mp4"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          minWidth: '100%',
          minHeight: '100%',
          width: 'auto',
          height: 'auto',
          transform: 'translate(-50%,-50%)',
          zIndex: 0,
          objectFit: 'cover',
          opacity: 0.85,
        }}
      >
        <source src="/ccc.mp4" type="video/mp4" />
      </video>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(5,5,7,0.22)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      ></div>
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 2rem',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.8rem,4vw,3.2rem)',
              fontWeight: 300,
              color: 'var(--text-primary)',
              letterSpacing: '.06em',
            }}
          >
            Architecture of the <em>Extraordinary</em>
          </div>
          <p
            style={{
              color: 'rgba(240,236,228,.5)',
              fontSize: '.85rem',
              marginTop: '.75rem',
              letterSpacing: '.12em',
              textTransform: 'uppercase',
            }}
          >
            Curated for those who demand the exceptional
          </p>
        </div>
      </div>
    </div>
  );
}
