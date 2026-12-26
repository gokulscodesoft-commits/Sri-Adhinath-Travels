import { useState } from 'react';
import { LockKeyhole, RefreshCw, LogOut, BusFront, CalendarDays, Phone, MapPin, ClipboardList } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const statuses = ['New', 'Contacted', 'Quote sent', 'Confirmed', 'Cancelled'];

export default function Admin() {
  const [key, setKey] = useState('');
  const [savedKey, setSavedKey] = useState('');
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  async function loadBookings(apiKey = savedKey || key) {
    setLoading(true); setError('');
    try {
      const res = await fetch(`${API}/bookings`, { headers: { 'x-admin-key': apiKey } });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Unable to load bookings.');
      setBookings(data.bookings || []); setSavedKey(apiKey);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }
  async function updateStatus(id, status) {
    try {
      const res = await fetch(`${API}/bookings/${id}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', 'x-admin-key': savedKey }, body: JSON.stringify({ status }) });
      const data = await res.json(); if (!res.ok) throw new Error(data.message || 'Could not update status.');
      setBookings(prev => prev.map(b => b._id === id ? data.booking : b));
    } catch (e) { setError(e.message); }
  }
  if (!savedKey) return <section className="admin-login"><form className="admin-login-card" onSubmit={e => { e.preventDefault(); loadBookings(key); }}><span className="admin-lock"><LockKeyhole size={27}/></span><span className="eyebrow">STAFF ACCESS</span><h1>Booking dashboard</h1><p>Enter the admin API key configured by the site administrator.</p>{error && <div className="form-alert error">{error}</div>}<label className="field"><span>Admin API key</span><input type="password" required value={key} onChange={e => setKey(e.target.value)} placeholder="Enter admin key" autoComplete="current-password"/></label><button className="btn btn-primary btn-submit" disabled={loading}>{loading ? 'Checking…' : 'Open dashboard'}</button><small>For security, the admin key is not saved in browser storage.</small></form></section>;
  return <section className="admin-page"><div className="container"><div className="admin-heading"><div><span className="eyebrow">STAFF ACCESS</span><h1>Booking enquiries</h1><p>Review requests and update their status after contacting the customer.</p></div><div className="admin-actions"><button className="btn btn-outline" onClick={() => loadBookings()}><RefreshCw size={16}/> Refresh</button><button className="btn btn-outline" onClick={() => { setSavedKey(''); setKey(''); setBookings([]); }}><LogOut size={16}/> Log out</button></div></div>{error && <div className="form-alert error">{error}</div>}<div className="admin-summary"><div><ClipboardList/><span><small>Total enquiries loaded</small><strong>{bookings.length}</strong></span></div><div><CalendarDays/><span><small>New requests</small><strong>{bookings.filter(b => b.status === 'New').length}</strong></span></div><div><BusFront/><span><small>Confirmed</small><strong>{bookings.filter(b => b.status === 'Confirmed').length}</strong></span></div></div>{loading ? <div className="admin-empty">Loading enquiries…</div> : bookings.length === 0 ? <div className="admin-empty"><ClipboardList size={30}/><h3>No enquiries yet</h3><p>New booking requests will appear here once submitted.</p></div> : <div className="admin-booking-list">{bookings.map(b => <article className="admin-booking" key={b._id}><div className="admin-booking-top"><div><span className="booking-reference">{b.reference}</span><h3>{b.name}</h3><span className="admin-booking-date">Received {new Date(b.createdAt).toLocaleString()}</span></div><select aria-label={`Status for ${b.reference}`} value={b.status} onChange={e => updateStatus(b._id, e.target.value)}>{statuses.map(s => <option key={s}>{s}</option>)}</select></div><div className="admin-booking-details"><span><Phone size={15}/>{b.phone}</span><span><MapPin size={15}/>{b.from} → {b.to}</span><span><CalendarDays size={15}/>{new Date(b.travelDate).toLocaleDateString()}</span><span><BusFront size={15}/>{b.busType} · {b.passengers} passengers</span></div>{b.notes && <p className="admin-notes">Notes: {b.notes}</p>}<div className="admin-booking-bottom"><span>{b.tripType}{b.returnDate ? ` · Return ${new Date(b.returnDate).toLocaleDateString()}` : ''}</span><a href={`https://wa.me/${String(b.phone).replace(/\D/g, '')}?text=${encodeURIComponent(`Hello ${b.name}, this is Sri Adhinath Travels following up on your enquiry ${b.reference}.`)}`} target="_blank" rel="noreferrer">Message customer ↗</a></div></article>)}</div>}</div></section>;
}
