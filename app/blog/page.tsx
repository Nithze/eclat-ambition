'use client';
import { useState, useRef, useEffect, ReactNode } from 'react';

const C = { cream: '#FFF1E8', peachLight: '#FFDBC2', peach: '#FFBF92', crimson: '#680404', dark: '#3d0202' };

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.style.opacity = '0'; el.style.transform = 'translateY(40px)';
    el.style.transition = `opacity .8s ease ${delay}s, transform .8s cubic-bezier(.23,1,.32,1) ${delay}s`;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'none'; obs.disconnect(); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return <div ref={ref}>{children}</div>;
}

interface Post { id: string; category: string; title: string; excerpt: string; date: string; readTime: string; hue?: number; position?: number; }
const INIT_POSTS: Post[] = [
  { id: '1', category: 'Business', title: 'Les 7 secrets de la revente numérique en 2025', excerpt: 'Découvrez les stratégies qui ont transformé des amateurs en experts de la revente digitale avec élégance et méthode.', date: '15 Jan 2025', readTime: '5 min', hue: 10 },
  { id: '2', category: 'Lifestyle', title: 'Comment créer une routine matinale de milliardaire', excerpt: 'La discipline est la clé du succès. Voici comment structurer vos matinées pour maximiser votre potentiel et votre énergie.', date: '08 Jan 2025', readTime: '7 min', hue: 22 },
  { id: '3', category: 'Mindset', title: "Automatiser ses revenus : le guide ultime", excerpt: "L'automatisation n'est pas un mythe. Découvrez comment faire travailler votre argent pendant que vous dormez.", date: '02 Jan 2025', readTime: '10 min', hue: 35 },
];
const CATS = ['Tous', 'Business', 'Lifestyle', 'Mindset', 'Stratégie'];

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[]>(INIT_POSTS);
  const [filter, setFilter] = useState('Tous');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      try {
        const response = await fetch('/api/blog');
        const data = await response.json();

        if (response.ok && Array.isArray(data)) {
          setPosts(data.map((post: any) => ({
            id: String(post.id),
            category: post.category || 'Business',
            title: post.title || '',
            excerpt: post.excerpt || '',
            date: post.published_at
              ? new Date(post.published_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
              : post.date || '',
            readTime: post.read_time || post.readTime || '5 min',
            position: typeof post.position === 'number' ? post.position : undefined,
            hue: typeof post.hue === 'number' ? post.hue : Math.floor(Math.random() * 40) + 5,
          })));
        } else {
          setPosts(INIT_POSTS);
        }
      } catch (error) {
        console.error('Erreur chargement blog:', error);
        setPosts(INIT_POSTS);
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  const filtered = filter === 'Tous' ? posts : posts.filter(p => p.category === filter);

  return (
    <div style={{ minHeight: '100vh', background: C.cream }}>
      {/* Hero */}
      <section style={{ paddingTop: 160, paddingBottom: 100, textAlign: 'center', background: `linear-gradient(135deg, ${C.peachLight} 0%, ${C.cream} 100%)`, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, fontFamily: "Fraunces, Georgia, serif", fontSize: 'clamp(120px,20vw,280px)', color: `${C.crimson}06`, lineHeight: 1, pointerEvents: 'none', userSelect: 'none', fontStyle: 'italic', fontWeight: 900 }}>B</div>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: `${C.crimson}70`, display: 'block', marginBottom: 20 }}>Nos Articles</span>
          <h1 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 900, fontSize: 'clamp(4rem,10vw,8rem)', color: C.crimson, letterSpacing: '-0.04em', lineHeight: .9, marginBottom: 24 }}>Le Blog</h1>
          <p style={{ color: `${C.dark}70`, fontStyle: 'italic', fontSize: '1.15rem', maxWidth: 480, margin: '0 auto' }}>Stratégies, inspirations et secrets pour bâtir votre empire avec style</p>
        </div>
      </section>

      {/* Sticky toolbar */}
      <div style={{ position: 'sticky', top: 72, zIndex: 500, background: 'rgba(255,241,232,.96)', backdropFilter: 'blur(20px)', borderBottom: `1px solid ${C.crimson}12`, padding: '16px 32px' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {CATS.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)} style={{ fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', padding: '8px 18px', background: filter === cat ? C.crimson : 'transparent', color: filter === cat ? C.cream : C.crimson, border: `1px solid ${C.crimson}40`, cursor: 'pointer', transition: 'all .3s', fontFamily: 'inherit' }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section style={{ padding: '80px 32px' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          {filtered.length === 0
            ? <div style={{ textAlign: 'center', padding: '80px 0', color: `${C.crimson}50`, fontStyle: 'italic', fontSize: '1.2rem' }}>Aucun article dans cette catégorie...</div>
            : <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 28 }}>
                {filtered.map((post, i) => (
                  <Reveal key={post.id} delay={i * 0.08}>
                    <div className="card-hover" style={{ background: C.cream, borderLeft: `3px solid ${C.crimson}`, overflow: 'hidden' }}>
                      <div style={{ height: 180, background: `hsl(${post.hue ?? 15}, 60%, ${92 - (i % 3) * 4}%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                        <span style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '6rem', color: `${C.crimson}14`, fontStyle: 'italic', fontWeight: 900 }}>{String(post.position && post.position > 0 ? post.position : i + 1).padStart(2, '0')}</span>
                        <span style={{ position: 'absolute', top: 14, left: 14, fontSize: '0.58rem', letterSpacing: '0.15em', textTransform: 'uppercase', background: C.crimson, color: C.cream, padding: '5px 12px' }}>{post.category}</span>
                      </div>
                      <div style={{ position: 'absolute', top: 14, right: 14, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', background: C.peach, color: C.dark, padding: '6px 10px', borderRadius: 4 }}>
                        {String(post.position && post.position > 0 ? post.position : i + 1).padStart(2, '0')}
                      </div>
                      <div style={{ padding: '28px 28px 32px' }}>
                        <div style={{ fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: `${C.crimson}55`, marginBottom: 12, display: 'flex', gap: 10 }}>
                          <span>{post.date}</span><span>·</span><span>{post.readTime}</span>
                        </div>
                        <h3 style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '1.1rem', fontWeight: 700, color: C.crimson, lineHeight: 1.35, marginBottom: 12 }}>{post.title}</h3>
                        <p style={{ color: `${C.dark}65`, fontSize: '0.88rem', lineHeight: 1.7, fontStyle: 'italic' }}>{post.excerpt}</p>
                        <div style={{ marginTop: 20, fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.crimson }}>Lire →</div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
          }
        </div>
      </section>
    </div>
  );
}
