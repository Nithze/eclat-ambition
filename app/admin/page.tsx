'use client';
import { useState, useEffect, FormEvent } from 'react';
import Link from 'next/link';

const C = { cream: '#FFF1E8', peachLight: '#FFDBC2', peach: '#FFBF92', crimson: '#680404', dark: '#3d0202' };

const SECTIONS = [
  { name: 'Accueil', href: '/', description: 'Page d\'accueil principale' },
  { name: 'Blog', href: '/blog', description: 'Gestion des articles de blog' },
  { name: 'Formation', href: '/formation', description: 'Gestion des formations' },
];

interface Post { id: string; category: string; title: string; excerpt: string; content: string; date: string; readTime: string; hue?: number; position?: number; image_url?: string; }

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

const INIT_POSTS: Post[] = [
  { id: '1', category: 'Business', title: 'Les 7 secrets de la revente numérique en 2025', excerpt: 'Découvrez les stratégies qui ont transformé des amateurs en experts de la revente digitale avec élégance et méthode.', content: '', date: '15 Jan 2025', readTime: '5 min', hue: 10 },
  { id: '2', category: 'Lifestyle', title: 'Comment créer une routine matinale de milliardaire', excerpt: 'La discipline est la clé du succès. Voici comment structurer vos matinées pour maximiser votre potentiel et votre énergie.', content: '', date: '08 Jan 2025', readTime: '7 min', hue: 22 },
  { id: '3', category: 'Mindset', title: "Automatiser ses revenus : le guide ultime", excerpt: "L'automatisation n'est pas un mythe. Découvrez comment faire travailler votre argent pendant que vous dormez.", content: '', date: '02 Jan 2025', readTime: '10 min', hue: 35 },
];

const DEFAULT_FORMATIONS: Formation[] = [
  {
    id: '1',
    title: 'Formation Business en Ligne',
    subtitle: 'Maîtrisez la revente numérique',
    description: 'Le programme complet pour transformer votre vie grâce à la revente numérique et le développement personnel.',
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
    description: 'Un programme intensif pour développer votre mentalité d\'entrepreneur.',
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
      'Ressources bonus exclusives'
    ],
    modules: [
      'Mentalité d\'Entrepreneur - Le mindset gagnant',
      'Discipline & Habitudes - Routines de milliardaires',
      'Gestion du Temps - Productivité maximale',
      'Intelligence Émotionnelle - Maîtriser ses émotions',
      'Vision & Objectifs - Créer son plan d\'action'
    ]
  }
];

export default function AdminPage() {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [formations, setFormations] = useState<Formation[]>([]);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [editingFormation, setEditingFormation] = useState<Formation | null>(null);
  const [form, setForm] = useState({ title: '', category: 'Business', excerpt: '', content: '', image_url: '', position: 0 });
  const [formationForm, setFormationForm] = useState({
    title: '',
    subtitle: '',
    description: '',
    price: 0,
    originalPrice: 0,
    duration: '',
    level: '',
    stripeLink: '',
    modules: [''],
    features: ['']
  });
  const [authenticated, setAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginForm, setLoginForm] = useState({ name: '', password: '' });
  const [loadingContent, setLoadingContent] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedAuth = localStorage.getItem('admin-authenticated');
      if (savedAuth === 'true') {
        setAuthenticated(true);
      }
    }
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    fetchBlogPosts();
    fetchFormations();
  }, [authenticated]);

  async function fetchBlogPosts() {
    setLoadingContent(true);
    try {
      const response = await fetch('/api/blog');
      const data = await response.json();
      if (response.ok && Array.isArray(data)) {
        setPosts(data.map((post: any) => ({
          id: String(post.id),
          category: post.category || 'Business',
          title: post.title || '',
          excerpt: post.excerpt || '',
          content: post.content || '',
          image_url: post.image_url || post.imageUrl || undefined,
          date: post.published_at
            ? new Date(post.published_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
            : post.date || '',
          readTime: post.read_time || post.readTime || '5 min',
          position: typeof post.position === 'number' ? Number(post.position) : 0,
          hue: typeof post.hue === 'number' ? post.hue : Math.floor(Math.random() * 40) + 5,
        })));
      } else {
        setPosts(INIT_POSTS);
      }
    } catch (error) {
      console.error('Erreur chargement blog admin:', error);
      setPosts(INIT_POSTS);
    } finally {
      setLoadingContent(false);
    }
  }

  async function fetchFormations() {
    setLoadingContent(true);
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
      console.error('Erreur chargement formations admin:', error);
      setFormations(DEFAULT_FORMATIONS);
    } finally {
      setLoadingContent(false);
    }
  }

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });
      const data = await response.json();

      if (!response.ok) {
        setLoginError(data.error || 'Nom ou mot de passe invalide');
        return;
      }

      if (typeof window !== 'undefined') {
        localStorage.setItem('admin-authenticated', 'true');
        localStorage.setItem('admin-name', loginForm.name);
      }
      setAuthenticated(true);
      setLoginForm({ name: '', password: '' });
    } catch (error) {
      setLoginError('Erreur serveur, réessayez');
      console.error(error);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('admin-authenticated');
      localStorage.removeItem('admin-name');
    }
  };

  const addPost = async () => {
    if (!form.title || !form.excerpt) return;

    try {
      const response = await fetch('/api/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify((() => {
          const readTime = `${Math.max(1, Math.ceil((form.content || '').split(' ').length / 200))} min`
          const payload: Record<string, unknown> = {
            title: form.title,
            category: form.category && form.category.trim() !== '' ? form.category : 'Business',
            excerpt: form.excerpt,
            position: typeof form.position === 'number' ? form.position : 0,
            readTime,
          }
          if (form.content && form.content.trim() !== '') payload.content = form.content.trim()
          if (form.image_url && form.image_url.trim() !== '') payload.image_url = form.image_url.trim()
          return payload
        })()),
      });
      const data = await response.json();
      if (!response.ok) {
        console.error('Erreur ajout article:', data.error);
        alert('Erreur ajout article: ' + (data.error || 'Erreur serveur'))
        return;
      }

      setPosts([{
        id: String(data.id),
        category: data.category || form.category,
        title: data.title,
        excerpt: data.excerpt,
        content: data.content || form.content,
        image_url: data.image_url || form.image_url || undefined,
        date: data.published_at
          ? new Date(data.published_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
          : new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
        readTime: data.read_time || `${Math.max(1, Math.ceil(form.content.split(' ').length / 200))} min`,
        position: typeof data.position === 'number' ? data.position : form.position,
        hue: Math.floor(Math.random() * 40) + 5,
      }, ...posts].sort((a, b) => (a.position ?? 0) - (b.position ?? 0)));
      setForm({ title: '', category: 'Business', excerpt: '', content: '', image_url: '', position: 0 });
    } catch (error) {
      console.error('Erreur ajout article:', error);
    }
  };

  const deletePost = async (id: string) => {
    try {
      const response = await fetch(`/api/blog/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        const data = await response.json();
        console.error('Erreur suppression article:', data.error);
        return;
      }
      setPosts(posts.filter(p => p.id !== id));
    } catch (error) {
      console.error('Erreur suppression article:', error);
    }
  };

  const startEdit = (post: Post) => {
    setEditingPost(post);
    setForm({ title: post.title, category: post.category, excerpt: post.excerpt, content: post.content || '', image_url: post.image_url || '', position: post.position ?? 0 });
  };

  const saveEdit = async () => {
    if (!editingPost || !form.title || !form.excerpt) return;
    try {
      const response = await fetch(`/api/blog/${editingPost.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify((() => {
          const readTime = `${Math.max(1, Math.ceil((form.content || '').split(' ').length / 200))} min`
          const payload: Record<string, unknown> = {
            title: form.title,
            category: form.category && form.category.trim() !== '' ? form.category : 'Business',
            excerpt: form.excerpt,
            position: typeof form.position === 'number' ? form.position : 0,
            readTime,
          }
          if (form.content && form.content.trim() !== '') payload.content = form.content.trim()
          if (form.image_url && form.image_url.trim() !== '') payload.image_url = form.image_url.trim()
          return payload
        })()),
      });
      const data = await response.json();
      if (!response.ok) {
        console.error('Erreur mise à jour article:', data.error);
        alert('Erreur mise à jour article: ' + (data.error || 'Erreur serveur'))
        return;
      }
      setPosts(posts.map(p => p.id === editingPost.id ? {
        ...p,
        title: data.title,
        category: data.category,
        excerpt: data.excerpt,
        content: data.content || form.content,
        position: typeof data.position === 'number' ? data.position : form.position,
      } : p).sort((a, b) => (a.position ?? 0) - (b.position ?? 0)));
      setEditingPost(null);
      setForm({ title: '', category: 'Business', excerpt: '', content: '', image_url: '', position: 0 });
    } catch (error) {
      console.error('Erreur mise à jour article:', error);
    }
  };

  const addFormation = async () => {
    if (!formationForm.title || !formationForm.description || !formationForm.stripeLink) return;
    try {
      const response = await fetch('/api/formations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formationForm.title,
          subtitle: formationForm.subtitle,
          description: formationForm.description,
          price: formationForm.price,
          originalPrice: formationForm.originalPrice,
          duration: formationForm.duration,
          level: formationForm.level,
          stripeLink: formationForm.stripeLink,
          modules: formationForm.modules.filter(m => m.trim()),
          features: formationForm.features.filter(f => f.trim()),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        console.error('Erreur ajout formation:', data.error);
        return;
      }
      setFormations([{
        id: String(data.id),
        title: data.title,
        subtitle: data.subtitle,
        description: data.description,
        price: Number(data.price) || formationForm.price,
        originalPrice: data.original_price != null ? Number(data.original_price) : formationForm.originalPrice,
        duration: data.duration,
        level: data.level,
        stripeLink: data.stripe_link,
        modules: Array.isArray(data.modules) ? data.modules : [],
        features: Array.isArray(data.features) ? data.features : [],
        image: data.image_url || undefined,
      }, ...formations]);
      setFormationForm({
        title: '',
        subtitle: '',
        description: '',
        price: 0,
        originalPrice: 0,
        duration: '',
        level: '',
        stripeLink: '',
        modules: [''],
        features: [''],
      });
    } catch (error) {
      console.error('Erreur ajout formation:', error);
    }
  };

  const deleteFormation = async (id: string) => {
    try {
      const response = await fetch(`/api/formations/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        const data = await response.json();
        console.error('Erreur suppression formation:', data.error);
        return;
      }
      setFormations(formations.filter(f => f.id !== id));
    } catch (error) {
      console.error('Erreur suppression formation:', error);
    }
  };

  const startEditFormation = (formation: Formation) => {
    setEditingFormation(formation);
    setFormationForm({
      title: formation.title,
      subtitle: formation.subtitle,
      description: formation.description,
      price: formation.price,
      originalPrice: formation.originalPrice || 0,
      duration: formation.duration,
      level: formation.level,
      stripeLink: formation.stripeLink,
      modules: [...formation.modules],
      features: [...formation.features],
    });
  };

  const saveEditFormation = async () => {
    if (!editingFormation || !formationForm.title || !formationForm.description || !formationForm.stripeLink) return;
    try {
      const response = await fetch(`/api/formations/${editingFormation.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formationForm.title,
          subtitle: formationForm.subtitle,
          description: formationForm.description,
          price: formationForm.price,
          originalPrice: formationForm.originalPrice,
          duration: formationForm.duration,
          level: formationForm.level,
          stripeLink: formationForm.stripeLink,
          modules: formationForm.modules.filter(m => m.trim()),
          features: formationForm.features.filter(f => f.trim()),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        console.error('Erreur mise à jour formation:', data.error);
        return;
      }
      setFormations(formations.map(f => f.id === editingFormation.id ? {
        ...f,
        title: data.title,
        subtitle: data.subtitle,
        description: data.description,
        price: Number(data.price) || formationForm.price,
        originalPrice: data.original_price != null ? Number(data.original_price) : formationForm.originalPrice,
        duration: data.duration,
        level: data.level,
        stripeLink: data.stripe_link,
        modules: Array.isArray(data.modules) ? data.modules : formationForm.modules.filter(m => m.trim()),
        features: Array.isArray(data.features) ? data.features : formationForm.features.filter(f => f.trim()),
      } : f));
      setEditingFormation(null);
      setFormationForm({
        title: '',
        subtitle: '',
        description: '',
        price: 0,
        originalPrice: 0,
        duration: '',
        level: '',
        stripeLink: '',
        modules: [''],
        features: [''],
      });
    } catch (error) {
      console.error('Erreur mise à jour formation:', error);
    }
  };

  const addModuleToForm = () => {
    setFormationForm({
      ...formationForm,
      modules: [...formationForm.modules, '']
    });
  };

  const updateModuleInForm = (index: number, value: string) => {
    const newModules = [...formationForm.modules];
    newModules[index] = value;
    setFormationForm({
      ...formationForm,
      modules: newModules
    });
  };

  const removeModuleFromForm = (index: number) => {
    setFormationForm({
      ...formationForm,
      modules: formationForm.modules.filter((_, i) => i !== index)
    });
  };

  const addFeatureToForm = () => {
    setFormationForm({
      ...formationForm,
      features: [...formationForm.features, '']
    });
  };

  const updateFeatureInForm = (index: number, value: string) => {
    const newFeatures = [...formationForm.features];
    newFeatures[index] = value;
    setFormationForm({
      ...formationForm,
      features: newFeatures
    });
  };

  const removeFeatureFromForm = (index: number) => {
    setFormationForm({
      ...formationForm,
      features: formationForm.features.filter((_, i) => i !== index)
    });
  };

  const renderBlogManagement = () => (
    <div>
      <h3 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 600, fontSize: '1.8rem', color: C.dark, marginBottom: 24 }}>
        Gestion du Blog
      </h3>

      {/* Add/Edit Post Form */}
      <div style={{ background: C.peachLight, padding: 24, borderRadius: 8, marginBottom: 32 }}>
        <h4 style={{ color: C.dark, marginBottom: 16 }}>{editingPost ? 'Modifier l\'article' : 'Ajouter un nouvel article'}</h4>
        <div style={{ display: 'grid', gap: 16 }}>
          <input
            type="text"
            placeholder="Titre de l'article"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem' }}
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem' }}
          >
            <option value="Business">Business</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Mindset">Mindset</option>
          </select>
          <input
            type="url"
            placeholder="URL de l'image (optionnel)"
            value={form.image_url}
            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
            style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem' }}
          />
          <input
            type="number"
            min={0}
            placeholder="Position d'affichage"
            value={form.position}
            onChange={(e) => setForm({ ...form, position: Number(e.target.value) })}
            style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem' }}
          />
          <textarea
            placeholder="Extrait de l'article"
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem', minHeight: 80 }}
          />
          <textarea
            placeholder="Contenu complet de l'article"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem', minHeight: 120 }}
          />
          <div style={{ display: 'flex', gap: 12 }}>
            <button
              onClick={editingPost ? saveEdit : addPost}
              style={{ background: C.crimson, color: C.cream, padding: '12px 24px', borderRadius: 8, border: 'none', fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer' }}
            >
              {editingPost ? 'Sauvegarder' : 'Ajouter'}
            </button>
            {editingPost && (
              <button
                onClick={() => { setEditingPost(null); setForm({ title: '', category: 'Business', excerpt: '', content: '', image_url: '', position: 0 }); }}
                style={{ background: C.peach, color: C.dark, padding: '12px 24px', borderRadius: 8, border: 'none', fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer' }}
              >
                Annuler
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Posts List */}
      <div style={{ display: 'grid', gap: 16 }}>
        {posts.map((post) => (
          <div key={post.id} style={{ background: 'white', padding: 20, borderRadius: 8, boxShadow: `0 2px 8px ${C.crimson}10`, border: `1px solid ${C.peachLight}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
                  <span style={{ background: C.peach, color: C.dark, padding: '4px 8px', borderRadius: 4, fontSize: '0.8rem', fontWeight: 500 }}>{post.category}</span>
                  <span style={{ background: `${C.crimson}10`, color: C.dark, padding: '4px 8px', borderRadius: 4, fontSize: '0.8rem', fontWeight: 500 }}>Ordre {post.position ?? 0}</span>
                  <span style={{ color: `${C.dark}60`, fontSize: '0.9rem' }}>{post.date} • {post.readTime}</span>
                </div>
                <h4 style={{ color: C.dark, marginBottom: 8 }}>{post.title}</h4>
                <p style={{ color: `${C.dark}70` }}>{post.excerpt}</p>
              </div>
              <div style={{ display: 'flex', gap: 8, marginLeft: 16, flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  onClick={() => startEdit(post)}
                  style={{ background: C.peach, color: C.dark, padding: '6px 12px', borderRadius: 4, border: 'none', fontSize: '0.8rem', cursor: 'pointer' }}
                >
                  Modifier
                </button>
                <button
                  onClick={() => deletePost(post.id)}
                  style={{ background: C.crimson, color: C.cream, padding: '6px 12px', borderRadius: 4, border: 'none', fontSize: '0.8rem', cursor: 'pointer' }}
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderFormationManagement = () => (
    <div>
      <h3 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 600, fontSize: '1.8rem', color: C.dark, marginBottom: 24 }}>
        Gestion des Formations
      </h3>

      {/* Add/Edit Formation Form */}
      <div style={{ background: C.peachLight, padding: 24, borderRadius: 8, marginBottom: 32 }}>
        <h4 style={{ color: C.dark, marginBottom: 16 }}>{editingFormation ? 'Modifier la formation' : 'Ajouter une nouvelle formation'}</h4>
        <div style={{ display: 'grid', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <input
              type="text"
              placeholder="Titre de la formation"
              value={formationForm.title}
              onChange={(e) => setFormationForm({ ...formationForm, title: e.target.value })}
              style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem' }}
            />
            <input
              type="text"
              placeholder="Sous-titre"
              value={formationForm.subtitle}
              onChange={(e) => setFormationForm({ ...formationForm, subtitle: e.target.value })}
              style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem' }}
            />
          </div>

          <textarea
            placeholder="Description de la formation"
            value={formationForm.description}
            onChange={(e) => setFormationForm({ ...formationForm, description: e.target.value })}
            style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem', minHeight: 80 }}
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 16 }}>
            <input
              type="number"
              placeholder="Prix (€)"
              value={formationForm.price || ''}
              onChange={(e) => setFormationForm({ ...formationForm, price: Number(e.target.value) })}
              style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem' }}
            />
            <input
              type="number"
              placeholder="Prix original (€)"
              value={formationForm.originalPrice || ''}
              onChange={(e) => setFormationForm({ ...formationForm, originalPrice: Number(e.target.value) })}
              style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem' }}
            />
            <input
              type="text"
              placeholder="Durée (ex: 30h de contenu)"
              value={formationForm.duration}
              onChange={(e) => setFormationForm({ ...formationForm, duration: e.target.value })}
              style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem' }}
            />
            <input
              type="text"
              placeholder="Niveau (ex: Débutant)"
              value={formationForm.level}
              onChange={(e) => setFormationForm({ ...formationForm, level: e.target.value })}
              style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem' }}
            />
          </div>

          <input
            type="url"
            placeholder="Lien de paiement Stripe"
            value={formationForm.stripeLink}
            onChange={(e) => setFormationForm({ ...formationForm, stripeLink: e.target.value })}
            style={{ padding: 12, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '1rem' }}
          />

          {/* Modules */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h5 style={{ color: C.dark, fontWeight: 600 }}>Modules :</h5>
              <button
                type="button"
                onClick={addModuleToForm}
                style={{ background: C.peach, color: C.dark, padding: '6px 12px', borderRadius: 4, border: 'none', fontSize: '0.8rem', cursor: 'pointer' }}
              >
                + Ajouter module
              </button>
            </div>
            {formationForm.modules.map((module, index) => (
              <div key={index} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
                <input
                  type="text"
                  placeholder={`Module ${index + 1}`}
                  value={module}
                  onChange={(e) => updateModuleInForm(index, e.target.value)}
                  style={{ flex: 1, padding: 8, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '0.9rem' }}
                />
                <button
                  type="button"
                  onClick={() => removeModuleFromForm(index)}
                  style={{ background: C.crimson, color: C.cream, padding: '6px 12px', borderRadius: 4, border: 'none', fontSize: '0.8rem', cursor: 'pointer' }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          {/* Features */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h5 style={{ color: C.dark, fontWeight: 600 }}>Fonctionnalités incluses :</h5>
              <button
                type="button"
                onClick={addFeatureToForm}
                style={{ background: C.peach, color: C.dark, padding: '6px 12px', borderRadius: 4, border: 'none', fontSize: '0.8rem', cursor: 'pointer' }}
              >
                + Ajouter fonctionnalité
              </button>
            </div>
            {formationForm.features.map((feature, index) => (
              <div key={index} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
                <input
                  type="text"
                  placeholder={`Fonctionnalité ${index + 1}`}
                  value={feature}
                  onChange={(e) => updateFeatureInForm(index, e.target.value)}
                  style={{ flex: 1, padding: 8, borderRadius: 4, border: `1px solid ${C.peach}`, fontSize: '0.9rem' }}
                />
                <button
                  type="button"
                  onClick={() => removeFeatureFromForm(index)}
                  style={{ background: C.crimson, color: C.cream, padding: '6px 12px', borderRadius: 4, border: 'none', fontSize: '0.8rem', cursor: 'pointer' }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button
              onClick={editingFormation ? saveEditFormation : addFormation}
              style={{ background: C.crimson, color: C.cream, padding: '12px 24px', borderRadius: 8, border: 'none', fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer' }}
            >
              {editingFormation ? 'Sauvegarder' : 'Ajouter'}
            </button>
            {editingFormation && (
              <button
                onClick={() => { setEditingFormation(null); setFormationForm({ title: '', subtitle: '', description: '', price: 0, originalPrice: 0, duration: '', level: '', stripeLink: '', modules: [''], features: [''] }); }}
                style={{ background: C.peach, color: C.dark, padding: '12px 24px', borderRadius: 8, border: 'none', fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer' }}
              >
                Annuler
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Formations List */}
      <div style={{ display: 'grid', gap: 16 }}>
        {formations.map((formation) => (
          <div key={formation.id} style={{ background: 'white', padding: 20, borderRadius: 8, boxShadow: `0 2px 8px ${C.crimson}10`, border: `1px solid ${C.peachLight}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <h4 style={{ color: C.dark, marginBottom: 4 }}>{formation.title}</h4>
                  <span style={{ background: C.peach, color: C.dark, padding: '4px 8px', borderRadius: 4, fontSize: '0.8rem', fontWeight: 500 }}>{formation.price}€</span>
                </div>
                <p style={{ color: `${C.dark}70`, marginBottom: 8 }}>{formation.subtitle}</p>
                <p style={{ color: `${C.dark}60`, fontSize: '0.9rem' }}>{formation.description}</p>
                <div style={{ display: 'flex', gap: 16, marginTop: 12, fontSize: '0.9rem', color: `${C.dark}60` }}>
                  <span>📚 {formation.duration}</span>
                  <span>🎯 {formation.level}</span>
                  <span>📦 {formation.modules.length} modules</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginLeft: 16 }}>
                <button
                  onClick={() => startEditFormation(formation)}
                  style={{ background: C.peach, color: C.dark, padding: '6px 12px', borderRadius: 4, border: 'none', fontSize: '0.8rem', cursor: 'pointer' }}
                >
                  Modifier
                </button>
                <button
                  onClick={() => deleteFormation(formation.id)}
                  style={{ background: C.crimson, color: C.cream, padding: '6px 12px', borderRadius: 4, border: 'none', fontSize: '0.8rem', cursor: 'pointer' }}
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  if (!authenticated) {
    return (
      <div style={{ minHeight: '100vh', background: C.cream, padding: '120px 24px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: 420, background: 'white', borderRadius: 24, padding: 36, boxShadow: `0 20px 60px ${C.crimson}10` }}>
          <h1 style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 900, fontSize: '2.5rem', color: C.crimson, marginBottom: 24, textAlign: 'center' }}>
            Connexion Admin
          </h1>
          <p style={{ color: C.dark, marginBottom: 24, textAlign: 'center' }}>
            Veuillez entrer votre nom et mot de passe de la table utilisateurs.
          </p>

          {loginError && (
            <div style={{ marginBottom: 16, padding: 12, background: '#FEE2E2', borderRadius: 12, color: '#991B1B' }}>
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'grid', gap: 16 }}>
            <input
              type="text"
              placeholder="Nom"
              value={loginForm.name}
              onChange={(e) => setLoginForm({ ...loginForm, name: e.target.value })}
              style={{ width: '100%', padding: 14, borderRadius: 12, border: `1px solid ${C.peach}`, fontSize: '1rem' }}
              required
            />
            <input
              type="password"
              placeholder="Mot de passe"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              style={{ width: '100%', padding: 14, borderRadius: 12, border: `1px solid ${C.peach}`, fontSize: '1rem' }}
              required
            />
            <button
              type="submit"
              disabled={loginLoading}
              style={{ width: '100%', padding: 14, borderRadius: 12, border: 'none', background: C.crimson, color: C.cream, fontSize: '1rem', cursor: 'pointer' }}
            >
              {loginLoading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: C.cream, padding: '160px 48px 100px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h1 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 900, fontSize: 'clamp(3rem,8vw,5rem)', color: C.crimson, textAlign: 'center', marginBottom: 0 }}>
            Panneau d&apos;Administration
          </h1>
          <button
            onClick={handleLogout}
            style={{ background: C.peach, color: C.dark, padding: '12px 24px', borderRadius: 999, border: 'none', cursor: 'pointer', fontWeight: 600 }}
          >
            Déconnexion
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40 }}>
          {SECTIONS.map(section => (
            <div key={section.href} style={{ background: 'white', borderRadius: 16, padding: 32, boxShadow: `0 8px 32px ${C.crimson}10`, border: `1px solid ${C.peachLight}` }}>
              <h3 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 600, fontSize: '1.5rem', color: C.dark, marginBottom: 16 }}>
                {section.name}
              </h3>
              <p style={{ color: `${C.dark}70`, marginBottom: 24 }}>
                {section.description}
              </p>
              <div style={{ display: 'flex', gap: 12 }}>
                <Link href={section.href} style={{ background: C.crimson, color: C.cream, padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>
                  Voir la page
                </Link>
                <button
                  onClick={() => setSelectedSection(section.name)}
                  style={{ background: C.peach, color: C.dark, padding: '12px 24px', borderRadius: 8, border: 'none', fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer' }}
                >
                  Gérer le contenu
                </button>
              </div>
            </div>
          ))}
        </div>

        {selectedSection && (
          <div style={{ marginTop: 60, background: 'white', borderRadius: 16, padding: 32, boxShadow: `0 8px 32px ${C.crimson}10`, border: `1px solid ${C.peachLight}` }}>
            {selectedSection === 'Blog' ? renderBlogManagement() : selectedSection === 'Formation' ? renderFormationManagement() : (
              <>
                <h2 style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 600, fontSize: '2rem', color: C.dark, marginBottom: 24 }}>
                  Gestion du contenu : {selectedSection}
                </h2>
                <p style={{ color: `${C.dark}70`, marginBottom: 32 }}>
                  Fonctionnalités de gestion à implémenter pour {selectedSection}.
                </p>
                <div style={{ background: C.peachLight, padding: 24, borderRadius: 8 }}>
                  <p style={{ color: C.dark, fontStyle: 'italic' }}>
                    Ici seront ajoutés les contrôles pour modifier le contenu de {selectedSection}.
                  </p>
                </div>
              </>
            )}
            <button
              onClick={() => { setSelectedSection(null); setEditingPost(null); setEditingFormation(null); setForm({ title: '', category: 'Business', excerpt: '', content: '', image_url: '', position: 0 }); setFormationForm({ title: '', subtitle: '', description: '', price: 0, originalPrice: 0, duration: '', level: '', stripeLink: '', modules: [''], features: [''] }); }}
              style={{ marginTop: 24, background: C.crimson, color: C.cream, padding: '12px 24px', borderRadius: 8, border: 'none', fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer' }}
            >
              Fermer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}