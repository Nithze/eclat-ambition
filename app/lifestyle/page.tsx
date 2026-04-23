'use client';
import { useRef, useEffect, ReactNode } from 'react';
import Link from 'next/link';

const C = { cream: '#FFF1E8', peachLight: '#FFDBC2', peach: '#FFBF92', crimson: '#680404', dark: '#3d0202' };

function Reveal({ children, delay = 0, dir = 'up' }: { children: ReactNode; delay?: number; dir?: 'up'|'left'|'right' }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const t = { up: 'translateY(45px)', left: 'translateX(-45px)', right: 'translateX(45px)' }[dir];
    el.style.opacity = '0'; el.style.transform = t;
    el.style.transition = `opacity .85s ease ${delay}s, transform .85s cubic-bezier(.23,1,.32,1) ${delay}s`;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.style.opacity='1'; el.style.transform='none'; obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el); return () => obs.disconnect();
  }, [delay, dir]);
  return <div ref={ref}>{children}</div>;
}

const ARTICLES = [
  { image: '/images/sunrise.svg', cat: 'Rituels', title: 'La Routine Dorée du Matin', desc: "Cinq habitudes qui séparent les ambitieux des médiocres. Rituels, discipline, et énergie maximale dès l'aube.", time: '6 min', bg: C.peachLight },
  { image: '/images/diamond.svg', cat: 'Style', title: "S'habiller pour Réussir", desc: "Le style n'est pas superficiel — c'est un message. Voici comment le langage vestimentaire influence votre trajectoire.", time: '4 min', bg: C.peach },
  { image: '/images/meditation.svg', cat: 'Mindfulness', title: "La Méditation de l'Entrepreneur", desc: "Clarté mentale, prise de décision et résilience. Comment intégrer la pleine conscience dans une vie business intense.", time: '8 min', bg: C.cream },
  { image: '/images/home.svg', cat: 'Intérieur', title: 'Créer son Espace de Réussite', desc: "Votre environnement façonne votre mental. Guide complet pour un espace de travail luxueux et productif.", time: '5 min', bg: C.peachLight },
  { image: '/images/food.svg', cat: 'Nutrition', title: 'Manger comme une Élite', desc: 'Alimentation cérébrale, énergie soutenue et rituels culinaires des plus grands. La nutrition du succès.', time: '7 min', bg: C.peach },
  { image: '/images/plane.svg', cat: 'Voyage', title: 'Travailler depuis le Monde Entier', desc: "Digital nomadisme avec classe. Comment voyager sans sacrifier l'efficacité et cultiver l'inspiration globale.", time: '9 min', bg: C.cream },
];

export default function LifestylePage() {
  return (
    <div style={{ minHeight: '100vh', background: C.cream }}>
      {/* Hero */}
      <section style={{ paddingTop: 160, paddingBottom: 100, background: `linear-gradient(135deg, ${C.peach} 0%, ${C.peachLight} 60%, ${C.cream} 100%)`, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: 500, height: 500, borderRadius: '50%', background: `radial-gradient(ellipse, ${C.crimson}18 0%, transparent 70%)`, transform: 'translate(30%,-30%)' }} />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: `${C.crimson}70`, display: 'block', marginBottom: 20 }}>Art de Vivre</span>
          <h1 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 900, fontSize: 'clamp(4rem,10vw,8rem)', color: C.crimson, letterSpacing: '-0.04em', lineHeight: .9, marginBottom: 24 }}>
            Life<span style={{ fontWeight: 300, fontStyle: 'italic' }}>style</span>
          </h1>
          <p style={{ color: `${C.dark}70`, fontStyle: 'italic', fontSize: '1.15rem', maxWidth: 500, margin: '0 auto' }}>
            Parce que le succès ne se mesure pas qu&apos;en euros. C&apos;est un art de vivre, une posture, une élégance au quotidien.
          </p>
        </div>
      </section>

      {/* Quote */}
      <div style={{ background: C.crimson, padding: '64px 32px' }}>
        <Reveal><blockquote style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center', fontFamily: "Fraunces, Georgia, serif", fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.3rem,2.8vw,2.2rem)', color: C.peach, lineHeight: 1.5 }}>
          &ldquo;Le vrai luxe n&apos;est pas ce que vous possédez, c&apos;est la liberté de choisir comment vous vivez.&rdquo;
          <cite style={{ display: 'block', marginTop: 20, fontSize: '0.65rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: `${C.peachLight}55`, fontStyle: 'normal', fontFamily: "Cormorant Garamond, Georgia, serif" }}>— Éclat & Ambition</cite>
        </blockquote></Reveal>
      </div>

      {/* Grid */}
      <section style={{ padding: '80px 32px' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 2 }}>
          {ARTICLES.map((a, i) => (
            <Reveal key={i} delay={i * 0.09} dir={i%2?'right':'left'}>
              <div className="card-hover" style={{ background: a.bg, padding: '48px 36px', borderRight: `1px solid ${C.crimson}10`, cursor: 'pointer' }}>
                <img src={a.image} alt={a.cat} style={{width: '3rem', height: '3rem', marginBottom: 20}} />
                <span style={{ fontSize: '0.62rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: `${C.crimson}60`, display: 'block', marginBottom: 12 }}>{a.cat}</span>
                <h3 style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '1.3rem', fontWeight: 700, color: C.crimson, marginBottom: 12, lineHeight: 1.3 }}>{a.title}</h3>
                <p style={{ color: `${C.dark}65`, fontStyle: 'italic', lineHeight: 1.7, fontSize: '0.92rem', marginBottom: 28 }}>{a.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.62rem', color: `${C.crimson}50`, letterSpacing: '0.2em', textTransform: 'uppercase' }}>{a.time} de lecture</span>
                  <span style={{ fontSize: '0.62rem', color: C.crimson, letterSpacing: '0.2em', textTransform: 'uppercase' }}>→</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: C.peachLight, padding: '100px 32px', textAlign: 'center' }}>
        <Reveal>
          <h2 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 800, fontSize: 'clamp(2rem,4vw,3.5rem)', color: C.crimson, marginBottom: 36, letterSpacing: '-0.02em' }}>
            Prêt(e) à élever<br /><span style={{ fontStyle: 'italic', fontWeight: 300 }}>votre lifestyle ?</span>
          </h2>
          <Link href="/formation" className="btn-crimson">Accéder à la Formation</Link>
        </Reveal>
      </section>
    </div>
  );
}
