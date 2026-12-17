import { useCallback, useEffect, useMemo, useState } from 'react';
import { Search, Plus, MapPin, CalendarDays, Mail, Package, BookOpen, Laptop, Wallet, Shirt, Boxes, X, CheckCircle2, Trash2, ArrowUpRight, RefreshCw } from 'lucide-react';
import { getItems, createItem, updateItem, deleteItem } from './api.js';

const categories = ['Electronics', 'Books', 'Accessories', 'ID & Cards', 'Clothing', 'Other'];
const initialForm = { title: '', description: '', category: 'Other', type: 'Lost', location: '', date: new Date().toISOString().slice(0, 10), contactName: '', contactEmail: '' };
const iconFor = (category) => ({ Electronics: Laptop, Books: BookOpen, Accessories: Wallet, 'ID & Cards': Wallet, Clothing: Shirt, Other: Package }[category] || Boxes);
const prettyDate = (value) => new Date(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

function App() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);

  const loadItems = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const data = await getItems({ q: query, type, category, status: 'Open' });
      setItems(data.items);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [query, type, category]);

  useEffect(() => { const timer = setTimeout(loadItems, 250); return () => clearTimeout(timer); }, [loadItems]);
  const stats = useMemo(() => ({
    total: items.length,
    lost: items.filter((item) => item.type === 'Lost').length,
    found: items.filter((item) => item.type === 'Found').length
  }), [items]);

  const submit = async (event) => {
    event.preventDefault(); setSaving(true); setError(''); setNotice('');
    try {
      await createItem(form);
      setForm(initialForm); setShowForm(false); setNotice('Your listing is live. Thanks for helping the campus community!');
      await loadItems();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  const resolve = async (item) => {
    try { await updateItem(item._id, { status: 'Resolved' }); setNotice('Listing marked as resolved.'); await loadItems(); }
    catch (err) { setError(err.message); }
  };
  const remove = async (item) => {
    if (!window.confirm('Delete this listing permanently?')) return;
    try { await deleteItem(item._id); setNotice('Listing deleted.'); await loadItems(); }
    catch (err) { setError(err.message); }
  };

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark"><Package size={21}/></span>campus<span>loop</span></a>
      <nav><a className="nav-active" href="#listings">Explore listings</a><button className="button button-primary nav-cta" onClick={() => setShowForm(true)}><Plus size={17}/> Post an item</button></nav>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"></span> YOUR CAMPUS, CONNECTED</div>
          <h1>Lost something?<br/><span>Let's bring it home.</span></h1>
          <p>A little help goes a long way. Report a lost item or help someone find what they're missing.</p>
          <button className="button button-primary hero-button" onClick={() => setShowForm(true)}>Create a listing <ArrowUpRight size={17}/></button>
        </div>
        <div className="hero-art" aria-label="Illustration of a found package">
          <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
          <div className="art-card"><div className="art-spark">✦</div><div className="art-box"><Package size={74} strokeWidth={1.2}/></div><div className="art-tag">FOUND IT! <CheckCircle2 size={14}/></div></div>
          <span className="float-note note-one">A better way to reconnect ↗</span><span className="float-note note-two">Community first ♡</span>
        </div>
      </section>

      <section className="stats-row">
        <div className="stat"><span className="stat-icon violet"><Boxes size={19}/></span><div><strong>{stats.total}</strong><small>Open listings</small></div></div>
        <div className="stat"><span className="stat-icon peach"><Search size={19}/></span><div><strong>{stats.lost}</strong><small>Items reported lost</small></div></div>
        <div className="stat"><span className="stat-icon mint"><CheckCircle2 size={19}/></span><div><strong>{stats.found}</strong><small>Items found</small></div></div>
        <div className="stats-caption">Small acts. Happy reunions.</div>
      </section>

      <section className="listings-section" id="listings">
        <div className="section-heading"><div><div className="eyebrow">THE COMMUNITY BOARD</div><h2>Find your missing piece.</h2><p>Browse recent reports from around campus.</p></div><button className="button button-outline refresh" onClick={loadItems}><RefreshCw size={15}/> Refresh</button></div>
        <div className="toolbar">
          <label className="searchbox"><Search size={18}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search items, places, descriptions..."/></label>
          <div className="filters">
            <select aria-label="Filter by listing type" value={type} onChange={(e) => setType(e.target.value)}><option>All</option><option>Lost</option><option>Found</option></select>
            <select aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)}><option>All</option>{categories.map((c) => <option key={c}>{c}</option>)}</select>
          </div>
        </div>
        {notice && <div className="notice"><CheckCircle2 size={17}/>{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={15}/></button></div>}
        {error && <div className="error">{error} <button onClick={loadItems}>Try again</button></div>}
        {loading ? <div className="empty-state">Loading campus listings…</div> : items.length === 0 ? <div className="empty-state"><div className="empty-icon"><Package size={27}/></div><h3>No listings found</h3><p>Try another search or be the first to post an item.</p><button className="button button-primary" onClick={() => setShowForm(true)}><Plus size={16}/> Post an item</button></div> :
          <div className="item-grid">{items.map((item) => {
            const Icon = iconFor(item.category);
            return <article className="item-card" key={item._id}>
              <div className="card-top"><div className={`item-icon ${item.type.toLowerCase()}`}><Icon size={23}/></div><span className={`type-pill ${item.type.toLowerCase()}`}>{item.type}</span></div>
              <div className="item-category">{item.category}</div><h3>{item.title}</h3><p className="item-description">{item.description}</p>
              <div className="item-meta"><span><MapPin size={14}/>{item.location}</span><span><CalendarDays size={14}/>{prettyDate(item.date)}</span></div>
              <div className="card-footer"><div className="contact"><span className="avatar">{item.contactName?.charAt(0).toUpperCase()}</span><div><b>{item.contactName}</b><small>Contact person</small></div></div><a className="email-link" href={`mailto:${item.contactEmail}?subject=${encodeURIComponent(`CampusLoop: ${item.title}`)}`} aria-label={`Email ${item.contactName}`}><Mail size={17}/></a></div>
              <div className="card-actions"><button onClick={() => resolve(item)}><CheckCircle2 size={14}/> Mark resolved</button><button onClick={() => remove(item)} title="Delete listing"><Trash2 size={14}/></button></div>
            </article>;
          })}</div>}
      </section>
    </main>
    <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><Package size={18}/></span>campus<span>loop</span></a><span>Made for a more connected campus.</span><span>© {new Date().getFullYear()} CampusLoop</span></footer>

    {showForm && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setShowForm(false); }}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title"><div className="modal-heading"><div><div className="eyebrow">HELP THE COMMUNITY</div><h2 id="form-title">Create a listing</h2><p>Share a few details so the right person can find it.</p></div><button className="icon-button" onClick={() => setShowForm(false)} aria-label="Close"><X/></button></div>
        <form onSubmit={submit} className="listing-form">
          <div className="form-row"><label>Listing type<select value={form.type} onChange={(e) => setForm({...form, type: e.target.value})}><option>Lost</option><option>Found</option></select></label><label>Category<select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})}>{categories.map((c) => <option key={c}>{c}</option>)}</select></label></div>
          <label>Item name<input required minLength="3" maxLength="80" placeholder="e.g. Blue water bottle" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})}/></label>
          <label>Description<textarea required minLength="10" maxLength="700" rows="3" placeholder="Add identifying details..." value={form.description} onChange={(e) => setForm({...form, description: e.target.value})}/></label>
          <div className="form-row"><label>Location<input required maxLength="100" placeholder="e.g. Library, 2nd floor" value={form.location} onChange={(e) => setForm({...form, location: e.target.value})}/></label><label>Date<input required type="date" max={new Date().toISOString().slice(0,10)} value={form.date} onChange={(e) => setForm({...form, date: e.target.value})}/></label></div>
          <div className="form-row"><label>Your name<input required maxLength="60" placeholder="Name" value={form.contactName} onChange={(e) => setForm({...form, contactName: e.target.value})}/></label><label>Email address<input required type="email" placeholder="you@example.com" value={form.contactEmail} onChange={(e) => setForm({...form, contactEmail: e.target.value})}/></label></div>
          <p className="privacy-note"><Mail size={14}/> Your email is shown to help people contact you about this item.</p>
          <button className="button button-primary submit-button" disabled={saving}>{saving ? 'Publishing…' : 'Publish listing'} <ArrowUpRight size={17}/></button>
        </form>
      </section>
    </div>}
  </div>;
}
export default App;
