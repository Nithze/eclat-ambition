'use client';
import { useRef, useEffect, ReactNode, useState } from 'react';

const C = { cream: '#FFF1E8', peachLight: '#FFDBC2', peach: '#FFBF92', crimson: '#680404', dark: '#3d0202' };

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

interface Formation {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  originalPrice?: number;
  duration: string;
  level: string;
  modules: string[];
  stripeLink: string;
  features: string[];
  image?: string;
}

const DEFAULT_FORMATIONS: Formation[] = [
  {
    id: '1',
    title: 'Formation Business en Ligne',
    subtitle: 'Maîtrisez la revente numérique',
    description: 'Le programme complet pour transformer votre vie grâce à la revente numérique et le développement personnel. Apprenez les stratégies qui ont fait le succès de nombreux entrepreneurs.',
    price: 297,
    originalPrice: 497,
    duration: '30h de contenu',
    level: 'Débutant à Intermédiaire',
    stripeLink: 'https://buy.stripe.com/test_business_123',
    features: [
      '6 modules complets (30h+ de contenu)',
      'Accès à la communauté privée',
      'Sessions Q&A en direct mensuelles',
      'Ressources & templates exclusifs',
      'Support par email pendant 3 mois'
    ],
    modules: [
      'Les Fondations - Mindset et positionnement',
      'Les Modèles Économiques - 4 piliers de la revente',
      'Acquisition & Trafic - Maîtriser les réseaux sociaux',
      'Conversion & Vente - Psychologie de l\'achat',
      'Automatisation - Business en pilote automatique',
      'Scale & Empire - Multiplier ses revenus'
    ]
  },
  {
    id: '2',
    title: 'Formation Développement Personnel',
    subtitle: 'Devenez la meilleure version de vous-même',
    description: 'Un programme intensif pour développer votre mentalité d\'entrepreneur, votre discipline et votre capacité à atteindre vos objectifs les plus ambitieux.',
    price: 197,
    originalPrice: 347,
    duration: '20h de contenu',
    level: 'Tous niveaux',
    stripeLink: 'https://buy.stripe.com/test_personal_456',
    features: [
      '5 modules de développement personnel',
      'Exercices pratiques quotidiens',
      'Accès au groupe de soutien',
      'Sessions de coaching collectif',
      'Ressources bonus exclusives',
      'Garantie satisfaction 30 jours'
    ],
    modules: [
      'Mentalité d\'Entrepreneur - Le mindset gagnant',
      'Discipline & Habitudes - Routines de milliardaires',
      'Gestion du Temps - Productivité maximale',
      'Intelligence Émotionnelle - Maîtriser ses émotions',
      'Vision & Objectifs - Créer son plan d\'action'
    ]
  },
  {
    id: '3',
    title: 'Formation Marketing Digital',
    subtitle: 'Dominez les réseaux sociaux',
    description: 'Apprenez à créer du contenu viral, à développer votre audience et à monétiser vos compétences sur les plateformes sociales.',
    price: 247,
    originalPrice: 397,
    duration: '25h de contenu',
    level: 'Intermédiaire',
    stripeLink: 'https://buy.stripe.com/test_marketing_789',
    features: [
      'Stratégies de contenu viral',
      'Growth hacking sur les réseaux',
      'Monétisation de l\'audience',
      'Outils et automation',
      'Études de cas réels',
      'Templates et ressources'
    ],
    modules: [
      'Contenu Viral - Créer ce qui marche',
      'Audience Building - Développer rapidement',
      'Monétisation - Transformer les followers en revenus',
      'Automation - Systèmes qui travaillent pour vous',
      'Analytics - Mesurer et optimiser',
      'Scale - Du petit au grand compte'
    ]
  }
];

export default function FormationPage() {
  const [formations, setFormations] = useState<Formation[]>(DEFAULT_FORMATIONS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFormations() {
      try {
        const response = await fetch('/api/formations');
        const data = await response.json();

        if (response.ok && Array.isArray(data)) {
          setFormations(data.map((item: any) => ({
            id: String(item.id),
            title: item.title || '',
            subtitle: item.subtitle || '',
            description: item.description || '',
            price: Number(item.price) || 0,
            originalPrice: item.original_price != null ? Number(item.original_price) : undefined,
            duration: item.duration || '',
            level: item.level || '',
            stripeLink: item.stripe_link || '',
            modules: Array.isArray(item.modules) ? item.modules : item.modules ? JSON.parse(item.modules) : [],
            features: Array.isArray(item.features) ? item.features : item.features ? JSON.parse(item.features) : [],
            image: item.image_url || undefined,
          })));
        } else {
          setFormations(DEFAULT_FORMATIONS);
        }
      } catch (error) {
        console.error('Erreur chargement formations:', error);
        setFormations(DEFAULT_FORMATIONS);
      } finally {
        setLoading(false);
      }
    }

    loadFormations();
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: C.cream }}>
      {/* Hero */}
      <section style={{ paddingTop: 180, paddingBottom: 120, background: `linear-gradient(135deg, ${C.cream} 0%, ${C.peachLight} 100%)`, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', fontFamily: "Fraunces, Georgia, serif", fontSize: 'min(40vw, 380px)', color: `${C.crimson}05`, fontStyle: 'italic', fontWeight: 900, pointerEvents: 'none', userSelect: 'none', lineHeight: 1 }}>F</div>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: `${C.crimson}70`, display: 'block', marginBottom: 20 }}>Programme Exclusif</span>
          <h1 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 900, fontSize: 'clamp(4rem,10vw,8rem)', color: C.crimson, letterSpacing: '-0.04em', lineHeight: .9, marginBottom: 32 }}>Nos Formations</h1>
          <p style={{ color: `${C.dark}70`, fontStyle: 'italic', fontSize: '1.15rem', maxWidth: 520, margin: '0 auto 48px', lineHeight: 1.7 }}>
            Découvrez nos programmes complets pour maîtriser le business en ligne et le développement personnel.
          </p>
        </div>
      </section>

      {/* Formations Grid */}
      <section style={{ padding: '100px 32px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 40 }}>
            {formations.map((formation, index) => (
              <Reveal key={formation.id} delay={index * 0.1}>
                <div style={{ background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: `0 20px 40px ${C.crimson}15`, border: `2px solid ${C.peachLight}` }}>
                  {/* Header */}
                  <div style={{ background: `linear-gradient(135deg, ${C.crimson} 0%, ${C.dark} 100%)`, padding: '40px 32px', color: C.cream }}>
                    <div style={{ fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.8, marginBottom: 12 }}>{formation.subtitle}</div>
                    <h3 style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '1.8rem', fontWeight: 700, marginBottom: 16, lineHeight: 1.2 }}>{formation.title}</h3>
                    <p style={{ opacity: 0.9, fontSize: '1rem', lineHeight: 1.6 }}>{formation.description}</p>
                  </div>

                  {/* Details */}
                  <div style={{ padding: '32px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 32 }}>
                      <div style={{ textAlign: 'center', padding: 16, background: C.peachLight, borderRadius: 8 }}>
                        <div style={{ fontSize: '0.8rem', color: `${C.dark}60`, marginBottom: 4 }}>Durée</div>
                        <div style={{ fontWeight: 600, color: C.dark }}>{formation.duration}</div>
                      </div>
                      <div style={{ textAlign: 'center', padding: 16, background: C.peachLight, borderRadius: 8 }}>
                        <div style={{ fontSize: '0.8rem', color: `${C.dark}60`, marginBottom: 4 }}>Niveau</div>
                        <div style={{ fontWeight: 600, color: C.dark }}>{formation.level}</div>
                      </div>
                    </div>

                    {/* Modules */}
                    <div style={{ marginBottom: 32 }}>
                      <h4 style={{ color: C.dark, fontWeight: 600, marginBottom: 16, fontSize: '1.1rem' }}>Au programme :</h4>
                      <ul style={{ listStyle: 'none', padding: 0 }}>
                        {formation.modules.slice(0, 4).map((module, i) => (
                          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 8 }}>
                            <span style={{ color: C.crimson, fontSize: '1.2rem', lineHeight: 1 }}>•</span>
                            <span style={{ color: `${C.dark}75`, fontSize: '0.9rem', lineHeight: 1.4 }}>{module}</span>
                          </li>
                        ))}
                        {formation.modules.length > 4 && (
                          <li style={{ color: `${C.dark}60`, fontSize: '0.9rem', fontStyle: 'italic' }}>
                            +{formation.modules.length - 4} autres modules...
                          </li>
                        )}
                      </ul>
                    </div>

                    {/* Features */}
                    <div style={{ marginBottom: 32 }}>
                      <h4 style={{ color: C.dark, fontWeight: 600, marginBottom: 16, fontSize: '1.1rem' }}>Inclus :</h4>
                      <div style={{ display: 'grid', gap: 8 }}>
                        {formation.features.slice(0, 3).map((feature, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ color: C.crimson, fontSize: '1rem' }}>✓</span>
                            <span style={{ color: `${C.dark}75`, fontSize: '0.9rem' }}>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pricing */}
                    <div style={{ textAlign: 'center', marginBottom: 24 }}>
                      {formation.originalPrice && (
                        <div style={{ textDecoration: 'line-through', color: `${C.dark}50`, fontSize: '1.2rem', marginBottom: 4 }}>
                          {formation.originalPrice}€
                        </div>
                      )}
                      <div style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '3rem', fontWeight: 900, color: C.crimson, lineHeight: 1 }}>
                        {formation.price}€
                      </div>
                      <div style={{ color: `${C.dark}60`, fontSize: '0.9rem', marginTop: 4 }}>Paiement unique</div>
                    </div>

                    {/* CTA */}
                    <a
                      href={formation.stripeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-crimson"
                      style={{ width: '100%', textAlign: 'center', display: 'block', padding: '16px 0', fontSize: '1rem', fontWeight: 600 }}
                    >
                      S'inscrire maintenant →
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section style={{ background: C.crimson, padding: '100px 32px', textAlign: 'center' }}>
        <Reveal>
          <h2 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 800, fontSize: 'clamp(2rem,4vw,3.5rem)', color: C.cream, marginBottom: 24 }}>
            Prêt à <span style={{ fontStyle: 'italic', fontWeight: 300, color: C.peach }}>commencer ?</span>
          </h2>
          <p style={{ color: `${C.peachLight}80`, fontSize: '1.15rem', maxWidth: 600, margin: '0 auto 48px', lineHeight: 1.7 }}>
            Choisissez la formation qui correspond à vos objectifs et commencez votre transformation dès aujourd'hui.
          </p>
          <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#formations" className="btn-outline" style={{ background: 'transparent', border: `2px solid ${C.peach}`, color: C.peach, padding: '16px 32px' }}>
              Voir les formations
            </a>
            <a href="/contact" className="btn-crimson" style={{ padding: '16px 32px' }}>
              Nous contacter
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
