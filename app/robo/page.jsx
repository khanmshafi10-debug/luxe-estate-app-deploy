'use client';

import { useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';

export default function RoboPage() {
  const [listening, setListening] = useState(false);
  const [status, setStatus] = useState('Tap to speak');

  function toggleMic() {
    if (!listening) {
      setListening(true);
      setStatus('Listening…');
      setTimeout(() => {
        setStatus('Processing…');
        setTimeout(() => {
          setListening(false);
          setStatus('Tap to speak');
        }, 1200);
      }, 2400);
    } else {
      setListening(false);
      setStatus('Tap to speak');
    }
  }

  return (
    <>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'radial-gradient(circle at center, #161821 0%, #050507 100%)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
          color: '#fff',
          fontFamily: "'Segoe UI', Roboto, Helvetica, sans-serif",
        }}
      >
        <Link
          href="/"
          style={{
            position: 'absolute',
            top: 24,
            left: 24,
            color: 'rgba(255,255,255,.5)',
            fontSize: '.65rem',
            letterSpacing: '.18em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            zIndex: 200,
          }}
        >
          ← Home
        </Link>

        <div
          className="scene"
          style={{
            position: 'relative',
            width: 400,
            height: 500,
            maxWidth: '90vw',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* Outer halo */}
          <div
            style={{
              position: 'absolute',
              width: 340,
              height: 340,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(201,169,110,.18) 0%, rgba(201,169,110,.04) 40%, transparent 75%)',
              filter: 'blur(2px)',
              animation: listening
                ? 'roboHalo 1.5s ease-in-out infinite'
                : 'roboHalo 5s ease-in-out infinite',
            }}
          ></div>

          {/* Robot head */}
          <div
            style={{
              position: 'relative',
              width: 220,
              height: 260,
              background: 'linear-gradient(155deg, #1a1c24 0%, #111216 70%, #07080b 100%)',
              borderRadius: '110px / 130px',
              boxShadow:
                '0 30px 80px rgba(0,0,0,.65), inset 0 0 60px rgba(255,255,255,.04), 0 0 0 1px rgba(255,255,255,.05)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 28,
            }}
          >
            {/* Eyes */}
            <div style={{ display: 'flex', gap: 36 }}>
              {[0, 1].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: '50%',
                    background: listening
                      ? 'radial-gradient(circle at 35% 30%, #ff8080 0%, #ff3030 70%)'
                      : 'radial-gradient(circle at 35% 30%, #e8c98a 0%, #c9a96e 70%)',
                    boxShadow: listening
                      ? '0 0 24px rgba(255,80,80,.7)'
                      : '0 0 18px rgba(201,169,110,.55)',
                    animation: 'roboBlink 4s ease-in-out infinite',
                  }}
                ></div>
              ))}
            </div>

            {/* Mouth/speaker bars */}
            <div style={{ display: 'flex', gap: 5, alignItems: 'center', height: 22 }}>
              {[10, 18, 14, 22, 12, 18, 8].map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: 3,
                    height: listening ? `${h * 1.4}px` : `${h}px`,
                    background: 'rgba(201,169,110,.65)',
                    borderRadius: 2,
                    animation: listening
                      ? `roboBar ${0.5 + i * 0.07}s ease-in-out infinite alternate`
                      : 'none',
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="ui-container"
          style={{
            position: 'absolute',
            bottom: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
            zIndex: 100,
          }}
        >
          <div
            style={{
              fontSize: 14,
              letterSpacing: '.2em',
              textTransform: 'uppercase',
              color: listening ? '#ff6060' : 'rgba(255,255,255,.55)',
              textShadow: '0 0 10px rgba(255,255,255,.2)',
              transition: 'color .3s',
            }}
          >
            {status}
          </div>

          <button
            type="button"
            onClick={toggleMic}
            style={{
              background: listening ? 'rgba(255,50,50,.22)' : 'rgba(255,255,255,.05)',
              border: `1px solid ${listening ? '#ff4444' : 'rgba(255,255,255,.2)'}`,
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              width: 64,
              height: 64,
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              transition: 'all .3s cubic-bezier(.4,0,.2,1)',
              boxShadow: listening
                ? '0 0 30px rgba(255,50,50,.4)'
                : '0 0 20px rgba(0,0,0,.5)',
              animation: listening ? 'roboPulseRed 1.5s infinite' : 'none',
            }}
            aria-label="Microphone"
          >
            <div
              style={{
                width: 20,
                height: 30,
                border: '2px solid #fff',
                borderRadius: 10,
                position: 'relative',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  bottom: -10,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 2,
                  height: 8,
                  background: '#fff',
                  display: 'block',
                }}
              ></span>
            </div>
          </button>

          <div style={{ fontSize: '.7rem', color: 'rgba(255,255,255,.35)', maxWidth: 320, textAlign: 'center', lineHeight: 1.6 }}>
            Speak naturally — your AI concierge is listening 24/7. Ask about properties,
            arrange viewings, or simply explore.
          </div>
        </div>
      </div>

      <Script id="robo-anim" strategy="afterInteractive">{`
        if (!document.getElementById('robo-keyframes')) {
          var s = document.createElement('style');
          s.id = 'robo-keyframes';
          s.textContent = '@keyframes roboHalo{0%,100%{opacity:.55;transform:scale(.96)}50%{opacity:1;transform:scale(1.04)}}@keyframes roboBlink{0%,46%,52%,100%{transform:scaleY(1)}48%,50%{transform:scaleY(.1)}}@keyframes roboBar{from{height:6px}to{height:24px}}@keyframes roboPulseRed{0%{box-shadow:0 0 10px rgba(255,50,50,.4)}50%{box-shadow:0 0 30px rgba(255,50,50,.85)}100%{box-shadow:0 0 10px rgba(255,50,50,.4)}}';
          document.head.appendChild(s);
        }
      `}</Script>
    </>
  );
}
