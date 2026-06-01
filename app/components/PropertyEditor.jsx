'use client';

import { useState, useRef } from 'react';
import { adminFetch } from '../hooks/useAdmin';

const TYPE_OPTIONS = ['Villa', 'Penthouse', 'Estate', 'Private Island', 'Mountain Retreat', 'Mansion'];

/**
 * PropertyEditor — admin modal to create or edit a property.
 * props: property (null = create) | onClose() | onSaved() | toast()
 */
export default function PropertyEditor({ property, onClose, onSaved, toast }) {
  const isEdit = !!property;
  const [f, setF] = useState({
    title:     property?.title     || '',
    loc:       property?.loc       || '',
    type:      property?.type      || 'Villa',
    price:     property?.price     ?? '',
    beds:      property?.beds      ?? '',
    baths:     property?.baths     ?? '',
    sqft:      property?.sqft      ?? '',
    rating:    property?.rating    ?? 5,
    tag:       property?.tag       || '',
    desc:      property?.desc      || '',
    img:       property?.img       || '',
    amenities: Array.isArray(property?.amenities) ? property.amenities.join(', ') : (property?.amenities || ''),
    featured:  !!property?.featured,
    available: property?.available !== false,
    planKey:   property?.planKey   || '',
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState('');
  const fileRef = useRef(null);

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setF((s) => ({ ...s, [k]: v }));
  };

  async function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr('');
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await adminFetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setErr(data.error || 'Image upload failed'); setUploading(false); return; }
      setF((s) => ({ ...s, img: data.url }));
      toast?.('Image uploaded ✓');
    } catch {
      setErr('Connection error during upload.');
    } finally {
      setUploading(false);
    }
  }

  async function save() {
    setErr('');
    if (!f.title.trim()) { setErr('Title is required.'); return; }
    if (!f.img.trim())   { setErr('Please upload or provide a property image.'); return; }

    const payload = {
      title: f.title.trim(),
      loc: f.loc.trim(),
      type: f.type,
      price: Number(f.price) || 0,
      beds: Number(f.beds) || 0,
      baths: Number(f.baths) || 0,
      sqft: Number(f.sqft) || 0,
      rating: Number(f.rating) || 5,
      tag: f.tag.trim(),
      desc: f.desc.trim(),
      img: f.img.trim(),
      amenities: f.amenities,
      featured: f.featured,
      available: f.available,
      planKey: f.planKey.trim(),
    };

    setSaving(true);
    try {
      const res = isEdit
        ? await adminFetch(`/api/properties/${property._id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          })
        : await adminFetch('/api/properties', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setErr(data.error || 'Save failed.'); setSaving(false); return; }
      toast?.(isEdit ? `"${payload.title}" updated.` : `"${payload.title}" added.`);
      onSaved?.();
    } catch {
      setErr('Connection error while saving.');
      setSaving(false);
    }
  }

  return (
    <div className="pe-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <style>{`
        .pe-overlay {
          position:fixed; inset:0; z-index:9999; display:flex; align-items:flex-start; justify-content:center;
          background:rgba(4,4,8,.78); backdrop-filter:blur(6px); padding:5vh 1rem; overflow-y:auto;
          animation:peFade .25s ease;
        }
        @keyframes peFade { from{opacity:0;} to{opacity:1;} }
        .pe-modal {
          width:100%; max-width:720px; background:#0f0f15; border:1px solid rgba(201,169,110,.3);
          border-radius:16px; box-shadow:0 40px 120px rgba(0,0,0,.7); overflow:hidden;
          animation:peUp .35s cubic-bezier(.16,1,.3,1);
        }
        @keyframes peUp { from{opacity:0;transform:translateY(24px) scale(.98);} to{opacity:1;transform:none;} }
        .pe-head {
          display:flex; align-items:center; justify-content:space-between;
          padding:1.5rem 1.75rem; border-bottom:1px solid rgba(201,169,110,.15);
        }
        .pe-title { font-family:'Cormorant Garamond',Georgia,serif; font-size:1.7rem; color:#f0ece4; }
        .pe-title em { color:var(--gold,#c9a96e); font-style:normal; }
        .pe-close { cursor:pointer; background:none; border:none; color:#9a958c; font-size:1.6rem; line-height:1; }
        .pe-close:hover { color:#f0ece4; }
        .pe-body { padding:1.5rem 1.75rem; }
        .pe-grid { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
        .pe-field { margin-bottom:1rem; }
        .pe-field.full { grid-column:1 / -1; }
        .pe-label { display:block; font-size:.62rem; letter-spacing:.12em; text-transform:uppercase; color:var(--gold,#c9a96e); margin-bottom:.4rem; font-weight:600; }
        .pe-input, .pe-textarea, .pe-select {
          width:100%; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.1);
          border-radius:7px; padding:.7rem .85rem; color:#f0ece4; font-size:.85rem; font-family:inherit;
          transition:border-color .2s, box-shadow .2s;
        }
        .pe-input:focus, .pe-textarea:focus, .pe-select:focus {
          outline:none; border-color:rgba(201,169,110,.55); box-shadow:0 0 0 3px rgba(201,169,110,.1);
        }
        .pe-textarea { min-height:90px; resize:vertical; }
        .pe-select option { background:#13131c; }
        .pe-upload-row { display:flex; gap:1rem; align-items:center; flex-wrap:wrap; }
        .pe-preview {
          width:120px; height:80px; border-radius:8px; object-fit:cover; flex-shrink:0;
          border:1px solid rgba(201,169,110,.25); background:#070709;
        }
        .pe-upload-btn {
          cursor:pointer; display:inline-flex; align-items:center; gap:.5rem; font-size:.78rem; font-weight:600;
          background:rgba(201,169,110,.12); color:var(--gold,#c9a96e); border:1px solid rgba(201,169,110,.4);
          border-radius:7px; padding:.6rem 1rem; transition:all .18s;
        }
        .pe-upload-btn:hover { background:rgba(201,169,110,.22); }
        .pe-checks { display:flex; gap:1.5rem; align-items:center; margin-top:.5rem; }
        .pe-check { display:flex; align-items:center; gap:.5rem; font-size:.8rem; color:rgba(240,236,228,.8); cursor:pointer; }
        .pe-check input { accent-color:var(--gold,#c9a96e); width:16px; height:16px; cursor:pointer; }
        .pe-err {
          background:rgba(224,85,85,.1); border:1px solid rgba(224,85,85,.4); color:#e98080;
          border-radius:7px; padding:.7rem 1rem; font-size:.82rem; margin-bottom:1rem;
        }
        .pe-foot {
          display:flex; justify-content:flex-end; gap:.75rem;
          padding:1.25rem 1.75rem; border-top:1px solid rgba(201,169,110,.15); background:#0b0b11;
        }
        .pe-btn { cursor:pointer; font-size:.82rem; font-weight:700; border-radius:8px; padding:.7rem 1.5rem; border:1px solid transparent; transition:all .18s; }
        .pe-btn.ghost { background:transparent; color:#cfc8ba; border-color:rgba(255,255,255,.18); }
        .pe-btn.ghost:hover { border-color:rgba(255,255,255,.4); }
        .pe-btn.gold { background:var(--gold,#c9a96e); color:#0a0a0e; }
        .pe-btn.gold:hover { box-shadow:0 8px 22px rgba(201,169,110,.3); }
        .pe-btn:disabled { opacity:.55; cursor:wait; }
        @media (max-width:560px){ .pe-grid{ grid-template-columns:1fr; } }
      `}</style>

      <div className="pe-modal">
        <div className="pe-head">
          <div className="pe-title">{isEdit ? <>Edit <em>Property</em></> : <>Add <em>New Property</em></>}</div>
          <button className="pe-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className="pe-body">
          {err && <div className="pe-err">⚠ {err}</div>}

          {/* Image */}
          <div className="pe-field full">
            <label className="pe-label">Property Image</label>
            <div className="pe-upload-row">
              <img className="pe-preview" src={f.img || '/pic/1.jpg'} alt="preview" />
              <div style={{ flex: 1, minWidth: '200px' }}>
                <button type="button" className="pe-upload-btn" onClick={() => fileRef.current?.click()} disabled={uploading}>
                  {uploading ? 'Uploading…' : '⬆ Upload Image'}
                </button>
                <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleUpload} />
                <input
                  className="pe-input"
                  style={{ marginTop: '.6rem' }}
                  placeholder="…or paste an image URL / path (e.g. /pic/1.jpg)"
                  value={f.img}
                  onChange={set('img')}
                />
              </div>
            </div>
          </div>

          <div className="pe-grid">
            <div className="pe-field full">
              <label className="pe-label">Title *</label>
              <input className="pe-input" value={f.title} onChange={set('title')} placeholder="The Glass Edge" />
            </div>

            <div className="pe-field">
              <label className="pe-label">Location</label>
              <input className="pe-input" value={f.loc} onChange={set('loc')} placeholder="Amalfi Coast, Italy" />
            </div>
            <div className="pe-field">
              <label className="pe-label">Type</label>
              <select className="pe-select" value={f.type} onChange={set('type')}>
                {TYPE_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className="pe-field">
              <label className="pe-label">Price / night ($)</label>
              <input className="pe-input" type="number" value={f.price} onChange={set('price')} placeholder="4500" />
            </div>
            <div className="pe-field">
              <label className="pe-label">Tag</label>
              <input className="pe-input" value={f.tag} onChange={set('tag')} placeholder="Sea View" />
            </div>

            <div className="pe-field">
              <label className="pe-label">Bedrooms</label>
              <input className="pe-input" type="number" value={f.beds} onChange={set('beds')} placeholder="5" />
            </div>
            <div className="pe-field">
              <label className="pe-label">Bathrooms</label>
              <input className="pe-input" type="number" value={f.baths} onChange={set('baths')} placeholder="6" />
            </div>

            <div className="pe-field">
              <label className="pe-label">Area (sq ft)</label>
              <input className="pe-input" type="number" value={f.sqft} onChange={set('sqft')} placeholder="6200" />
            </div>
            <div className="pe-field">
              <label className="pe-label">Rating (0–5)</label>
              <input className="pe-input" type="number" step="0.01" min="0" max="5" value={f.rating} onChange={set('rating')} placeholder="4.98" />
            </div>

            <div className="pe-field full">
              <label className="pe-label">Description</label>
              <textarea className="pe-textarea" value={f.desc} onChange={set('desc')} placeholder="A striking modern masterpiece suspended over the sea…" />
            </div>

            <div className="pe-field full">
              <label className="pe-label">Amenities (comma separated)</label>
              <input className="pe-input" value={f.amenities} onChange={set('amenities')} placeholder="Infinity Pool, Private Chef, Helipad" />
            </div>

            <div className="pe-field full">
              <div className="pe-checks">
                <label className="pe-check"><input type="checkbox" checked={f.featured} onChange={set('featured')} /> Featured</label>
                <label className="pe-check"><input type="checkbox" checked={f.available} onChange={set('available')} /> Available</label>
              </div>
            </div>
          </div>
        </div>

        <div className="pe-foot">
          <button className="pe-btn ghost" onClick={onClose} disabled={saving}>Cancel</button>
          <button className="pe-btn gold" onClick={save} disabled={saving || uploading}>
            {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Property'}
          </button>
        </div>
      </div>
    </div>
  );
}
