import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { PHONE, PHONE_LINK } from '../data';
import { Logo } from './ui';

const links = [['Services', '#services'], ['How it works', '#how-it-works'], ['Pricing', '#pricing'], ['Reviews', '#reviews']];

export default function Header({ onBook }: { onBook: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open]);
  return <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
    <div className="container nav-inner">
      <Logo />
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <div className="nav-actions"><a className="nav-phone" href={PHONE_LINK}><Phone size={16} />{PHONE}</a><button className="button button-primary nav-book" onClick={onBook}>Book a pickup <ArrowUpRight size={18} /></button><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu">{open ? <X /> : <Menu />}</button></div>
    </div>
    {open && <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={18} /></a>)}<a href={PHONE_LINK}><Phone size={17} />{PHONE}</a><button className="button button-primary" onClick={() => { setOpen(false); onBook(); }}>Schedule a pickup <ArrowUpRight size={18} /></button></nav>}
  </header>;
}
