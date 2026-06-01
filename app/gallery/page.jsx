'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

const INITIAL = 6;
const PAGE_SIZE = 3;

function makeImages(startSeed, count) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const id = startSeed + i;
    out.push({
      id: `img-${id}`,
      url: `https://picsum.photos/seed/${id}/600/400`,
      caption: `Image Collection ${id}`,
    });
  }
  return out;
}

export default function GalleryPage() {
  const [images, setImages] = useState(() => makeImages(1, INITIAL));
  const [search, setSearch] = useState('');
  const [theme, setTheme] = useState('dark');
  const [likes, setLikes] = useState({});
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const initOnce = useRef(false);

  useEffect(() => {
    if (initOnce.current) return;
    initOnce.current = true;
    if (typeof window !== 'undefined') {
      const t = window.localStorage.getItem('theme');
      if (t === 'light') setTheme('light');
      const l = window.localStorage.getItem('gallery_likes');
      if (l) {
        try { setLikes(JSON.parse(l)); } catch {}
      }
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', theme === 'dark');
      window.localStorage.setItem('theme', theme);
    }
  }, [theme]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('gallery_likes', JSON.stringify(likes));
    }
  }, [likes]);

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i > 0 ? i - 1 : images.length - 1));
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i < images.length - 1 ? i + 1 : 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, images.length]);

  /* Deterministic base like-count from the id — identical on server & client (no hydration mismatch) */
  function baseLikes(id) {
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 50;
    return h;
  }

  function getLike(id) {
    if (likes[id] !== undefined) return likes[id];
    return baseLikes(id);
  }

  function isLiked(id) {
    return likes[`${id}__liked`] === true;
  }

  function toggleLike(id) {
    setLikes((prev) => {
      const liked = prev[`${id}__liked`] === true;
      const cur = prev[id] !== undefined ? prev[id] : baseLikes(id);
      return { ...prev, [id]: cur + (liked ? -1 : 1), [`${id}__liked`]: !liked };
    });
  }

  function loadMore() {
    setLoadingMore(true);
    setTimeout(() => {
      setImages((arr) => [...arr, ...makeImages(arr.length + 1, PAGE_SIZE)]);
      setLoadingMore(false);
    }, 400);
  }

  const filtered = images.filter((img) =>
    img.caption.toLowerCase().includes(search.toLowerCase().trim())
  );

  const lightboxImg = lightboxIdx !== null ? images[lightboxIdx] : null;
  const hiResUrl = lightboxImg ? lightboxImg.url.replace('/600/400', '/1200/800') : '';

  return (
    <>
      <Script src="https://cdn.tailwindcss.com" strategy="beforeInteractive" />
      <Script id="tw-config" strategy="beforeInteractive">{`
        window.tailwind = window.tailwind || {};
        window.tailwind.config = {
          darkMode: 'class',
          theme: { extend: { colors: { primary: '#E50914' } } }
        };
      `}</Script>

      <div className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 min-h-screen font-sans" style={{ background: 'transparent' }}>
        <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-sm transition-colors">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h1 className="text-3xl font-bold tracking-tight">
              Gallery<span className="text-primary">App</span>
            </h1>
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  placeholder="Search captions..."
                  className="w-full px-4 py-2 pl-10 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all dark:text-white"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <svg className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <button
                onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                className="p-2.5 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {theme === 'dark' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((img, idx) => {
              const liked = isLiked(img.id);
              const count = getLike(img.id);
              return (
                <div
                  key={img.id}
                  className="image-card group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 animate-fade"
                >
                  <div
                    className="relative overflow-hidden cursor-pointer"
                    onClick={() => setLightboxIdx(images.indexOf(img))}
                  >
                    <img
                      src={img.url}
                      alt={img.caption}
                      loading="lazy"
                      className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                  </div>
                  <div className="p-4 flex justify-between items-center">
                    <h3 className="font-medium text-lg dark:text-gray-200 truncate pr-2">{img.caption}</h3>
                    <button
                      className={`heart-btn flex items-center gap-1.5 text-gray-400 hover:text-red-500 ${liked ? 'liked' : ''}`}
                      onClick={() => toggleLike(img.id)}
                      style={liked ? { color: '#ef4444' } : undefined}
                    >
                      <svg
                        className="w-6 h-6"
                        fill={liked ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                      </svg>
                      <span className="like-counter font-semibold min-w-[20px] text-right">{count}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={loadMore}
              className="px-8 py-3 bg-primary text-white font-semibold rounded-full shadow-lg hover:bg-red-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              style={{ background: '#E50914' }}
            >
              {loadingMore ? 'Loading...' : 'Load More Images'}
            </button>
          </div>

          {filtered.length === 0 && (
            <div className="text-center text-gray-500 dark:text-gray-400 mt-12 text-lg">
              No images match your search caption.
            </div>
          )}
        </main>

        {lightboxImg && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ backdropFilter: 'blur(8px)', background: 'rgba(0,0,0,0.95)' }}
            onClick={(e) => { if (e.target === e.currentTarget) setLightboxIdx(null); }}
          >
            <button
              onClick={() => setLightboxIdx(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors p-2 z-50"
              aria-label="Close"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i > 0 ? i - 1 : images.length - 1));
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors p-2 z-50"
              aria-label="Previous"
            >
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
              </svg>
            </button>
            <div className="relative max-w-5xl w-full mx-4 flex flex-col items-center">
              <img src={hiResUrl} alt={lightboxImg.caption} className="max-h-[80vh] w-auto rounded-lg shadow-2xl object-cover" />
              <div className="mt-4 text-center text-white text-xl font-medium tracking-wide">{lightboxImg.caption}</div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i < images.length - 1 ? i + 1 : 0));
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors p-2 z-50"
              aria-label="Next"
            >
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        )}
      </div>

      <Script src="/social-links.js" strategy="afterInteractive" />
    </>
  );
}
