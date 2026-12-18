import { ArrowUpRight, BedDouble, Shirt, Sparkles, WashingMachine, Wind } from 'lucide-react';
import { services } from '../data';
import { Reveal, SectionLabel } from './ui';

const icons = { wash: WashingMachine, shirt: Shirt, iron: Wind, bed: BedDouble };

export default function Services({ onBook }: { onBook: (service?: string) => void }) {
  return <section className="section services-section" id="services"><div className="container">
    <Reveal className="section-heading split-heading"><div><SectionLabel>WHAT WE DO BEST</SectionLabel><h2>A fresh start for<br />every fabric.</h2></div><p>From your everyday essentials to your special-occasion favourites. Expert care, without the extra effort.</p></Reveal>
    <div className="service-grid">{services.map((service, i) => { const Icon = icons[service.icon as keyof typeof icons]; return <Reveal key={service.id} delay={i * 85}><article className="service-card"><button className="service-photo" onClick={() => onBook(service.id)} aria-label={`Book ${service.title}`}><img src={service.image} alt={service.alt} loading="lazy" /><span className="service-icon"><Icon size={23} /></span><span className="service-photo-arrow"><ArrowUpRight size={22} /></span></button><div className="service-content"><span className="service-tag">{service.tag}</span><h3>{service.title}</h3><p>{service.description}</p><div className="service-bottom"><span>From <strong>{service.price}</strong> <small>{service.unit}</small></span><button onClick={() => onBook(service.id)} aria-label={`Select ${service.title}`}><ArrowUpRight size={20} /></button></div></div></article></Reveal>; })}</div>
    <div className="service-note"><Sparkles size={16} /><span>Not sure what your garment needs? <button onClick={() => onBook()}>Let’s find the right care for you <ArrowUpRight size={15} /></button></span></div>
  </div></section>;
}
