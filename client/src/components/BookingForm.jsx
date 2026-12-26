import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, CheckCircle2, LoaderCircle, MapPin, Users, BusFront, Clock3 } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const initial = { name: '', phone: '', email: '', tripType: 'Round trip', from: '', to: '', travelDate: '', returnDate: '', busType: '44 Seater Bus', passengers: '40', pickupTime: '', notes: '' };

export default function BookingForm({ compact = false }) {
  const [searchParams] = useSearchParams();
  const requestedBus = searchParams.get('bus');
  const [form, setForm] = useState(() => ({ ...initial, busType: ['44 Seater Bus', '55 Seater Bus'].includes(requestedBus) ? requestedBus : initial.busType }));
  const [status, setStatus] = useState({ kind: '', text: '', reference: '' });
  const [loading, setLoading] = useState(false);
  const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }));
  const today = new Date().toLocaleDateString('en-CA');

  async function submit(e) {
    e.preventDefault(); setLoading(true); setStatus({ kind: '', text: '', reference: '' });
    try {
      const response = await fetch(`${API}/bookings`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, passengers: Number(form.passengers) }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not submit your enquiry.');
      setStatus({ kind: 'success', text: data.message, reference: data.reference });
    } catch (error) {
      setStatus({ kind: 'error', text: error.message || 'Unable to reach the booking server. Please try WhatsApp or call us.' });
    } finally { setLoading(false); }
  }

  const whatsappText = `Hello Sri Adhinath Travels, I would like a bus rental quote.\nName: ${form.name}\nPhone: ${form.phone}\nTrip: ${form.tripType}\nFrom: ${form.from}\nTo: ${form.to}\nTravel date: ${form.travelDate}\nBus: ${form.busType}\nPassengers: ${form.passengers}`;

  if (status.kind === 'success') return <div className="booking-success"><span className="success-icon"><CheckCircle2 size={34}/></span><span className="eyebrow">ENQUIRY RECEIVED</span><h2>Thank you, {form.name || 'traveller'}!</h2><p>{status.text}</p><div className="reference-box"><small>Your enquiry reference</small><strong>{status.reference}</strong></div><p className="muted">This is a booking request, not a confirmed reservation. Our team will confirm availability and price.</p><div className="success-actions"><a className="btn btn-primary" href="https://wa.me/919941630360" target="_blank" rel="noreferrer">Follow up on WhatsApp</a><button className="btn btn-outline" onClick={() => { setStatus({ kind: '', text: '', reference: '' }); setForm(initial); }}>Make another enquiry</button></div></div>;

  if (compact) return <form className="mini-booking-form" onSubmit={submit}>
    {status.kind === 'error' && <div className="form-alert error">{status.text}</div>}
    <div className="mini-booking-grid">
      <label className="field"><span>Pickup from *</span><input required maxLength="150" placeholder="Pickup city" value={form.from} onChange={e => set('from', e.target.value)}/></label>
      <label className="field"><span>Going to *</span><input required maxLength="150" placeholder="Destination" value={form.to} onChange={e => set('to', e.target.value)}/></label>
      <label className="field"><span>Travel date *</span><input required type="date" min={today} value={form.travelDate} onChange={e => set('travelDate', e.target.value)}/></label>
      <label className="field"><span>Bus type *</span><select required value={form.busType} onChange={e => set('busType', e.target.value)}><option>44 Seater Bus</option><option>55 Seater Bus</option><option>Need recommendation</option></select></label>
      <label className="field"><span>Your name *</span><input required maxLength="100" placeholder="Full name" value={form.name} onChange={e => set('name', e.target.value)}/></label>
      <label className="field"><span>Mobile number *</span><input required type="tel" maxLength="20" pattern="[+0-9 ()-]{8,20}" placeholder="Contact number" value={form.phone} onChange={e => set('phone', e.target.value)}/></label>
    </div>
    <input type="hidden" value={form.tripType} readOnly/><input type="hidden" value={form.passengers} readOnly/>
    <button className="btn btn-primary btn-submit" disabled={loading}>{loading ? <><LoaderCircle className="spin" size={17}/> Sending...</> : <>Check availability <ArrowRight size={16}/></>}</button>
    <a className="mini-whatsapp" href={`https://wa.me/919941630360?text=${encodeURIComponent(whatsappText)}`} target="_blank" rel="noreferrer">Or send details on WhatsApp →</a>
  </form>;

  return <form className="booking-form" onSubmit={submit}>
    {!compact && <div className="form-intro"><span className="eyebrow">BUS RENTAL ENQUIRY</span><h2>Tell us about your trip.</h2><p>Share a few details. Our team will contact you to discuss availability and pricing.</p></div>}
    {status.kind === 'error' && <div className="form-alert error">{status.text}</div>}
    <div className="form-section-title"><span>01</span><div><b>Journey details</b><small>Where and when are you travelling?</small></div></div>
    <div className="form-grid">
      <label className="field"><span>Trip type *</span><select required value={form.tripType} onChange={e => set('tripType', e.target.value)}><option>Round trip</option><option>One way</option><option>Local / hourly</option><option>Multi-day tour</option></select></label>
      <label className="field"><span>Travel date *</span><span className="input-icon"><CalendarDays size={17}/><input required type="date" min={today} value={form.travelDate} onChange={e => set('travelDate', e.target.value)}/></span></label>
      <label className="field"><span>Pickup location *</span><span className="input-icon"><MapPin size={17}/><input required maxLength="150" placeholder="e.g. Chennai" value={form.from} onChange={e => set('from', e.target.value)}/></span></label>
      <label className="field"><span>Destination *</span><span className="input-icon"><MapPin size={17}/><input required maxLength="150" placeholder="e.g. Tirupati" value={form.to} onChange={e => set('to', e.target.value)}/></span></label>
      {form.tripType === 'Round trip' || form.tripType === 'Multi-day tour' ? <label className="field"><span>Return date</span><span className="input-icon"><CalendarDays size={17}/><input type="date" min={form.travelDate || today} value={form.returnDate} onChange={e => set('returnDate', e.target.value)}/></span></label> : null}
      <label className="field"><span>Pickup time (optional)</span><span className="input-icon"><Clock3 size={17}/><input type="time" value={form.pickupTime} onChange={e => set('pickupTime', e.target.value)}/></span></label>
    </div>
    <div className="form-section-title"><span>02</span><div><b>Bus preference</b><small>Choose a bus based on your group size.</small></div></div>
    <div className="bus-choice-grid">
      {[{name:'44 Seater Bus',desc:'For medium and large groups',seats:'44 seats'},{name:'55 Seater Bus',desc:'For larger group journeys',seats:'55 seats'},{name:'Need recommendation',desc:'Help me choose the right bus',seats:'Not sure'}].map((bus, i) => <button type="button" key={bus.name} className={`bus-choice ${form.busType === bus.name ? 'selected' : ''}`} onClick={() => set('busType', bus.name)}><span className="bus-choice-icon"><BusFront size={21}/></span><span className="bus-choice-copy"><b>{bus.name}</b><small>{bus.desc}</small></span><span className="seat-pill">{bus.seats}</span><span className="choice-radio"/></button>)}
    </div>
    <label className="field passenger-field"><span>Number of passengers *</span><span className="input-icon"><Users size={17}/><input required type="number" min="1" max="100" value={form.passengers} onChange={e => set('passengers', e.target.value)}/></span></label>
    <div className="form-section-title"><span>03</span><div><b>Your contact details</b><small>So we can get back to you.</small></div></div>
    <div className="form-grid">
      <label className="field"><span>Full name *</span><input required maxLength="100" placeholder="Your name" value={form.name} onChange={e => set('name', e.target.value)}/></label>
      <label className="field"><span>Mobile number *</span><input required type="tel" maxLength="20" pattern="[+0-9 ()-]{8,20}" placeholder="Your contact number" value={form.phone} onChange={e => set('phone', e.target.value)}/></label>
      <label className="field field-full"><span>Email (optional)</span><input type="email" maxLength="120" placeholder="you@example.com" value={form.email} onChange={e => set('email', e.target.value)}/></label>
      <label className="field field-full"><span>Additional requirements (optional)</span><textarea rows="3" maxLength="1000" placeholder="Luggage, AC preference, stops, return journey details..." value={form.notes} onChange={e => set('notes', e.target.value)}/></label>
    </div>
    <div className="form-submit-row"><p>Submitting this form requests a quote. Your trip is confirmed only after the team confirms availability and price.</p><button className="btn btn-primary btn-submit" disabled={loading}>{loading ? <><LoaderCircle className="spin" size={18}/> Sending...</> : <>Send booking enquiry <ArrowRight size={17}/></>}</button></div>
    <a className="whatsapp-fallback" href={`https://wa.me/919941630360?text=${encodeURIComponent(whatsappText)}`} target="_blank" rel="noreferrer">Prefer WhatsApp? Send your trip details directly →</a>
  </form>;
}
