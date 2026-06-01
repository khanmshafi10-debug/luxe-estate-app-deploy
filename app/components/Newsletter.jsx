'use client';

export default function Newsletter() {
  async function handleSubmit(e) {
    e.preventDefault();
    const toast = (s) => typeof window?.showToast === 'function' ? window.showToast(s) : alert(s);
    const email = e.target.querySelector('input[type="email"]').value.trim();
    if (!email) return;
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      toast(data.message || 'Thank you — you are now on the private list.');
      if (res.ok) e.target.reset();
    } catch {
      toast('Connection error. Please try again.');
    }
  }

  return (
    <section className="section-sm" data-bg="/pic/back 3.jpg">
      <div className="container">
        <div className="newsletter-wrap" data-reveal="scale">
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="section-eyebrow">Stay Informed</div>
            <h2 className="section-title">
              Private <em>Intelligence</em>
            </h2>
            <p
              style={{
                color: 'var(--text-dim)',
                maxWidth: '500px',
                margin: '0 auto',
              }}
            >
              Receive curated insights on off-market properties, investment
              opportunities, and exclusive events &mdash; before they become
              public.
            </p>
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                className="lux-input"
                placeholder="Your email address"
                required
                style={{ flex: 1 }}
              />
              <button className="btn-gold" type="submit">
                Subscribe
              </button>
            </form>
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '.72rem',
                marginTop: '1rem',
              }}
            >
              Absolute discretion guaranteed. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
