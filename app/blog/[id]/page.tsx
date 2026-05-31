import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getSupabaseAdmin } from '@/lib/supabase-admin'

type Props = { params: { id: string } }

type Post = {
  id: string
  title: string
  category: string
  excerpt: string
  content: string | null
  published_at: string | null
  read_time: string | null
}

async function getPost(id: string) {
  const supabase = getSupabaseAdmin()
  console.error('[blog] fetching id:', id)
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('id', id)
    .single()

  console.error('[blog] supabase result:', { id, hasData: !!data, error: error?.message })

  if (error) {
    console.error('Erreur fetch post blog_posts/[id]:', { id, error })
    throw new Error(error.message)
  }

  return data as Post | null
}

export default async function BlogPostPage({ params }: Props) {
  const { id } = params
  if (!id || typeof id !== 'string' || !/^[-a-fA-F0-9]{36}$/.test(id)) {
    notFound()
  }

  const post = await getPost(id)
  if (!post) {
    notFound()
  }

  return (
    <div style={{ minHeight: '100vh', background: '#FFF1E8', padding: '120px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', background: 'white', padding: 32, borderRadius: 12, boxShadow: '0 20px 60px rgba(61,2,2,.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: '0.65rem', letterSpacing: '.35em', textTransform: 'uppercase', color: '#68040499' }}>{post.category}</div>
          <Link href="/blog" style={{ fontSize: '0.85rem', color: '#680404', textDecoration: 'underline' }}>← Retour au blog</Link>
        </div>

        <h1 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '2.4rem', color: '#680404', marginBottom: 12 }}>{post.title}</h1>
        <div style={{ color: '#3d020260', marginBottom: 24 }}>{post.published_at ? new Date(post.published_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Date inconnue'} • {post.read_time || '—'}</div>

        <div style={{ color: '#3d0202', fontStyle: 'italic', marginBottom: 20 }}>{post.excerpt}</div>

        <article style={{ lineHeight: 1.8, color: '#3d0202' }} dangerouslySetInnerHTML={{ __html: post.content || '' }} />
      </div>
    </div>
  )
}
