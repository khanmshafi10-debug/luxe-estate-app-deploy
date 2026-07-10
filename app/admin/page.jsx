'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAdmin, adminFetch } from '../hooks/useAdmin';

const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || '';
const apiUrl = (path) => `${API_BASE}${path}`;

const fmtDate = (d) => {
  if (!d) return '—';
  try { return new Date(d).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }); }
  catch { return String(d); }
};

/* ── Login screen ── */
function AdminLogin({ onLogin }) {
  const [pwd, setPwd] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr(''); setBusy(true);
    try {
      const res = await fetch(apiUrl('/api/admin/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pwd }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setErr(data.error || 'Login failed'); setBusy(false); return; }
      onLogin(data.token);
    } catch {
      setErr('Connection error. Is the backend running?');
      setBusy(false);
    }
  }

  return (
    <div className="al-wrap">
      <form className="al-card" onSubmit={submit}>
        <div className="al-logo">LUXE <span>ESTATE</span></div>
        <div className="al-eyebrow">Administrator Access</div>
        <h1 className="al-title">Sign in to the Console</h1>
        {err && <div className="al-err">⚠ {err}</div>}
        <label className="al-label">Admin Password</label>
        <input
          className="al-input"
          type="password"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          placeholder="••••••••"
          autoFocus
        />
        <button className="al-btn" type="submit" disabled={busy}>
          {busy ? 'Verifying…' : 'Enter Console'}
        </button>
        <Link href="/" className="al-back">← Back to website</Link>
      </form>
    </div>
  );
}

/* ── A reusable data table ── */
function DataTable({ columns, rows, empty }) {
  if (!rows?.length) return <div className="ad-empty">{empty || 'No records yet.'}</div>;
  return (
    <div className="ad-table-wrap">
      <table className="ad-table">
        <thead>
          <tr>{columns.map((c) => <th key={c.key}>{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r._id || i}>
              {columns.map((c) => <td key={c.key}>{c.render ? c.render(r) : (r[c.key] ?? '—')}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminPage() {
  const { isAdmin, checking, loginAdmin, logoutAdmin } = useAdmin();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState('enquiries');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!isAdmin) return;
    setLoading(true);
    adminFetch('/api/admin/overview')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setData(d))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [isAdmin, reloadKey]);

  if (checking) {
    return <div className="al-wrap"><div style={{ color: '#9a958c' }}>Loading…</div><style dangerouslySetInnerHTML={{ __html: baseCss }} /></div>;
  }

  if (!isAdmin) {
    return (<><AdminLogin onLogin={loginAdmin} /><style dangerouslySetInnerHTML={{ __html: baseCss }} /></>);
  }

  const c = data?.counts || {};
  const TABS = [
    { id: 'enquiries',  label: 'Contact Enquiries', count: c.enquiries },
    { id: 'bookings',   label: 'Bookings',          count: c.bookings },
    { id: 'concierge',  label: 'Concierge',         count: c.concierge },
    { id: 'investment', label: 'Investment',        count: c.investment },
    { id: 'users',      label: 'Members',           count: c.users },
    { id: 'newsletter', label: 'Newsletter',        count: c.newsletter },
  ];

  const TABLES = {
    enquiries: {
      empty: 'No contact enquiries yet.',
      columns: [
        { key: 'name', label: 'Name', render: (r) => `${r.firstName || ''} ${r.lastName || ''}`.trim() || '—' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'interests', label: 'Interests', render: (r) => (r.interests || []).join(', ') || '—' },
        { key: 'message', label: 'Message' },
        { key: 'createdAt', label: 'When', render: (r) => fmtDate(r.createdAt) },
      ],
      rows: data?.enquiries,
    },
    bookings: {
      empty: 'No bookings yet.',
      columns: [
        { key: 'experience', label: 'Experience' },
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'date', label: 'Date' },
        { key: 'guests', label: 'Guests' },
        { key: 'createdAt', label: 'When', render: (r) => fmtDate(r.createdAt) },
      ],
      rows: data?.bookings,
    },
    concierge: {
      empty: 'No concierge requests yet.',
      columns: [
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'category', label: 'Category' },
        { key: 'urgency', label: 'Urgency' },
        { key: 'message', label: 'Message' },
        { key: 'createdAt', label: 'When', render: (r) => fmtDate(r.createdAt) },
      ],
      rows: data?.concierge,
    },
    investment: {
      empty: 'No investment enquiries yet.',
      columns: [
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'budget', label: 'Budget' },
        { key: 'markets', label: 'Markets', render: (r) => (r.markets || []).join(', ') || '—' },
        { key: 'timeframe', label: 'Timeframe' },
        { key: 'createdAt', label: 'When', render: (r) => fmtDate(r.createdAt) },
      ],
      rows: data?.investment,
    },
    users: {
      empty: 'No members yet.',
      columns: [
        { key: 'name', label: 'Name', render: (r) => `${r.firstName || ''} ${r.lastName || ''}`.trim() || '—' },
        { key: 'email', label: 'Email' },
        { key: 'tier', label: 'Tier' },
        { key: 'nationality', label: 'Country' },
        { key: 'createdAt', label: 'Joined', render: (r) => fmtDate(r.createdAt) },
      ],
      rows: data?.users,
    },
    newsletter: {
      empty: 'No subscribers yet.',
      columns: [
        { key: 'email', label: 'Email' },
        { key: 'active', label: 'Active', render: (r) => (r.active ? 'Yes' : 'No') },
        { key: 'subscribedAt', label: 'Subscribed', render: (r) => fmtDate(r.subscribedAt) },
      ],
      rows: data?.newsletter,
    },
  };

  const active = TABLES[tab];

  return (
    <div className="ad-shell">
      <style dangerouslySetInnerHTML={{ __html: baseCss }} />

      <header className="ad-topbar">
        <div className="ad-logo">LUXE <span>ESTATE</span> <em>Console</em></div>
        <div className="ad-top-actions">
          <Link href="/properties" className="ad-top-link">＋ Manage Properties</Link>
          <Link href="/" className="ad-top-link">View Site</Link>
          <button className="ad-logout" onClick={logoutAdmin}>Sign out</button>
        </div>
      </header>

      <main className="ad-main">
        <h1 className="ad-h1">Dashboard</h1>
        <p className="ad-sub">Live overview of your website. To add, edit or delete listings, open <Link href="/properties" style={{ color: 'var(--gold,#c9a96e)' }}>Manage Properties</Link>.</p>

        {/* Stat cards */}
        <div className="ad-stats">
          {[
            { label: 'Properties', val: c.properties, href: '/properties' },
            { label: 'Members', val: c.users },
            { label: 'Enquiries', val: c.enquiries },
            { label: 'Bookings', val: c.bookings },
            { label: 'Concierge', val: c.concierge },
            { label: 'Investment', val: c.investment },
            { label: 'Newsletter', val: c.newsletter },
          ].map((s) => {
            const card = (
              <div className="ad-stat" key={s.label}>
                <div className="ad-stat-val">{s.val ?? '—'}</div>
                <div className="ad-stat-label">{s.label}</div>
              </div>
            );
            return s.href ? <Link key={s.label} href={s.href} style={{ textDecoration: 'none' }}>{card}</Link> : card;
          })}
        </div>

        <div className="ad-toolbar">
          <div className="ad-tabs">
            {TABS.map((t) => (
              <button
                key={t.id}
                className={`ad-tab${tab === t.id ? ' active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label} <span className="ad-tab-count">{t.count ?? 0}</span>
              </button>
            ))}
          </div>
          <button className="ad-refresh" onClick={() => setReloadKey((k) => k + 1)} disabled={loading}>
            {loading ? 'Refreshing…' : '↻ Refresh'}
          </button>
        </div>

        <DataTable columns={active.columns} rows={active.rows} empty={active.empty} />
      </main>
    </div>
  );
}

/* ── Styles (string injected via <style>) ── */
const baseCss = `
  :root { --gold:#c9a96e; }
  .al-wrap {
    min-height:100vh; display:flex; align-items:center; justify-content:center; padding:2rem;
    background:radial-gradient(1200px 600px at 50% -10%, rgba(201,169,110,.08), transparent), #08080c;
  }
  .al-card {
    width:100%; max-width:420px; background:#0f0f15; border:1px solid rgba(201,169,110,.25);
    border-radius:16px; padding:2.5rem 2rem; box-shadow:0 40px 120px rgba(0,0,0,.6); text-align:center;
  }
  .al-logo { font-family:'Cormorant Garamond',Georgia,serif; font-size:1.4rem; letter-spacing:4px; color:#f0ece4; margin-bottom:1.5rem; }
  .al-logo span { color:var(--gold); }
  .al-eyebrow { font-size:.6rem; letter-spacing:.2em; text-transform:uppercase; color:var(--gold); margin-bottom:.6rem; }
  .al-title { font-family:'Cormorant Garamond',Georgia,serif; font-weight:300; font-size:1.7rem; color:#f0ece4; margin:0 0 1.5rem; }
  .al-label { display:block; text-align:left; font-size:.62rem; letter-spacing:.12em; text-transform:uppercase; color:var(--gold); margin-bottom:.4rem; }
  .al-input {
    width:100%; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.12);
    border-radius:8px; padding:.85rem 1rem; color:#f0ece4; font-size:1rem; margin-bottom:1.25rem;
  }
  .al-input:focus { outline:none; border-color:rgba(201,169,110,.6); box-shadow:0 0 0 3px rgba(201,169,110,.12); }
  .al-btn {
    width:100%; cursor:pointer; background:var(--gold); color:#0a0a0e; font-weight:700; font-size:.85rem;
    letter-spacing:.05em; text-transform:uppercase; border:none; border-radius:8px; padding:.9rem; transition:box-shadow .2s;
  }
  .al-btn:hover { box-shadow:0 10px 30px rgba(201,169,110,.3); }
  .al-btn:disabled { opacity:.6; cursor:wait; }
  .al-err { background:rgba(224,85,85,.1); border:1px solid rgba(224,85,85,.4); color:#e98080; border-radius:8px; padding:.7rem; font-size:.82rem; margin-bottom:1rem; }
  .al-back { display:inline-block; margin-top:1.25rem; color:#8a857c; font-size:.78rem; text-decoration:none; }
  .al-back:hover { color:#cfc8ba; }

  .ad-shell { min-height:100vh; background:#08080c; color:#f0ece4; }
  .ad-topbar {
    position:sticky; top:0; z-index:10; display:flex; align-items:center; justify-content:space-between;
    padding:1rem 1.75rem; background:rgba(8,8,12,.9); backdrop-filter:blur(10px);
    border-bottom:1px solid rgba(201,169,110,.18);
  }
  .ad-logo { font-family:'Cormorant Garamond',Georgia,serif; letter-spacing:3px; font-size:1.1rem; }
  .ad-logo span { color:var(--gold); }
  .ad-logo em { font-style:italic; color:#8a857c; font-size:.9rem; letter-spacing:1px; }
  .ad-top-actions { display:flex; align-items:center; gap:.75rem; }
  .ad-top-link { color:#cfc8ba; font-size:.78rem; text-decoration:none; padding:.5rem .85rem; border:1px solid rgba(201,169,110,.25); border-radius:7px; }
  .ad-top-link:hover { border-color:rgba(201,169,110,.6); color:#f0ece4; }
  .ad-logout { cursor:pointer; background:transparent; color:#ff8d8d; border:1px solid rgba(224,85,85,.4); border-radius:7px; padding:.5rem .85rem; font-size:.78rem; }
  .ad-logout:hover { background:rgba(224,85,85,.12); }
  .ad-main { max-width:1200px; margin:0 auto; padding:2rem 1.75rem 4rem; }
  .ad-h1 { font-family:'Cormorant Garamond',Georgia,serif; font-weight:300; font-size:2.4rem; margin:0 0 .4rem; }
  .ad-sub { color:#8a857c; font-size:.88rem; margin:0 0 2rem; }
  .ad-stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); gap:1rem; margin-bottom:2.5rem; }
  .ad-stat {
    background:linear-gradient(135deg,rgba(201,169,110,.1),rgba(201,169,110,.02));
    border:1px solid rgba(201,169,110,.22); border-radius:12px; padding:1.3rem 1rem; text-align:center;
    transition:transform .15s, border-color .2s;
  }
  .ad-stat:hover { transform:translateY(-2px); border-color:rgba(201,169,110,.5); }
  .ad-stat-val { font-family:'Cormorant Garamond',Georgia,serif; font-size:2.2rem; color:var(--gold); line-height:1; }
  .ad-stat-label { font-size:.66rem; letter-spacing:.1em; text-transform:uppercase; color:#8a857c; margin-top:.5rem; }
  .ad-toolbar { display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap; margin-bottom:1.25rem; }
  .ad-tabs { display:flex; gap:.5rem; flex-wrap:wrap; }
  .ad-tab {
    cursor:pointer; background:rgba(255,255,255,.03); border:1px solid rgba(255,255,255,.1); color:#cfc8ba;
    border-radius:8px; padding:.55rem .9rem; font-size:.78rem; transition:all .18s;
  }
  .ad-tab:hover { border-color:rgba(201,169,110,.4); }
  .ad-tab.active { background:rgba(201,169,110,.14); border-color:var(--gold); color:#f0ece4; }
  .ad-tab-count { display:inline-block; margin-left:.35rem; font-size:.66rem; background:rgba(201,169,110,.25); color:var(--gold); border-radius:10px; padding:.05rem .45rem; }
  .ad-refresh { cursor:pointer; background:transparent; border:1px solid rgba(201,169,110,.3); color:var(--gold); border-radius:7px; padding:.55rem 1rem; font-size:.78rem; }
  .ad-refresh:hover { background:rgba(201,169,110,.1); }
  .ad-table-wrap { overflow-x:auto; border:1px solid rgba(201,169,110,.15); border-radius:12px; }
  .ad-table { width:100%; border-collapse:collapse; font-size:.8rem; min-width:640px; }
  .ad-table th {
    text-align:left; padding:.85rem 1rem; background:#0d0d13; color:var(--gold);
    font-size:.64rem; letter-spacing:.1em; text-transform:uppercase; border-bottom:1px solid rgba(201,169,110,.18); white-space:nowrap;
  }
  .ad-table td { padding:.85rem 1rem; border-bottom:1px solid rgba(255,255,255,.05); color:#cfc8ba; vertical-align:top; max-width:320px; }
  .ad-table tr:hover td { background:rgba(201,169,110,.04); }
  .ad-empty { padding:3rem; text-align:center; color:#6e6a62; border:1px dashed rgba(201,169,110,.2); border-radius:12px; }
`;
