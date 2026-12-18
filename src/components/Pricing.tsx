import { useState } from 'react';
import { ArrowUpRight, CalendarRange, Check, ChevronDown, PackageCheck, Search, Sparkles } from 'lucide-react';
import { monthlyPlans, priceCategories, weeklyPlans } from '../data';
import { Reveal, SectionLabel } from './ui';

type PricingMode = 'items' | 'weekly' | 'monthly';
type BookHandler = (service?: string, item?: string) => void;

const featuredPlans = [
  {
    name: 'Basic weekly',
    eyebrow: 'WEEKLY · 7-DAY VALIDITY',
    amount: 7500,
    unit: '/ 10 pcs',
    description: '10 clothing pieces for a simple weekly refresh.',
    features: ['Everyday garments', 'Wash, dry & fold care', 'Easy WhatsApp booking'],
    bookingItem: 'Weekly Basic — 10 pieces · ₦7,500',
    icon: CalendarRange,
    popular: false,
    cta: 'Choose Basic',
  },
  {
    name: 'Professional monthly',
    eyebrow: 'MONTHLY · 4-WEEK VALIDITY',
    amount: 11240,
    unit: '/ plan',
    description: '35 clothing pieces plus 2 household items.',
    features: ['35 clothing pieces', '2 household items included', 'Great for workweeks & uniforms'],
    bookingItem: 'Monthly Professional — 35 pieces + 2 household items · ₦11,240',
    icon: PackageCheck,
    popular: true,
    cta: 'Choose Professional',
  },
  {
    name: 'Family monthly',
    eyebrow: 'MONTHLY · 4-WEEK VALIDITY',
    amount: 15300,
    unit: '/ plan',
    description: '20 clothing pieces plus 1 large towel.',
    features: ['20 clothing pieces', '1 large towel included', 'Built for busy households'],
    bookingItem: 'Monthly Family — 20 pieces + 1 large towel · ₦15,300',
    icon: Sparkles,
    popular: false,
    cta: 'Choose Family',
  },
];

const modes: { id: PricingMode; label: string }[] = [
  { id: 'items', label: 'Individual prices' },
  { id: 'weekly', label: 'Weekly plans' },
  { id: 'monthly', label: 'Monthly plans' },
];

export default function Pricing({ onBook }: { onBook: BookHandler }) {
  const [mode, setMode] = useState<PricingMode>('items');
  const [categoryId, setCategoryId] = useState(priceCategories[0].id);
  const [query, setQuery] = useState('');
  const selectedCategory = priceCategories.find(category => category.id === categoryId) ?? priceCategories[0];
  const normalizedQuery = query.trim().toLowerCase();
  const visibleCategories = normalizedQuery
    ? priceCategories
      .map(category => ({ ...category, items: category.items.filter(item => item.name.toLowerCase().includes(normalizedQuery)) }))
      .filter(category => category.items.length > 0)
    : [selectedCategory];
  const packagePlans = mode === 'weekly' ? weeklyPlans : monthlyPlans;

  return <section className="section pricing-section" id="pricing"><div className="container">
    <Reveal className="section-heading centered">
      <SectionLabel>REAL PRICES. CLEAR CHOICES.</SectionLabel>
      <h2>Premium care. Honest prices.</h2>
      <p>From a single handkerchief to a monthly family plan — explore the official MBZ brochure and book in seconds.</p>
    </Reveal>

    <div className="pricing-grid">{featuredPlans.map((plan, index) => <Reveal key={plan.name} delay={index * 85}>
      <article className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
        {plan.popular && <span className="popular-badge"><Sparkles size={13} />MOST POPULAR PLAN</span>}
        <div className="plan-icon"><plan.icon size={26} strokeWidth={1.6} /></div>
        <span className="plan-eyebrow">{plan.eyebrow}</span>
        <h3>{plan.name}</h3>
        <p className="plan-description">{plan.description}</p>
        <div className="plan-price"><strong>₦{plan.amount.toLocaleString()}</strong><small>{plan.unit}</small></div>
        <ul>{plan.features.map(feature => <li key={feature}><Check size={16} />{feature}</li>)}</ul>
        <button className={`button ${plan.popular ? 'button-primary' : 'button-outline'}`} onClick={() => onBook('package', plan.bookingItem)}>{plan.cta}<ArrowUpRight size={18} /></button>
      </article>
    </Reveal>)}</div>

    <div className="pricing-footnote">
      <span>Official brochure rates · Weekly plans valid for 7 days · Monthly plans valid for 4 weeks</span>
      <a href="#price-explorer">Browse full price list <ChevronDown size={17} /></a>
    </div>

    <Reveal className="price-explorer" id="price-explorer">
      <div className="explorer-toolbar">
        <div className="mode-switch" role="tablist" aria-label="Choose price list type">
          {modes.map(item => <button key={item.id} type="button" role="tab" aria-selected={mode === item.id} className={mode === item.id ? 'active' : ''} onClick={() => setMode(item.id)}>{item.label}</button>)}
        </div>
        {mode === 'items' && <label className="price-search"><Search size={15} aria-hidden="true" /><span className="sr-only">Search prices</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search shirt, duvet, Agbada…" aria-label="Search the MBZ price list" /></label>}
      </div>

      {mode === 'items' ? <>
        {!normalizedQuery && <div className="category-strip" role="tablist" aria-label="Price categories">
          {priceCategories.map(category => <button key={category.id} type="button" role="tab" aria-selected={categoryId === category.id} className={categoryId === category.id ? 'active' : ''} onClick={() => setCategoryId(category.id)}>{category.label}</button>)}
        </div>}
        {visibleCategories.length > 0 ? <div className="price-results">
          {visibleCategories.map(category => <section className="price-category" key={category.id}>
            <div className="price-category-heading"><h3>{category.label}</h3><span>{category.items.length} {category.items.length === 1 ? 'item' : 'items'}</span></div>
            <div className="price-grid">
              {category.items.map(item => <div className="price-row" key={`${category.id}-${item.name}`}>
                <strong>{item.name}</strong>
                <div className="price-row-end"><span className="price-value">₦{item.price.toLocaleString()}</span><button type="button" onClick={() => onBook(category.bookingService, `${item.name} — ₦${item.price.toLocaleString()}`)} aria-label={`Book ${item.name} for ₦${item.price.toLocaleString()}`}><ArrowUpRight size={15} /></button></div>
              </div>)}
            </div>
          </section>)}
        </div> : <div className="no-results"><Search size={26} /><strong>No matching item found</strong><p>Message our team for a quick, tailored quote.</p><button className="button button-outline" onClick={() => onBook()}>Start a booking <ArrowUpRight size={17} /></button></div>}
      </> : <div className="package-explorer-grid">
        {packagePlans.map((plan, index) => <article className="package-tile" key={plan.name} style={{ animationDelay: `${index * 70}ms` }}>
          <span className="package-validity">{mode === 'weekly' ? 'WEEKLY · 7 DAYS' : 'MONTHLY · 4 WEEKS'}</span>
          <h3>{plan.name}</h3>
          <p className="package-pieces">{plan.pieces}</p>
          <div className="package-amount">₦{plan.amount.toLocaleString()}</div>
          <p className="package-detail">{plan.detail}</p>
          <button className="button button-outline package-select" type="button" onClick={() => onBook('package', `${mode === 'weekly' ? 'Weekly' : 'Monthly'} ${plan.name} — ${plan.pieces} · ₦${plan.amount.toLocaleString()}`)}>Select plan <ArrowUpRight size={16} /></button>
        </article>)}
      </div>}

      <div className="explorer-note"><span>Prices are from the MBZ Laundry & Dry Cleaning brochure. Terms and conditions apply.</span><button type="button" onClick={() => onBook()}>Not sure what to choose? Ask us <ArrowUpRight size={14} /></button></div>
    </Reveal>
  </div></section>;
}
