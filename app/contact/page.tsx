'use client';
import { useState, useRef, useEffect, ReactNode } from 'react';

const C = { cream: '#FFF1E8', peachLight: '#FFDBC2', peach: '#FFBF92', crimson: '#680404', dark: '#3d0202' };
const CALENDLY_URL = 'https://calendly.com/ton-compte/30min';
const EMAILJS = { serviceId: 'YOUR_SERVICE_ID', templateId: 'YOUR_TEMPLATE_ID', publicKey: 'YOUR_PUBLIC_KEY' };

function Reveal({ children, delay = 0, dir = 'up' }: { children: ReactNode; delay?: number; dir?: 'up'|'left'|'right' }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const t = { up: 'translateY(40px)', left: 'translateX(-40px)', right: 'translateX(40px)' }[dir];
    el.style.opacity = '0'; el.style.transform = t;
    el.style.transition = `opacity .8s ease ${delay}s, transform .8s cubic-bezier(.23,1,.32,1) ${delay}s`;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.style.opacity='1'; el.style.transform='none'; obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el); return () => obs.disconnect();
  }, [delay, dir]);
  return <div ref={ref}>{children}</div>;
}

const iStyle: React.CSSProperties = { width: '100%', padding: '14px 18px', background: 'rgba(255,219,194,.35)', border: `1px solid rgba(104,4,4,.2)`, color: '#3d0202', fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: '1rem', outline: 'none', transition: 'border-color .3s' };

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle'|'sending'|'ok'|'err'>('idle');
  const [showCal, setShowCal] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) { setStatus('err'); return; }
    setStatus('sending');
    try {
      const { default: ejs } = await import('@emailjs/browser');
      await ejs.send(EMAILJS.serviceId, EMAILJS.templateId, { from_name: form.name, from_email: form.email, subject: form.subject, message: form.message }, EMAILJS.publicKey);
      setStatus('ok'); setForm({ name: '', email: '', subject: '', message: '' });
    } catch { setStatus('err'); }
  };

  return (
    <div style={{ minHeight: '100vh', background: C.cream }}>
      {/* Hero */}
      <section style={{ paddingTop: 160, paddingBottom: 100, background: `linear-gradient(135deg, ${C.dark} 0%, ${C.crimson} 100%)`, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: 500, height: 500, background: `radial-gradient(ellipse, ${C.peach}1a 0%, transparent 70%)`, borderRadius: '50%' }} />
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 2 }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: `${C.peach}60`, display: 'block', marginBottom: 20 }}>Entrons en contact</span>
          <h1 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 900, fontSize: 'clamp(4rem,10vw,8rem)', color: C.cream, letterSpacing: '-0.04em', lineHeight: .9, marginBottom: 28 }}>Contact</h1>
          <p style={{ color: `${C.peachLight}65`, fontStyle: 'italic', fontSize: '1.15rem', maxWidth: 480, lineHeight: 1.7 }}>
            Une question, une collaboration ou simplement envie d&apos;échanger ? Nous sommes là.
          </p>
        </div>
      </section>

      {/* Two columns */}
      <section style={{ padding: '100px 32px' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 80 }}>

          {/* LEFT — email form */}
          <Reveal dir="left">
            <span style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: `${C.crimson}70`, display: 'block', marginBottom: 16 }}>Envoyer un message</span>
            <h2 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 800, fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', color: C.crimson, marginBottom: 40 }}>Écrivez-nous</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label style={{ fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: `${C.crimson}60`, display: 'block', marginBottom: 8 }}>Prénom *</label>
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Votre prénom" style={iStyle} />
              </div>
              <div>
                <label style={{ fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: `${C.crimson}60`, display: 'block', marginBottom: 8 }}>Email *</label>
                <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="votre@email.com" style={iStyle} />
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: `${C.crimson}60`, display: 'block', marginBottom: 8 }}>Sujet</label>
              <input value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} placeholder="L'objet de votre message" style={iStyle} />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: `${C.crimson}60`, display: 'block', marginBottom: 8 }}>Message *</label>
              <textarea rows={6} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Votre message..." style={{ ...iStyle, resize: 'vertical' }} />
            </div>

            {status === 'ok' && <div style={{ padding: '14px 20px', background: 'rgba(255,191,146,.25)', border: `1px solid ${C.crimson}20`, color: C.crimson, fontSize: '0.9rem', fontStyle: 'italic', marginBottom: 16 }}>Message envoyé avec succès ! Réponse sous 48h.</div>}
            {status === 'err' && <div style={{ padding: '14px 20px', background: 'rgba(200,0,0,.06)', border: '1px solid rgba(200,0,0,.2)', color: '#b00', fontSize: '0.9rem', marginBottom: 16 }}>Veuillez remplir tous les champs requis.</div>}

            <button onClick={handleSubmit} disabled={status === 'sending'} className="btn-crimson" style={{ width: '100%', opacity: status === 'sending' ? .6 : 1 }}>
              {status === 'sending' ? 'Envoi en cours...' : 'Envoyer le message →'}
            </button>

            <div style={{ marginTop: 48, paddingTop: 40, borderTop: `1px solid ${C.crimson}15` }}>
              {[['Email', 'contact@eclatambition.com'], ['Instagram', '@eclatambition'], ['Réponse sous', '48 heures ouvrées']].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 16 }}>
                  <span style={{ fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: `${C.crimson}45`, width: 100, flexShrink: 0 }}>{k}</span>
                  <span style={{ color: `${C.dark}70`, fontStyle: 'italic' }}>{v}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* RIGHT — Calendly */}
          <Reveal dir="right" delay={0.2}>
            <span style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: `${C.crimson}70`, display: 'block', marginBottom: 16 }}>Réserver un appel</span>
            <h2 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 800, fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', color: C.crimson, marginBottom: 20 }}>Planifier un RDV</h2>
            <p style={{ color: `${C.dark}65`, fontStyle: 'italic', lineHeight: 1.7, marginBottom: 36 }}>
              Réservez un appel de 30 minutes pour discuter de votre projet, vos ambitions ou obtenir des conseils personnalisés.
            </p>

            {!showCal
              ? <div onClick={() => setShowCal(true)} style={{ border: `2px dashed ${C.crimson}25`, padding: '60px 32px', textAlign: 'center', cursor: 'pointer', transition: 'border-color .4s, background .4s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${C.crimson}50`; (e.currentTarget as HTMLElement).style.background = `${C.peachLight}60`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = `${C.crimson}25`; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
                  <img src="/images/calendar.svg" alt="calendar" style={{width: '4rem', height: '4rem', marginBottom: 20}} />
                  <h3 style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '1.4rem', fontWeight: 700, color: C.crimson, marginBottom: 10 }}>Réserver ma session</h3>
                  <p style={{ color: `${C.dark}55`, fontStyle: 'italic', fontSize: '0.9rem', marginBottom: 28 }}>30 minutes · Gratuit · En visio</p>
                  <button className="btn-crimson" style={{ pointerEvents: 'none' }}>Ouvrir le calendrier →</button>
                </div>
              : <div style={{ border: `1px solid ${C.crimson}18`, overflow: 'hidden', height: 640 }}>
                  <iframe src={CALENDLY_URL} width="100%" height="100%" frameBorder="0" title="Réserver un rendez-vous" />
                </div>
            }

            <div style={{ marginTop: 48 }}>
              <h3 style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: '1.15rem', fontWeight: 700, color: C.crimson, marginBottom: 24 }}>Questions fréquentes</h3>
              {[["Combien coûte l'appel ?", "Les sessions de découverte sont entièrement gratuites."], ["Comment se passe le RDV ?", "Par visioconférence (Zoom ou Google Meet). Lien envoyé par email."], ["Pour qui est cet appel ?", "Pour quiconque souhaitant lancer ou développer son business digital."]].map(([q, r], i) => (
                <div key={i} style={{ borderBottom: `1px solid ${C.crimson}12`, paddingBottom: 16, marginBottom: 16 }}>
                  <div style={{ color: C.crimson, fontWeight: 500, marginBottom: 6, fontSize: '0.95rem' }}>◆ {q}</div>
                  <div style={{ color: `${C.dark}65`, fontSize: '0.88rem', fontStyle: 'italic', paddingLeft: 18 }}>{r}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
