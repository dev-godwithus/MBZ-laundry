import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, CheckCheck, ChevronDown, Clock3, MapPin, PackageCheck, ShieldCheck, Truck, X } from 'lucide-react';
import { ADDRESS, BUSINESS_NAME, bookingServices, WHATSAPP } from '../data';
import { WhatsAppIcon } from './ui';

interface Booking {
  service: string;
  quantity: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  notes: string;
}

const emptyBooking: Booking = { service: 'wash', quantity: '3', date: '', time: '9 am – 12 pm', name: '', phone: '', notes: '' };

function loadDraft(service?: string): Booking {
  try {
    const saved = JSON.parse(localStorage.getItem('el-laundromat-booking-draft') || 'null') as Partial<Booking> | null;
    const draft: Booking = { ...emptyBooking, ...saved, ...(service ? { service } : {}) };
    return draft;
  } catch {
    return { ...emptyBooking, ...(service ? { service } : {}) };
  }
}

export default function BookingModal({ onClose, service, item }: { onClose: () => void; service?: string; item?: string }) {
  const [booking, setBooking] = useState<Booking>(() => loadDraft(service));
  const [step, setStep] = useState(1);
  const [ready, setReady] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const today = new Date();
  const localDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const selectedService = bookingServices.find(entry => entry.id === booking.service) ?? bookingServices[0];
  const dateLabel = booking.date ? new Date(`${booking.date}T12:00:00`).toLocaleDateString('en-NG', { weekday: 'short', month: 'short', day: 'numeric' }) : 'To be confirmed';
  const message = `Hello ${BUSINESS_NAME}! I’d like to ask about ${selectedService.title.toLowerCase()}.\n\nName: ${booking.name}\nPhone: ${booking.phone}\nService: ${selectedService.title}\n${item ? `Item / details: ${item}\n` : ''}Approximate quantity: ${booking.quantity} ${selectedService.qtyUnit}\nPreferred visit date: ${dateLabel}\nPreferred visit time: ${booking.time}\n${booking.notes ? `Notes: ${booking.notes}\n` : ''}Please confirm availability and current pricing. Thank you!`;
  const whatsappUrl = `${WHATSAPP}?text=${encodeURIComponent(message)}`;

  useEffect(() => { try { localStorage.setItem('el-laundromat-booking-draft', JSON.stringify(booking)); } catch { /* Storage is optional. */ } }, [booking]);
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && dialog.current) {
        const focusables = Array.from(dialog.current.querySelectorAll<HTMLElement>('button, a[href], input, select, textarea, [tabindex="0"]')).filter(el => !el.hasAttribute('disabled'));
        const first = focusables[0]; const last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener('keydown', onKey); previousFocus?.focus(); };
  }, [onClose]);

  const update = (key: keyof Booking, value: string) => setBooking(prev => ({ ...prev, [key]: value }));
  const chooseService = (id: string) => setBooking(prev => ({ ...prev, service: id }));
  const submit = (e: FormEvent) => { e.preventDefault(); if (step === 1) { setStep(2); return; } setReady(true); };

  return <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}><div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" ref={dialog} tabIndex={-1}><button className="modal-close" onClick={onClose} aria-label="Close booking dialog"><X size={22} /></button>
    {ready ? <div className="booking-success"><span className="success-icon"><CheckCheck size={36} /></span><span className="section-label">ONE LESS THING ON YOUR LIST</span><h2 id="booking-title">Freshness is a message away.</h2><p>Your request is ready, {booking.name.split(' ')[0]}. Send it to our team on WhatsApp to confirm availability and current pricing.</p><div className="booking-summary">{item && <div><PackageCheck size={19} /><span>{item}</span></div>}<div><PackageCheck size={19} /><span>{selectedService.title} · about {booking.quantity} {selectedService.qtyUnit}</span></div><div><CalendarDays size={19} /><span>{dateLabel} · {booking.time}</span></div><div><MapPin size={19} /><span>{ADDRESS}</span></div></div><a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon />Send enquiry on WhatsApp <ArrowUpRight size={19} /></a><button className="text-button" onClick={() => setReady(false)}>Edit my request</button><p className="booking-disclaimer">No payment now. Confirm service details with our team before visiting.</p></div> : <>
      <div className="booking-header"><span className="booking-kicker"><SparklesIcon />EL LAUNDROMAT &amp; CAFÈ</span><h2 id="booking-title">Ask about laundry care.</h2><p>Tell us what you need and our team will confirm the details.</p>{item && <div className="booking-requested-item"><Check size={14} /><span>{item}</span></div>}</div>
      <div className="booking-progress"><span className={step >= 1 ? 'active' : ''}><i>{step > 1 ? <Check size={13} /> : '1'}</i>Your laundry</span><div /><span className={step >= 2 ? 'active' : ''}><i>2</i>Your details</span></div>
      <form onSubmit={submit}>
        {step === 1 ? <div className="booking-fields"><fieldset><legend>What would you like to ask about?</legend><div className="booking-service-options">{bookingServices.map(serviceOption => <button key={serviceOption.id} type="button" className={booking.service === serviceOption.id ? 'selected' : ''} onClick={() => chooseService(serviceOption.id)} aria-pressed={booking.service === serviceOption.id}><span>{serviceOption.title}</span><span>{serviceOption.priceLabel}</span>{booking.service === serviceOption.id && <Check size={15} />}</button>)}</div></fieldset><div className="booking-two-col"><label>Approximate number of items<input type="number" min="1" max="100" required value={booking.quantity} onChange={e => update('quantity', e.target.value)} /></label><label>Preferred visit time<div className="select-wrap"><select value={booking.time} onChange={e => update('time', e.target.value)}><option>9 am – 12 pm</option><option>12 pm – 3 pm</option><option>3 pm – 6 pm</option><option>6 pm – 9 pm</option></select><ChevronDown size={16} /></div></label></div><label>Preferred visit date<input type="date" min={localDate} required value={booking.date} onChange={e => update('date', e.target.value)} /></label><div className="dropoff-note"><MapPin size={21} /><div><strong>Visit El Laundromat &amp; Cafè</strong><span>{ADDRESS}</span></div></div></div> : <div className="booking-fields"><div className="booking-two-col"><label>Your name<input autoComplete="name" placeholder="e.g. Amina Ibrahim" value={booking.name} onChange={e => update('name', e.target.value)} minLength={2} required /></label><label>Phone number<input type="tel" autoComplete="tel" placeholder="0801 234 5678" value={booking.phone} onChange={e => update('phone', e.target.value)} pattern="[+]?[0-9 ]{10,17}" title="Enter a valid phone number with at least 10 digits" required /></label></div><label>Anything we should know? <span className="optional">(optional)</span><textarea rows={3} placeholder="Describe the items or ask a question…" value={booking.notes} onChange={e => update('notes', e.target.value)} /></label><div className="booking-review"><span><Truck size={18} />{selectedService.title} · about {booking.quantity} {selectedService.qtyUnit}</span><span><Clock3 size={17} />{dateLabel} · {booking.time}</span><button type="button" onClick={() => setStep(1)}>Edit</button></div></div>}
        <div className="booking-form-actions">{step === 2 && <button type="button" className="back-button" onClick={() => setStep(1)}><ArrowLeft size={18} />Back</button>}<button className="button button-primary" type="submit">{step === 1 ? 'Continue to your details' : 'Prepare WhatsApp enquiry'}<ArrowRight size={18} /></button></div><p className="booking-disclaimer"><ShieldCheck size={14} />No payment now. Our team will confirm service details and current pricing.</p>
      </form>
    </>}
  </div></div>;
}

function SparklesIcon() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>; }
