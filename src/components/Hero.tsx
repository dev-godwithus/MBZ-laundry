import { ArrowDown, ArrowUpRight, BadgeCheck, CalendarRange, Check, Leaf, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { images, REVIEW_COUNT, RATING } from '../data';
import { GoogleMark, Stars } from './ui';

export default function Hero({ onBook }: { onBook: () => void }) {
  return <>
    <section className="hero" id="home">
      <div className="hero-glow" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow"><span className="status-dot" />LAUNDRY CARE IN GWARINPA, ABUJA</div>
          <h1>Fresh clothes.<br />More time.<br /><span>Zero hassle.<svg viewBox="0 0 440 20" aria-hidden="true"><path d="M4 13C112 1 284 0 435 10M60 18C180 8 293 8 370 13" /></svg></span></h1>
          <p className="hero-description">Visit El Laundromat & Cafè at RVS Mall in Gwarinpa. Contact our team to ask about laundry services and current pricing.</p>
          <div className="hero-actions"><button className="button button-primary button-large" onClick={onBook}>Ask about laundry <ArrowUpRight size={20} /></button><a className="button button-outline button-large" href="#services">Explore services <ArrowDown size={18} /></a></div>
          <div className="hero-social"><div className="hero-rating"><div><Stars /><strong>{RATING}/5</strong><GoogleMark /></div><span>{REVIEW_COUNT} Google reviews</span></div></div>
        </div>
        <div className="hero-visual">
          <div className="photo-backdrop" />
          <div className="hero-photo"><img src={images.hero} alt="A woven basket of freshly cleaned white linens, ready for a fresh start" fetchPriority="high" /><div className="photo-shade" /><div className="photo-caption"><Sparkles size={17} /><span>A little care. A whole lot of fresh.</span></div></div>
          <div className="fresh-badge"><Sparkles size={24} /><span>FRESHNESS<br />IN EVERY FOLD</span><span className="badge-small">EL LAUNDROMAT</span></div>
          <div className="floating-card quality-card"><span className="floating-icon"><MapPin size={25} /></span><div><strong>Visit us in Gwarinpa</strong><span>First floor, RVS Mall.</span></div><BadgeCheck className="quality-check" size={21} /></div>
          <div className="floating-card delivery-card"><span className="delivery-icon"><Sparkles size={28} /></span><div><strong>Laundry &amp; Cafè</strong><span>El Laundromat, RVS Mall.</span></div><span className="delivery-check"><Check size={16} /></span></div>
          <div className="hero-location"><MapPin size={15} />1st floor, RVS Mall, Gwarinpa</div>
          <span className="hero-sparkle sparkle-one">✧</span><span className="hero-sparkle sparkle-two">✦</span>
        </div>
      </div>
    </section>
    <div className="trust-strip"><div className="container trust-grid"><div><MapPin /><span>Based at RVS Mall</span></div><div><Leaf /><span>Laundry care in Gwarinpa</span></div><div><CalendarRange /><span>Ask about current prices</span></div><div><ShieldCheck /><span>Rated 5.0 by customers</span></div></div></div>
  </>;
}
