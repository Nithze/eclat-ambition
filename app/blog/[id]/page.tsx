import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { notFound } from 'next/navigation'

type Props = { params: { id: string } }

export default async function BlogPostPage({ params }: Props) {
  const { id } = params

  // validate id pattern similar to API
  if (!id || typeof id !== 'string' || !/^[-a-fA-F0-9]{36}$/.test(id)) {
    notFound()
  }

  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !data) {
    console.error('Erreur récupération article:', error)
    notFound()
  }

  const post: any = data

  return (
    <div style={{ minHeight: '100vh', background: '#FFF1E8', padding: '120px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', background: 'white', padding: 32, borderRadius: 12, boxShadow: '0 20px 60px rgba(61,2,2,.06)' }}>
        <div style={{ fontSize: '0.65rem', letterSpacing: '.35em', textTransform: 'uppercase', color: '#68040499', marginBottom: 12 }}>{post.category}</div>
        <h1 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '2.4rem', color: '#680404', marginBottom: 12 }}>{post.title}</h1>
        <div style={{ color: '#3d020260', marginBottom: 24 }}>{post.published_at ? new Date(post.published_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : post.date} • {post.read_time || post.readTime || '—'}</div>

        <div style={{ color: '#3d0202', fontStyle: 'italic', marginBottom: 20 }}>{post.excerpt}</div>

        <article style={{ lineHeight: 1.8, color: '#3d0202' }} dangerouslySetInnerHTML={{ __html: post.content || '' }} />

      </div>
    </div>
  )
}
