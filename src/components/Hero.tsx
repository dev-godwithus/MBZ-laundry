import { ArrowDown, ArrowUpRight, BadgeCheck, CalendarRange, Check, Leaf, MapPin, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { images, testimonials } from '../data';
import { GoogleMark, Stars } from './ui';

export default function Hero({ onBook }: { onBook: () => void }) {
  return <>
    <section className="hero" id="home">
      <div className="hero-glow" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow"><span className="status-dot" />A FRESHER WAY TO LAUNDRY IN ABUJA</div>
          <h1>Fresh clothes.<br />More time.<br /><span>Zero hassle.<svg viewBox="0 0 440 20" aria-hidden="true"><path d="M4 13C112 1 284 0 435 10M60 18C180 8 293 8 370 13" /></svg></span></h1>
          <p className="hero-description">Premium laundry & dry cleaning, picked up and delivered to your door. You live your life. We’ll handle the laundry.</p>
          <div className="hero-actions"><button className="button button-primary button-large" onClick={onBook}>Schedule a pickup <ArrowUpRight size={20} /></button><a className="button button-outline button-large" href="#services">Explore services <ArrowDown size={18} /></a></div>
          <div className="hero-social"><div className="avatar-stack">{testimonials.slice(0, 4).map(t => <img key={t.name} src={t.avatar} alt="" width="42" height="42" />)}</div><div className="hero-rating"><div><Stars /><strong>4.8/5</strong><GoogleMark /></div><span>Trusted by 62 happy customers</span></div></div>
        </div>
        <div className="hero-visual">
          <div className="photo-backdrop" />
          <div className="hero-photo"><img src={images.hero} alt="A woven basket of freshly cleaned white linens, ready for a fresh start" fetchPriority="high" /><div className="photo-shade" /><div className="photo-caption"><Sparkles size={17} /><span>A little care. A whole lot of fresh.</span></div></div>
          <div className="fresh-badge"><Sparkles size={24} /><span>FRESHNESS<br />IN EVERY FOLD</span><span className="badge-small">THE MBZ PROMISE</span></div>
          <div className="floating-card quality-card"><span className="floating-icon"><ShieldCheck size={25} /></span><div><strong>Expert care. Every time.</strong><span>Your favourites are in safe hands.</span></div><BadgeCheck className="quality-check" size={21} /></div>
          <div className="floating-card delivery-card"><span className="delivery-icon"><Truck size={28} /></span><div><strong>We pick up. We deliver.</strong><span>Your doorstep. Your schedule.</span></div><span className="delivery-check"><Check size={16} /></span></div>
          <div className="hero-location"><MapPin size={15} />Proudly serving Wuse 2 & beyond</div>
          <span className="hero-sparkle sparkle-one">✧</span><span className="hero-sparkle sparkle-two">✦</span>
        </div>
      </div>
    </section>
    <div className="trust-strip"><div className="container trust-grid"><div><Truck /><span>Doorstep pickup & delivery</span></div><div><Leaf /><span>Gentle on your favourite fabrics</span></div><div><CalendarRange /><span>Weekly & monthly savings plans</span></div><div><ShieldCheck /><span>Care you can count on</span></div></div></div>
  </>;
}
