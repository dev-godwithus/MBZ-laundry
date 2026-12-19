import { useState } from 'react';
import { ArrowUpRight, ChevronDown, MessageCircle, Plus } from 'lucide-react';
import { faqs, MAPS, RATING, REVIEW_COUNT, WHATSAPP } from '../data';
import { GoogleMark, Reveal, SectionLabel, Stars } from './ui';

export function Testimonials() {
  return <section className="reviews-section section" id="reviews"><div className="container">
    <Reveal className="section-heading split-heading">
      <div><SectionLabel light>LOCAL LAUNDRY CARE</SectionLabel><h2>Rated 5 stars in Gwarinpa.</h2><p>See El Laundromat & Cafè’s business listing and reviews.</p></div>
      <a className="google-rating" href={MAPS} target="_blank" rel="noreferrer"><GoogleMark /><div><strong>{RATING} <span>/ 5</span></strong><div><Stars /><span>{REVIEW_COUNT} Google reviews</span></div></div><ArrowUpRight size={22} /></a>
    </Reveal>
    <div className="reviews-bottom"><p>Rating and review count provided in the business details.</p><a className="button button-white" href={MAPS} target="_blank" rel="noreferrer">View on Google Maps <ArrowUpRight size={18} /></a></div>
  </div></section>;
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return <section className="section faq-section" id="faq"><div className="container faq-grid"><Reveal className="faq-heading"><SectionLabel>A LITTLE MORE CLARITY</SectionLabel><h2>Good questions.<br />Fresh answers.</h2><p>Contact us if you need more information before your visit.</p><div className="faq-contact"><span><MessageCircle size={23} /></span><div><strong>Still have a question?</strong><a href={`${WHATSAPP}?text=${encodeURIComponent('Hello El Laundromat & Cafè! I have a question about your laundry services.')}`} target="_blank" rel="noreferrer">Message us on WhatsApp <ArrowUpRight size={15} /></a></div></div></Reveal><Reveal className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${open === index ? 'open' : ''}`} key={faq.question}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index} aria-controls={`faq-answer-${index}`}><span>{faq.question}</span>{open === index ? <ChevronDown size={19} /> : <Plus size={19} />}</button><div className="faq-answer" id={`faq-answer-${index}`} hidden={open !== index}><p>{faq.answer}</p></div></div>)}</Reveal></div></section>;
}
