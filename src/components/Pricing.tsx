import { ArrowUpRight, BadgeDollarSign, MapPin } from 'lucide-react';
import { MAPS } from '../data';
import { Reveal, SectionLabel } from './ui';

type BookHandler = (service?: string, item?: string) => void;

export default function Pricing({ onBook }: { onBook: BookHandler }) {
  return <section className="section pricing-section" id="pricing"><div className="container">
    <Reveal className="section-heading centered">
      <SectionLabel>ASK ABOUT CURRENT PRICES</SectionLabel>
      <h2>Clear answers. No guesswork.</h2>
      <p>Contact El Laundromat & Cafè to confirm current service availability and pricing.</p>
    </Reveal>
    <div className="pricing-grid">
      <article className="pricing-card" style={{ gridColumn: '1 / -1', maxWidth: '500px', width: '100%', margin: '0 auto' }}>
        <div className="plan-icon"><BadgeDollarSign size={26} strokeWidth={1.6} /></div>
        <span className="plan-eyebrow">PERSONAL SERVICE</span>
        <h3>Get a current quote</h3>
        <p className="plan-description">Tell us what you need cleaned and our team can share current options and prices.</p>
        <button className="button button-primary" onClick={() => onBook()}>Ask on WhatsApp <ArrowUpRight size={18} /></button>
        <a className="arrow-link" href={MAPS} target="_blank" rel="noreferrer"><MapPin size={16} />Visit us in Gwarinpa <ArrowUpRight size={16} /></a>
      </article>
    </div>
  </div></section>;
}
