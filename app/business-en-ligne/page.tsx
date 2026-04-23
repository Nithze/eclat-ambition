'use client';
import { useRef, useEffect, ReactNode } from 'react';
import Link from 'next/link';

const C = { cream: '#FFF1E8', peachLight: '#FFDBC2', peach: '#FFBF92', crimson: '#680404', dark: '#3d0202' };
const FORMATION_LINK = 'https://votre-lien-formation.com';

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.style.opacity = '0'; el.style.transform = 'translateY(40px)';
    el.style.transition = `opacity .8s ease ${delay}s, transform .8s cubic-bezier(.23,1,.32,1) ${delay}s`;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.style.opacity='1'; el.style.transform='none'; obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el); return () => obs.disconnect();
  }, [delay]);
  return <div ref={ref}>{children}</div>;
}

const STRATEGIES = [
  { n: '01', title: 'Revente Numérique', desc: 'Acheter et revendre des actifs digitaux — formations, templates, droits de revente — avec des marges supérieures à 70%.', icon: '💹' },
  { n: '02', title: 'Produits Digitaux', desc: "Créer des ebooks, presets, templates et formations à vendre en automatique, 24h/24, sans stock.", icon: '📦' },
  { n: '03', title: 'Affiliation Premium', desc: 'Recommander des produits de qualité et percevoir des commissions récurrentes sans créer quoi que ce soit.', icon: '🔗' },
  { n: '04', title: 'Coaching & Consulting', desc: 'Monétiser son expertise directement. Le business model avec les marges les plus élevées du digital.', icon: '🎯' },
];

export default function BusinessPage() {
  return (
    <div style={{ minHeight: '100vh', background: C.cream }}>
      {/* Hero */}
      <section style={{ paddingTop: 160, paddingBottom: 100, background: C.dark, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: 600, height: 600, background: `radial-gradient(ellipse, ${C.peach}18 0%, transparent 70%)`, borderRadius: '50%' }} />
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 2 }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: `${C.peach}60`, display: 'block', marginBottom: 20 }}>Stratégies & Business</span>
          <h1 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 900, fontSize: 'clamp(3.5rem,9vw,7.5rem)', color: C.cream, letterSpacing: '-0.04em', lineHeight: .9, marginBottom: 28 }}>
            Business<br /><span style={{ fontWeight: 300, fontStyle: 'italic', color: C.peach }}>en Ligne</span>
          </h1>
          <p style={{ color: `${C.peachLight}65`, fontStyle: 'italic', fontSize: '1.15rem', maxWidth: 520, lineHeight: 1.7 }}>
            Les mécanismes concrets pour générer des revenus digitaux avec élégance. Pas de fausses promesses — des stratégies qui fonctionnent.
          </p>
        </div>
      </section>

      {/* Strategies */}
      <section style={{ padding: '100px 32px' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <Reveal><div style={{ textAlign: 'center', marginBottom: 72 }}>
            <span style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: `${C.crimson}70`, display: 'block', marginBottom: 16 }}>Les Piliers</span>
            <h2 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 800, fontSize: 'clamp(2rem,4vw,3.5rem)', color: C.crimson }}>Nos <span style={{ fontStyle: 'italic', fontWeight: 300 }}>4 Modèles</span></h2>
          </div></Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 2, border: `1px solid ${C.crimson}14` }}>
            {STRATEGIES.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="card-hover" style={{ padding: '48px 36px', background: i % 2 === 0 ? C.cream : C.peachLight, borderRight: `1px solid ${C.crimson}10`, cursor: 'pointer', minHeight: 260 }}>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <span style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '2.5rem', color: `${C.crimson}22`, fontWeight: 900, lineHeight: 1 }}>{s.n}</span>
                    <div>
                      <div style={{ fontSize: '2.5rem', marginBottom: 14 }}>{s.icon}</div>
                      <h3 style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '1.3rem', fontWeight: 700, color: C.crimson, marginBottom: 12 }}>{s.title}</h3>
                      <p style={{ color: `${C.dark}65`, lineHeight: 1.7, fontStyle: 'italic', fontSize: '0.92rem' }}>{s.desc}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section style={{ background: C.peachLight, padding: '80px 32px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <Reveal><h2 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 800, fontSize: 'clamp(2rem,4vw,3rem)', color: C.crimson, textAlign: 'center', marginBottom: 56 }}>Ils l&apos;ont <span style={{ fontStyle: 'italic', fontWeight: 300 }}>fait</span></h2></Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {[['3 200€', 'Premier mois', 'Sofia M.'], ['7 800€', 'Mois 3', 'Karim D.'], ['12 500€', 'Mois 6', 'Aïcha B.']].map(([amt, period, name], i) => (
              <Reveal key={i} delay={i * 0.13}>
                <div style={{ background: C.cream, border: `1px solid ${C.crimson}20`, padding: '40px 24px', textAlign: 'center' }}>
                  <div style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, color: C.crimson, marginBottom: 8 }}>{amt}</div>
                  <div style={{ fontSize: '0.62rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: `${C.crimson}55`, marginBottom: 6 }}>{period}</div>
                  <div style={{ fontSize: '0.9rem', color: `${C.dark}60`, fontStyle: 'italic' }}>{name}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: C.crimson, padding: '120px 32px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <Reveal>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: `${C.peach}60`, display: 'block', marginBottom: 20 }}>Passer à l&apos;action</span>
          <h2 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 800, fontSize: 'clamp(2.2rem,5vw,4rem)', color: C.cream, marginBottom: 24, letterSpacing: '-0.02em' }}>
            La Formation qui<br /><span style={{ fontStyle: 'italic', fontWeight: 300, color: C.peach }}>change les trajectoires</span>
          </h2>
          <p style={{ color: `${C.peachLight}65`, fontStyle: 'italic', maxWidth: 520, margin: '0 auto 48px', lineHeight: 1.7 }}>
            Un programme complet, step-by-step, pour lancer et scaler votre business digital.
          </p>
          <a href={FORMATION_LINK} target="_blank" rel="noopener noreferrer" className="btn-crimson" style={{ background: C.peach, color: C.dark, fontWeight: 700 }}>
            Accéder à la Formation →
          </a>
        </Reveal>
      </section>
    </div>
  );
}
