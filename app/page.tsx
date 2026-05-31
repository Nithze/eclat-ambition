'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const C = {
  cream: '#FFF1E8',
  peachLight: '#FFDBC2',
  peach: '#FFBF92',
  crimson: '#680404',
  dark: '#3d0202',
  gold: '#C9A96E',
};

const S = {
  section: { maxWidth: 1240, margin: '0 auto', padding: '0 32px' } as React.CSSProperties,
  label: { fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase' as const, color: `${C.crimson}80`, display: 'block', marginBottom: 16 },
  h2: { fontFamily: 'Fraunces, Georgia, serif', fontWeight: 800, letterSpacing: '-0.025em', color: C.crimson } as React.CSSProperties,
};

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Reveal({ children, delay = 0, dir = 'up' }: { children: React.ReactNode; delay?: number; dir?: 'up'|'left'|'right'|'scale' }) {
  const { ref, visible } = useInView();
  const init = { up: 'translateY(50px)', left: 'translateX(-50px)', right: 'translateX(50px)', scale: 'scale(.88)' }[dir];
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : init, transition: `opacity .9s ease ${delay}s, transform .9s cubic-bezier(.23,1,.32,1) ${delay}s` }}>
      {children}
    </div>
  );
}

const MARQUEE = ['Revente Numérique', 'Développement Personnel', 'Empire Digital', 'Lifestyle Élégant', 'Ambition Sans Limites', 'Éclat & Audace'];

interface BlogPreview { id: string; cat: string; title: string; excerpt: string; date: string; time: string; hue: string; position?: number; }

export default function Home() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [posts, setPosts] = useState<BlogPreview[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      try {
        const response = await fetch('/api/blog');
        const data = await response.json();

        if (response.ok && Array.isArray(data)) {
          setPosts(data.slice(0, 3).map((post: any) => ({
            id: String(post.id),
            cat: post.category || 'Business',
            title: post.title || '',
            excerpt: post.excerpt || '',
            date: post.published_at
              ? new Date(post.published_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
              : post.date || '',
            time: post.read_time || post.readTime || '5 min',
            hue: post.hue != null ? String(post.hue) : String(Math.floor(Math.random() * 40) + 10),
            position: typeof post.position === 'number' ? post.position : undefined,
          })));
        }
      } catch (error) {
        console.error('Erreur chargement preview blog:', error);
      } finally {
        setLoadingPosts(false);
      }
    }
    loadPosts();
  }, []);
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    setTimeout(() => setReady(true), 80);
    const m = (e: MouseEvent) => setMouse({ x: e.clientX / window.innerWidth - .5, y: e.clientY / window.innerHeight - .5 });
    window.addEventListener('mousemove', m);
    return () => window.removeEventListener('mousemove', m);
  }, []);

  const heroStyle = (delay: number): React.CSSProperties => ({
    opacity: ready ? 1 : 0,
    transform: ready ? 'none' : 'translateY(40px)',
    transition: `opacity .9s ease ${delay}s, transform .9s cubic-bezier(.23,1,.32,1) ${delay}s`,
  });

  return (
    <div style={{ background: C.cream }}>

      {/* ══════════ HERO ══════════ */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', background: `linear-gradient(135deg, ${C.cream} 0%, ${C.peachLight} 55%, ${C.peach} 100%)` }}>

        {/* Animated bg blobs */}
        <div className="blob" style={{ position: 'absolute', width: 700, height: 700, background: `radial-gradient(ellipse, ${C.crimson}28 0%, transparent 70%)`, top: '-10%', right: '-12%', transform: `translate(${mouse.x * -28}px, ${mouse.y * -20}px)`, transition: 'transform .8s ease', pointerEvents: 'none' }} />
        <div className="blob" style={{ position: 'absolute', width: 450, height: 450, background: `radial-gradient(ellipse, ${C.gold}30 0%, transparent 70%)`, bottom: '0%', left: '-8%', animationDelay: '4s', transform: `translate(${mouse.x * 18}px, ${mouse.y * 12}px)`, transition: 'transform 1.1s ease', pointerEvents: 'none' }} />

        {/* Grid lines */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {[...Array(9)].map((_, i) => <div key={i} style={{ position: 'absolute', left: `${i * 12.5}%`, top: 0, bottom: 0, borderLeft: `1px solid ${C.crimson}09` }} />)}
        </div>

        {/* Giant decorative letters */}
        <div className="float-anim" style={{ position: 'absolute', top: '18%', left: '5%', fontFamily: "Fraunces, Georgia, serif", fontSize: 'clamp(100px,15vw,180px)', color: `${C.crimson}12`, fontStyle: 'italic', fontWeight: 900, lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>É</div>
        <div className="float-slow" style={{ position: 'absolute', bottom: '15%', right: '5%', fontFamily: "Fraunces, Georgia, serif", fontSize: 'clamp(80px,12vw,150px)', color: `${C.crimson}10`, fontStyle: 'italic', fontWeight: 900, lineHeight: 1, pointerEvents: 'none', userSelect: 'none', animationDelay: '3s' }}>A</div>

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 24px', maxWidth: 900 }}>
          <div style={heroStyle(0.2)}>
            <span style={{ fontSize: '0.65rem', letterSpacing: '0.45em', textTransform: 'uppercase', color: `${C.crimson}70`, marginBottom: 24, display: 'block' }}>Bienvenue dans l&apos;univers</span>
          </div>

          <div style={heroStyle(0.45)}>
            <h1 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 900, fontSize: 'clamp(4rem,12vw,9rem)', lineHeight: .88, letterSpacing: '-0.035em', color: C.crimson, marginBottom: 24 }}>
              Éclat
              <span style={{ display: 'block', fontStyle: 'italic', fontWeight: 300 }}>&amp;</span>
              Ambition
            </h1>
          </div>

          <div style={heroStyle(0.72)}>
            <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.1rem,2.2vw,1.5rem)', color: `${C.dark}90`, maxWidth: 620, margin: '0 auto 48px', lineHeight: 1.65 }}>
              Découvrez l&apos;art de la revente numérique et du développement personnel pour transformer votre lifestyle et bâtir un empire digital avec élégance
            </p>
          </div>

          <div style={{ ...heroStyle(1.0), display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/blog" className="btn-crimson">Découvrir le Blog</Link>
            <Link href="/formation" className="btn-outline">Ma Formation</Link>
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{ ...heroStyle(1.5), position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, color: `${C.crimson}50` }}>
          <span style={{ fontSize: '0.6rem', letterSpacing: '0.4em', textTransform: 'uppercase' }}>Défiler</span>
          <div className="float-slow" style={{ width: 1, height: 60, background: `linear-gradient(to bottom, ${C.crimson}50, transparent)` }} />
        </div>
      </section>

      {/* ══════════ MARQUEE ══════════ */}
      <div style={{ background: C.crimson, padding: '20px 0', overflow: 'hidden' }}>
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <span key={i} style={{ fontFamily: "Fraunces, Georgia, serif", fontStyle: 'italic', fontSize: '1.4rem', color: C.peach, margin: '0 36px', display: 'inline-flex', alignItems: 'center', gap: 28 }}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ══════════ INTRO ══════════ */}
      <section style={{ padding: '120px 0' }}>
        <div style={{ ...S.section, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 80, alignItems: 'center' }}>
          <Reveal dir="left">
            <span style={S.label}>Notre Vision</span>
            <h2 style={{ ...S.h2, fontSize: 'clamp(2.8rem,5vw,4.5rem)', lineHeight: 1.1, marginBottom: 28 }}>
              L&apos;Élégance<br />
              <span style={{ fontStyle: 'italic', fontWeight: 300 }}>comme stratégie</span>
            </h2>
            <p style={{ fontStyle: 'italic', color: `${C.dark}70`, fontSize: '1.1rem', lineHeight: 1.8, marginBottom: 16 }}>
              Nous croyons que le succès digital ne doit pas sacrifier l&apos;esthétique. Chez Éclat & Ambition, nous fusionnons ambition entrepreneuriale et art de vivre raffiné.
            </p>
            <p style={{ color: `${C.dark}60`, lineHeight: 1.8, marginBottom: 36 }}>
              Chaque contenu, chaque stratégie, chaque conseil est pensé pour ceux qui refusent de choisir entre réussite et élégance.
            </p>
            <div className="draw-line" style={{ height: 1, background: `linear-gradient(to right, ${C.crimson}, transparent)` }} />
          </Reveal>

          <Reveal dir="right" delay={0.2}>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, background: C.peach, transform: 'rotate(3.5deg) translate(12px,-12px)', zIndex: 0 }} />
              <div style={{ position: 'absolute', inset: 0, background: C.peachLight, transform: 'rotate(1.5deg) translate(6px,-6px)', zIndex: 1 }} />
              <div style={{ position: 'relative', zIndex: 2, background: C.cream, border: `1px solid ${C.crimson}18`, padding: '48px 40px' }}>
                <img src="/images/star.svg" alt="star" style={{width: '3.5rem', height: '3.5rem', marginBottom: 20}} />
                <h3 style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '1.6rem', fontWeight: 700, color: C.crimson, marginBottom: 20 }}>Pourquoi nous ?</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {['Stratégies éprouvées de revente numérique', 'Développement personnel orienté résultats', "Communauté d'entrepreneurs ambitieux", 'Contenu exclusif lifestyle & business'].map((item, i) => (
                    <li key={i} style={{ display: 'flex', gap: 12, color: `${C.dark}75`, lineHeight: 1.5 }}>
                      <span style={{ color: C.crimson, flexShrink: 0, marginTop: 3 }}>◆</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════ BLOG PREVIEW ══════════ */}
      <section style={{ padding: '100px 0', background: `linear-gradient(180deg, ${C.cream} 0%, ${C.peachLight} 100%)` }}>
        <div style={S.section}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 72 }}>
              <span style={S.label}>Derniers Articles</span>
              <h2 style={{ ...S.h2, fontSize: 'clamp(2.5rem,4.5vw,4rem)' }}>
                Le Blog <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Éclat</span>
              </h2>
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
            {posts.length > 0 ? posts.map((post, i) => (
              <Reveal key={post.id} delay={i * 0.14}>
                <Link href={`/blog/${post.id}`} style={{ textDecoration: 'none', display: 'block' }}>
                  <div className="card-hover" style={{ background: C.cream, overflow: 'hidden', borderLeft: `3px solid ${C.crimson}` }}>
                    {/* Card image area */}
                    <div style={{ height: 200, background: `hsl(${post.hue}, 65%, ${92 - i * 4}%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                      <span style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '7rem', color: `${C.crimson}18`, fontStyle: 'italic', fontWeight: 900 }}>{post.cat[0]}</span>
                      <span style={{ position: 'absolute', top: 14, left: 14, fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', background: C.crimson, color: C.cream, padding: '5px 12px' }}>{post.cat}</span>
                    </div>
                    <div style={{ padding: '28px 28px 32px' }}>
                      <div style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: `${C.crimson}55`, marginBottom: 12, display: 'flex', gap: 12 }}>
                        <span>{post.date}</span><span>·</span><span>{post.time}</span>
                      </div>
                      <h3 style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '1.15rem', fontWeight: 700, color: C.crimson, lineHeight: 1.35, marginBottom: 12 }}>{post.title}</h3>
                      <p style={{ color: `${C.dark}65`, fontSize: '0.9rem', lineHeight: 1.7, fontStyle: 'italic' }}>{post.excerpt}</p>
                      <div style={{ marginTop: 20, fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.crimson, display: 'flex', alignItems: 'center', gap: 8 }}>
                        Lire l&apos;article <span style={{ transition: 'transform .3s' }}>→</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            )) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '80px 0', color: `${C.crimson}60`, fontStyle: 'italic' }}>
                {loadingPosts ? 'Chargement des articles...' : 'Aucun article disponible pour le moment.'}
              </div>
            )}
          </div>

          <Reveal delay={0.4}>
            <div style={{ textAlign: 'center', marginTop: 56 }}>
              <Link href="/blog" className="btn-outline" style={{ fontFamily: "Fraunces, Georgia, serif", fontStyle: 'italic', fontSize: '1.1rem' }}>
                Voir tous les articles →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section style={{ background: C.crimson, padding: '80px 32px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 48, textAlign: 'center' }}>
          {[['10K+', 'Abonnés'], ['200+', 'Articles publiés'], ['50+', 'Formations'], ['95%', 'Satisfaction']].map(([num, lbl], i) => (
            <Reveal key={i} delay={i * 0.09}>
              <div style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: 'clamp(2.5rem,4vw,3.5rem)', fontWeight: 900, color: C.peach, marginBottom: 8 }}>{num}</div>
              <div style={{ fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: `${C.peachLight}70` }}>{lbl}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ══════════ LIFESTYLE ══════════ */}
      <section style={{ padding: '120px 0' }}>
        <div style={S.section}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 72 }}>
              <span style={S.label}>Art de Vivre</span>
              <h2 style={{ ...S.h2, fontSize: 'clamp(2.5rem,4.5vw,4rem)' }}>
                Le <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Lifestyle</span> Éclat
              </h2>
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 0 }}>
            {[
              { title: 'Rituels du Matin', desc: 'Des habitudes qui façonnent les empires', image: '/images/sunrise.svg', bg: C.peachLight },
              { title: 'Style & Élégance', desc: 'Paraître à la hauteur de ses ambitions', image: '/images/diamond.svg', bg: C.peach },
              { title: 'Mindset Vainqueur', desc: 'La psychologie du succès digital', image: '/images/brain.svg', bg: C.cream },
              { title: 'Réseau & Influence', desc: 'Construire des connexions qui comptent', image: '/images/handshake.svg', bg: C.peachLight },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.1} dir={i % 2 ? 'right' : 'left'}>
                <Link href="/lifestyle" style={{ display: 'block', padding: '56px 36px', background: item.bg, borderRight: i < 3 ? `1px solid ${C.crimson}12` : 'none', textDecoration: 'none', transition: 'background .4s, transform .4s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = C.peach; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = item.bg; }}>
                  <img src={item.image} alt={item.title} style={{width: '3rem', height: '3rem', marginBottom: 20}} className="float-slow" />
                  <h3 style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '1.35rem', fontWeight: 700, color: C.crimson, marginBottom: 10 }}>{item.title}</h3>
                  <p style={{ color: `${C.dark}65`, fontStyle: 'italic', lineHeight: 1.6, marginBottom: 24 }}>{item.desc}</p>
                  <div style={{ width: 32, height: 1, background: C.crimson, transition: 'width .5s' }} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ NEWSLETTER ══════════ */}
      <section style={{ background: C.dark, padding: '120px 32px', position: 'relative', overflow: 'hidden' }}>
        <div className="blob" style={{ position: 'absolute', top: '-20%', left: '-10%', width: 500, height: 500, background: `radial-gradient(ellipse, ${C.peach}28 0%, transparent 70%)`, pointerEvents: 'none' }} />
        <div className="blob" style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: 400, height: 400, background: `radial-gradient(ellipse, ${C.crimson}40 0%, transparent 70%)`, animationDelay: '5s', pointerEvents: 'none' }} />
        <Reveal>
          <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>
            <span style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: `${C.peach}60`, display: 'block', marginBottom: 20 }}>Rejoindre l&apos;empire</span>
            <h2 style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: 'clamp(2.2rem,5vw,4rem)', fontWeight: 800, color: C.cream, lineHeight: 1.15, marginBottom: 20, letterSpacing: '-0.02em' }}>
              Recevez l&apos;élégance<br /><span style={{ fontStyle: 'italic', fontWeight: 300, color: C.peach }}>directement en boîte</span>
            </h2>
            <p style={{ color: `${C.peachLight}65`, fontSize: '1.05rem', fontStyle: 'italic', marginBottom: 48, lineHeight: 1.7 }}>
              Stratégies exclusives, contenus premium et invitations aux formations — réservés à notre communauté.
            </p>
            <div style={{ display: 'flex', gap: 0, maxWidth: 500, margin: '0 auto' }}>
              <input type="email" placeholder="votre@email.com" value={email} onChange={e => setEmail(e.target.value)}
                style={{ flex: 1, padding: '16px 20px', background: 'rgba(255,219,194,.1)', border: `1px solid rgba(255,191,146,.25)`, borderRight: 'none', color: C.cream, fontFamily: 'inherit', fontSize: '1rem', outline: 'none' }} />
              <button className="btn-crimson" style={{ background: C.peach, color: C.dark, fontWeight: 700, flexShrink: 0, padding: '16px 32px', border: 'none' }}>
                S&apos;abonner
              </button>
            </div>
          </div>
        </Reveal>
      </section>

    </div>
  );
}
