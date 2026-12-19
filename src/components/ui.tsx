import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';

const logoSrc = new URL('../assets/el-laundromat-logo.png', import.meta.url).href;

export function Logo({ light = false }: { light?: boolean }) {
  return <a href="#home" className={`brand ${light ? 'brand-light' : ''}`} aria-label="El Laundromat & Cafè home">
    <img src={logoSrc} alt="" style={{ width: 'clamp(52px, 7vw, 72px)', height: 'clamp(52px, 7vw, 72px)', objectFit: 'contain', filter: light ? 'brightness(0) invert(1)' : undefined }} />
    <span style={{ display: 'flex', flexDirection: 'column', color: light ? '#fff' : '#14233d', fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(12px, 1.3vw, 16px)', fontWeight: 750, lineHeight: 1.1, letterSpacing: '-.4px', whiteSpace: 'nowrap' }}>
      El Laundromat
      <span style={{ fontSize: '0.85em' }}>&amp; Cafè</span>
    </span>
  </a>;
}

export function GoogleMark() {
  return <svg viewBox="0 0 48 48" aria-label="Google" className="google-mark"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6C44.4 38.03 46.98 31.9 46.98 24.55Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.78-4.59l-7.98-6.19A23.87 23.87 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>;
}

export function Stars({ className = '' }: { className?: string }) {
  return <span className={`stars ${className}`} aria-label="5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill="currentColor" strokeWidth={1.5} />)}</span>;
}

export function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.65a8.5 8.5 0 0 1-12.63 7.42L3 20.5l1.43-4.78A8.5 8.5 0 1 1 20.5 11.65Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M8.3 7.9c.28-.3.58-.32.8-.32h.35c.14 0 .3.02.41.33l.87 2.02c.09.21.06.4-.1.6l-.57.66c-.12.14-.15.28-.03.47.56 1 1.42 1.83 2.5 2.36.17.08.3.06.42-.08l.76-.91c.15-.18.31-.19.52-.1l1.8.87c.22.1.34.17.37.29.04.13.01.72-.26 1.18-.28.48-1.12.98-1.86 1.02-.58.03-1.1.03-2.68-.59-2.07-.82-3.77-2.76-4.34-3.8-.58-1.04-.82-2.32-.82-2.93 0-.62.24-1.1.56-1.46Z" fill="currentColor"/></svg>;
}

export function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`section-label ${light ? 'light' : ''}`}><span />{children}</div>;
}

export function ArrowLink({ children, onClick, href }: { children: ReactNode; onClick?: () => void; href?: string }) {
  const content = <>{children}<ArrowUpRight size={18} /></>;
  return href ? <a className="arrow-link" href={href}>{content}</a> : <button className="arrow-link" onClick={onClick}>{content}</button>;
}

export function Reveal({ children, className = '', delay = 0, id }: { children: ReactNode; className?: string; delay?: number; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add('is-visible'); observer.unobserve(el); }
    }, { threshold: 0.08 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} id={id} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
