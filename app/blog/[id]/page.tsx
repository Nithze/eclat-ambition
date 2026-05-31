import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { notFound } from 'next/navigation'
import Link from 'next/link'

type Props = { params: { id: string } }

export default async function BlogPostPage({ params }: Props) {
  const { id } = params

  if (!id || typeof id !== 'string') return notFound()

  let post: any = null

  // Try Supabase server client first
  try {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('id', id)
      .single()

    if (!error && data) post = data
    else console.error('Supabase fetch error for id', id, error)
  } catch (err) {
    console.error('Supabase client threw:', err)
  }

  // Fallback to internal API route
  if (!post) {
    try {
      const base = process.env.NEXT_PUBLIC_BASE_URL ?? ''
      const url = base ? `${base}/api/blog/${id}` : `/api/blog/${id}`
      const res = await fetch(url, { cache: 'no-store' })
      if (res.ok) {
        const data = await res.json()
        if (!data?.error) post = data
        else console.error('API returned error:', data.error)
      } else {
        console.error('Internal API fetch failed with status', res.status)
      }
    } catch (err) {
      console.error('Fetch to internal API threw:', err)
    }
  }

  if (!post) return notFound()

  return (
    <div style={{ minHeight: '100vh', background: '#FFF1E8', padding: '120px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', background: 'white', padding: 32, borderRadius: 12, boxShadow: '0 20px 60px rgba(61,2,2,.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: '0.65rem', letterSpacing: '.35em', textTransform: 'uppercase', color: '#68040499' }}>{post.category}</div>
          <Link href="/blog" style={{ fontSize: '0.85rem', color: '#680404', textDecoration: 'underline' }}>← Retour au blog</Link>
        </div>

        <h1 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '2.4rem', color: '#680404', marginBottom: 12 }}>{post.title}</h1>
        <div style={{ color: '#3d020260', marginBottom: 24 }}>{post.published_at ? new Date(post.published_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : post.date} • {post.read_time || post.readTime || '—'}</div>

        <div style={{ color: '#3d0202', fontStyle: 'italic', marginBottom: 20 }}>{post.excerpt}</div>

        <article style={{ lineHeight: 1.8, color: '#3d0202' }} dangerouslySetInnerHTML={{ __html: post.content || '' }} />
      </div>
    </div>
  )
}
