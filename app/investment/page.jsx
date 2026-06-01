'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../hooks/useAuth';
import AuthGuard from '../components/AuthGuard';
import SimpleNavbar from '../components/SimpleNavbar';
import SimpleFooter from '../components/SimpleFooter';
import BackToTop from '../components/BackToTop';
import PageScripts from '../components/PageScripts';

const MARKETS = [
  { flag: '🇦🇪', city: 'Dubai',                 yield: '11.2', growth: '+2.4', note: 'Zero income tax. Strong short-term rental demand. DIFC corridor outperforming.' },
  { flag: '🇵🇹', city: 'Algarve, Portugal',     yield: '9.1',  growth: '+5.8', note: 'Non-Habitual Resident tax regime. Strong tourist demand. Limited supply pipeline.' },
  { flag: '🇨🇭', city: 'Verbier, Switzerland',  yield: '6.8',  growth: '+3.2', note: 'Stable franc. Lex Koller restrictions create artificial supply ceiling. Resilient values.' },
  { flag: '🇮🇹', city: 'Amalfi Coast, Italy',   yield: '8.5',  growth: '+4.1', note: 'UNESCO protected. Severely constrained supply. Peak season rates of $25,000/night.' },
  { flag: '🇬🇷', city: 'Mykonos, Greece',       yield: '9.8',  growth: '+6.2', note: 'Golden Visa programme. Ultra-high-net-worth tourism surging. Supply constrained by island geography.' },
  { flag: '🇺🇸', city: 'Manhattan, New York',   yield: '5.2',  growth: '+1.8', note: 'Lower yield offset by unrivalled capital preservation. Gateway city fundamentals remain compelling.' },
  { flag: '🇧🇸', city: 'Bahamas',                yield: '12.4', growth: '+7.1', note: 'Zero capital gains tax. Private island inventory is finite and globally unique.' },
  { flag: '🇮🇩', city: 'Bali, Indonesia',        yield: '10.3', growth: '+8.9', note: 'Fastest growing luxury market in Asia. Digital nomad and UHNW migration driving unprecedented demand.' },
];

const OFF_MARKET = [
  { flag: '🇮🇹', loc: 'Positano, Italy',         title: 'Palazzo del Mare',         desc: '16th-century clifftop palazzo. 8 bedrooms. Private access to sea. Rental income of €890,000 in 2024.', price: '€18.5M' },
  { flag: '🇧🇸', loc: 'Exuma, Bahamas',          title: 'Coral Sovereign Island',   desc: 'Private 42-acre island. 4 villa compounds. Desalination plant. Helipad. Yacht dock. Zero inheritance tax.', price: '$85M' },
  { flag: '🇦🇪', loc: 'Palm Jumeirah, Dubai',    title: 'Signature Palm Villa',     desc: '12,000 sq ft. 7 bedrooms. Private beach. Infinity pool. Fully automated smart home. Rental yield: 11.8%.', price: '$24M' },
];

const ADVISORS = [
  { img: '/pic/1.jpg', name: 'Jonathan Reeve',   role: 'Head of Capital Markets',           markets: 'Markets: Dubai · Switzerland · New York' },
  { img: '/pic/2.jpg', name: 'Isabelle Marchand', role: 'Mediterranean Portfolio Director', markets: 'Markets: Italy · Greece · France · Portugal' },
  { img: '/pic/3.jpg', name: 'Chen Wei',          role: 'Asia-Pacific Director',             markets: 'Markets: Bali · Singapore · Japan · Hong Kong' },
];

function InvestmentContent() {
  const [result, setResult] = useState(null);
  const { user, isLoggedIn } = useAuth();

  function calcROI() {
    const amount = parseFloat(document.getElementById('inv-amount').value);
    const yieldPct = parseFloat(document.getElementById('inv-market').value) / 100;
    const years = parseInt(document.getElementById('inv-years').value);
    const growthPct = parseFloat(document.getElementById('inv-growth').value) / 100;

    const rentalIncome = amount * yieldPct * years;
    const capitalGrowth = amount * (Math.pow(1 + growthPct, years) - 1);
    const total = amount + rentalIncome + capitalGrowth;
    const totalReturn = rentalIncome + capitalGrowth;

    const fmt = (n) => '$' + Math.round(n).toLocaleString();

    setResult({
      total: fmt(total),
      initial: fmt(amount),
      rental: fmt(rentalIncome),
      capital: fmt(capitalGrowth),
      ret: fmt(totalReturn) + ' (' + Math.round((totalReturn / amount) * 100) + '%)',
    });
  }

  async function enquire(listing) {
    const toast = (s) => typeof window?.showToast === 'function' ? window.showToast(s) : alert(s);
    if (!isLoggedIn) {
      toast('Please sign in to enquire about this listing.');
      setTimeout(() => { window.location.href = '/login'; }, 1200);
      return;
    }
    try {
      const res = await fetch('/api/investment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: user.email, name: `${user.firstName} ${user.lastName}`.trim(), listing: listing || '', notes: 'Off-market enquiry' }),
      });
      if (res.ok) toast(`Enquiry sent for ${listing} — your advisor will contact you privately within 2 hours.`);
      else toast('Failed to send. Please try again or call +1 (800) 123-4567.');
    } catch {
      toast('Connection error. Please try again.');
    }
  }

  return (
    <>
      <SimpleNavbar />

      <div className="page-hero" style={{ minHeight: '80vh' }}>
        <div className="page-hero-bg parallax-bg" style={{ background: "url('/pic/Aerial_view_of_luxury_villa_202605212225.jpeg') center/cover" }}></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <div className="container">
            <div className="section-eyebrow" data-reveal="fade">Capital Intelligence</div>
            <h1
              style={{
                fontSize: 'clamp(3rem,8vw,7.5rem)', fontFamily: 'var(--font-display)',
                fontWeight: 300, lineHeight: '.95', marginBottom: '1.5rem', maxWidth: '900px',
              }}
              data-typewrite
            >
              Invest in the World&apos;s<br />Most <em>Exceptional</em> Properties
            </h1>
            <p className="section-lead" data-reveal="up" data-delay="1">
              Off-market access. Deep market intelligence. Proven returns. Our advisory team has facilitated over $12 billion in ultra-luxury real estate transactions.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }} data-reveal="up" data-delay="2">
              <Link href="/contact" className="btn-gold">Speak to an Advisor &#8594;</Link>
              <a href="#calculator" className="btn-outline">ROI Calculator</a>
            </div>
          </div>
        </div>
      </div>

      <section className="section-sm" style={{ background: 'var(--dark-1)', borderBottom: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div className="grid-4">
            <div className="stat-item text-center" data-reveal="up"><span className="stat-num">$12B+</span><span className="stat-lbl">Transactions Facilitated</span></div>
            <div className="stat-item text-center" data-reveal="up" data-delay="1"><span className="stat-num count-up" data-count="8.4" data-suffix="%" data-decimals="1">8.4%</span><span className="stat-lbl">Average Annual Yield</span></div>
            <div className="stat-item text-center" data-reveal="up" data-delay="2"><span className="stat-num count-up" data-count="340">340</span><span className="stat-lbl">Transactions in 2024</span></div>
            <div className="stat-item text-center" data-reveal="up" data-delay="3"><span className="stat-num count-up" data-count="48">48</span><span className="stat-lbl">Markets Covered</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow" data-reveal="fade">Market Intelligence</div>
              <h2 className="section-title" data-reveal="up">Top-Performing <em>Markets</em> 2025</h2>
              <p className="section-lead" data-reveal="up">Rental yield data and capital growth projections from our global analytics team.</p>
            </div>
          </div>
          <div className="market-grid">
            {MARKETS.map((m, i) => (
              <div
                key={i}
                className="market-card"
                data-reveal="up"
                {...(i % 4 !== 0 ? { 'data-delay': String(i % 4) } : {})}
              >
                <div className="market-flag">{m.flag}</div>
                <div className="market-city">{m.city}</div>
                <div className="market-yield count-up" data-count={m.yield} data-suffix="%" data-decimals="1">{m.yield}%</div>
                <div className="market-yield-lbl">Average Rental Yield</div>
                <div className="market-trend trend-up">▲ {m.growth}% YoY Capital Growth</div>
                <p style={{ fontSize: '.78rem', color: 'var(--text-muted)', marginTop: '.75rem' }}>{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--dark-1)' }} id="calculator">
        <div className="container">
          <div className="simulator-grid">
            <div>
              <div className="section-eyebrow" data-reveal="fade">ROI Simulator</div>
              <h2 className="section-title" data-reveal="up">Calculate Your <em>Returns</em></h2>
              <p data-reveal="up">
                Estimate the potential return on a luxury property investment across different markets and holding periods. Based on our live portfolio data.
              </p>
              <div className="lux-divider" style={{ marginTop: '2.5rem' }}></div>
              <p style={{ fontSize: '.78rem', color: 'var(--text-muted)', marginTop: '1.5rem', lineHeight: '1.75' }}>
                Results are indicative based on historical portfolio performance. Past results do not guarantee future returns.
                All projections should be reviewed with our advisory team before making investment decisions.
              </p>
            </div>
            <div>
              <div className="simulator" data-reveal="right">
                <div className="lux-form-group">
                  <label className="lux-label">Investment Amount</label>
                  <select className="lux-input" id="inv-amount" defaultValue="10000000">
                    <option value="1000000">$1,000,000</option>
                    <option value="2500000">$2,500,000</option>
                    <option value="5000000">$5,000,000</option>
                    <option value="10000000">$10,000,000</option>
                    <option value="25000000">$25,000,000</option>
                    <option value="50000000">$50,000,000</option>
                  </select>
                </div>
                <div className="lux-form-group">
                  <label className="lux-label">Target Market</label>
                  <select className="lux-input" id="inv-market" defaultValue="11.2">
                    <option value="11.2">Dubai (11.2% yield)</option>
                    <option value="9.1">Algarve, Portugal (9.1%)</option>
                    <option value="6.8">Verbier, Switzerland (6.8%)</option>
                    <option value="8.5">Amalfi Coast, Italy (8.5%)</option>
                    <option value="9.8">Mykonos, Greece (9.8%)</option>
                    <option value="5.2">Manhattan, New York (5.2%)</option>
                    <option value="12.4">Bahamas — Private Island (12.4%)</option>
                    <option value="10.3">Bali, Indonesia (10.3%)</option>
                  </select>
                </div>
                <div className="lux-form-group">
                  <label className="lux-label">Holding Period</label>
                  <select className="lux-input" id="inv-years" defaultValue="5">
                    <option value="3">3 Years</option>
                    <option value="5">5 Years</option>
                    <option value="10">10 Years</option>
                    <option value="15">15 Years</option>
                  </select>
                </div>
                <div className="lux-form-group">
                  <label className="lux-label">Capital Growth p.a. (est.)</label>
                  <select className="lux-input" id="inv-growth" defaultValue="4">
                    <option value="2">Conservative — 2%</option>
                    <option value="4">Moderate — 4%</option>
                    <option value="7">Optimistic — 7%</option>
                  </select>
                </div>
                <button
                  className="btn-gold w-100"
                  onClick={calcROI}
                  style={{ justifyContent: 'center', marginBottom: 0 }}
                >
                  Calculate Returns &#8594;
                </button>
                {result && (
                  <div className="sim-result" id="sim-result">
                    <div style={{ marginBottom: '1.5rem' }}>
                      <div style={{ fontSize: '.65rem', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '.35rem' }}>
                        Projected Portfolio Value
                      </div>
                      <div className="sim-result-num" id="res-total">{result.total}</div>
                    </div>
                    <div className="sim-result-row"><span>Initial Investment</span><span id="res-initial">{result.initial}</span></div>
                    <div className="sim-result-row"><span>Rental Income (est.)</span><span id="res-rental" style={{ color: 'var(--gold)' }}>{result.rental}</span></div>
                    <div className="sim-result-row"><span>Capital Growth (est.)</span><span id="res-capital" style={{ color: 'var(--gold)' }}>{result.capital}</span></div>
                    <div className="sim-result-row"><span>Total Return</span><span id="res-return" style={{ color: 'var(--gold)', fontWeight: 600 }}>{result.ret}</span></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow" data-reveal="fade">Exclusive Access</div>
              <h2 className="section-title" data-reveal="up">Off-Market <em>Opportunities</em></h2>
              <p className="section-lead" data-reveal="up">Properties never publicly listed. Available exclusively to Luxe Estate advisory clients.</p>
            </div>
            <Link href="/contact" className="btn-outline" data-reveal="right">Request Access &#8594;</Link>
          </div>
          <div className="grid-3">
            {OFF_MARKET.map((o, i) => (
              <div
                key={i}
                className="off-market-card"
                data-reveal="up"
                {...(i > 0 ? { 'data-delay': String(i) } : {})}
              >
                <div className="off-market-badge">Off-Market</div>
                <div style={{ fontSize: '.68rem', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '.5rem' }}>
                  {o.flag} {o.loc}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', marginBottom: '.75rem' }}>{o.title}</h3>
                <p style={{ fontSize: '.875rem', color: 'var(--text-dim)', marginBottom: '1.5rem' }}>{o.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '1.25rem' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--gold)' }}>{o.price}</div>
                    <div style={{ fontSize: '.65rem', color: 'var(--text-muted)' }}>Asking price</div>
                  </div>
                  <button className="btn-outline" onClick={() => enquire(o.title)} style={{ padding: '.6em 1.2em', fontSize: '.65rem' }}>
                    Enquire
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--dark-1)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" data-reveal="fade">Your Team</div>
            <h2 className="section-title" data-reveal="up">Senior <em>Investment Advisors</em></h2>
          </div>
          <div className="advisor-grid">
            {ADVISORS.map((a, i) => (
              <div
                key={i}
                className="advisor-card"
                data-reveal="up"
                {...(i > 0 ? { 'data-delay': String(i) } : {})}
              >
                <img className="advisor-photo" src={a.img} alt="Advisor" />
                <div className="advisor-name">{a.name}</div>
                <div className="advisor-role">{a.role}</div>
                <p className="advisor-markets">{a.markets}</p>
                <Link
                  href="/contact"
                  className="btn-outline"
                  style={{ padding: '.55em 1.2em', fontSize: '.65rem' }}
                >
                  Connect &#8594;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div
            style={{
              background: 'var(--dark-2)', border: '1px solid var(--glass-gold)',
              borderRadius: 'var(--r-lg)', padding: '5rem', textAlign: 'center',
              position: 'relative', overflow: 'hidden',
            }}
            data-reveal="scale"
          >
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center,rgba(201,169,110,.08) 0%,transparent 70%)', pointerEvents: 'none' }}></div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div className="section-eyebrow">No Obligation</div>
              <h2 className="section-title">Begin Your <em>Investment</em> Journey</h2>
              <p style={{ color: 'var(--text-dim)', maxWidth: '500px', margin: '0 auto 2.5rem' }}>
                Speak privately with a senior advisor. Access off-market opportunities. No obligation, complete discretion.
              </p>
              <Link href="/contact" className="btn-gold">Schedule a Private Consultation &#8594;</Link>
            </div>
          </div>
        </div>
      </section>

      <SimpleFooter
        tagline="$12B+ in facilitated transactions. 48 markets. Absolute discretion."
        columns={[
          { head: 'Investment', links: [{ href: '/investment', label: 'Markets' }, { href: '/investment', label: 'Calculator' }, { href: '/investment', label: 'Off-Market' }] },
          { head: 'Services',   links: [{ href: '/services', label: 'All Services' }, { href: '/concierge', label: 'Concierge' }, { href: '/properties', label: 'Properties' }] },
          { head: 'Company',    links: [{ href: '/about', label: 'About' }, { href: '/contact', label: 'Contact' }, { href: '/journal', label: 'Research' }] },
        ]}
      />
      <BackToTop />
      <PageScripts />
    </>
  );
}

export default function InvestmentPage() {
  return <AuthGuard><InvestmentContent /></AuthGuard>;
}
