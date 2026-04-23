'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const C = { cream: '#FFF1E8', crimson: '#680404', dark: '#3d0202', peach: '#FFBF92' };

const LINKS = [
  { href: '/', label: 'Accueil' },
  { href: '/blog', label: 'Blog' },
  { href: '/lifestyle', label: 'Lifestyle' },
  { href: '/business-en-ligne', label: 'Business en ligne' },
  { href: '/formation', label: 'Formation' },
  { href: '/contact', label: 'Contact' },
  { href: '/admin', label: 'Admin' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const navStyle: React.CSSProperties = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: scrolled ? '14px 48px' : '28px 48px',
    background: scrolled ? 'rgba(255,241,232,.94)' : 'transparent',
    backdropFilter: scrolled ? 'blur(20px)' : 'none',
    borderBottom: scrolled ? `1px solid ${C.crimson}14` : 'none',
    transition: 'all .45s cubic-bezier(.23,1,.32,1)',
  };

  return (
    <>
      <nav style={navStyle}>
        {/* Logo */}
        <Link href="/" style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '1.5rem', fontWeight: 800, fontStyle: 'italic', color: C.crimson, textDecoration: 'none', letterSpacing: '-0.02em', flexShrink: 0 }}>
          Éclat&amp;Ambition
        </Link>

        {/* Desktop links */}
        <ul style={{ display: 'flex', listStyle: 'none', gap: 36, margin: '0 36px', alignItems: 'center' }} className="hidden-mobile">
          {LINKS.map(l => (
            <li key={l.href}>
              <Link href={l.href} className="nav-link" style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: `${C.crimson}90`, textDecoration: 'none', fontFamily: "Cormorant Garamond, Georgia, serif" }}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link href="/contact" className="btn-crimson hidden-mobile" style={{ fontSize: '0.6rem', padding: '12px 28px', letterSpacing: '0.2em' }}>
          S&apos;abonner
        </Link>

        {/* Burger */}
        <button onClick={() => setOpen(!open)} aria-label="Menu" style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 6, padding: 8 }} className="show-mobile">
          {[0,1,2].map(i => (
            <span key={i} style={{ display: 'block', width: 26, height: 1.5, background: C.crimson, transition: 'all .35s ease', transform: open ? (i===0?'rotate(45deg) translate(3px,5px)':i===2?'rotate(-45deg) translate(3px,-5px)':'none') : 'none', opacity: open && i===1 ? 0 : 1 }} />
          ))}
        </button>
      </nav>

      {/* Mobile overlay */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 9998, background: C.cream, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transition: 'all .5s ease', opacity: open ? 1 : 0, pointerEvents: open ? 'all' : 'none', transform: open ? 'none' : 'translateY(-100%)' }}>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 28, textAlign: 'center' }}>
          {LINKS.map((l, i) => (
            <li key={l.href} style={{ animationDelay: `${i * .07}s` }}>
              <Link href={l.href} onClick={() => setOpen(false)} style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: 'clamp(2rem,7vw,3.5rem)', fontWeight: 700, color: C.crimson, textDecoration: 'none' }}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        @media (min-width: 900px) { .show-mobile { display: none !important; } }
        @media (max-width: 899px) { .hidden-mobile { display: none !important; } }
      `}</style>
    </>
  );
}
