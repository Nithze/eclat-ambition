import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { requireAdmin } from '@/lib/auth'

function createSupabase() {
  return getSupabaseAdmin()
}

export async function GET() {
  const supabase = createSupabase()
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .order('position', { ascending: true })
    .order('published_at', { ascending: false })

  if (error) {
    console.error('Erreur GET blog_posts:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data ?? [])
}

export async function POST(request: NextRequest) {
  const unauthorized = requireAdmin(request)
  if (unauthorized) return unauthorized

  const body = await request.json()
  const { title, category, excerpt, content, readTime, image_url, position } = body

  const sanitizedTitle = String(title || '').trim()
  const sanitizedExcerpt = String(excerpt || '').trim()
  if (!sanitizedTitle || !sanitizedExcerpt) {
    return NextResponse.json({ error: 'Le titre et l’extrait sont requis.' }, { status: 400 })
  }

  const insertPayload: Record<string, unknown> = {
    title: sanitizedTitle,
    category: category != null && String(category).trim() !== '' ? String(category).trim() : 'Business',
    excerpt: sanitizedExcerpt,
    content: content != null && String(content).trim() !== '' ? String(content).trim() : null,
    read_time: readTime != null && String(readTime).trim() !== '' ? String(readTime).trim() : null,
    image_url: image_url != null && String(image_url).trim() !== '' ? String(image_url).trim() : null,
    position: Number(position) || 0,
  }

  const supabase = createSupabase()
  const { data, error } = await supabase
    .from('blog_posts')
    .insert(insertPayload)
    .select('*')
    .single()

  if (error || !data) {
    console.error('Erreur POST blog_posts:', error)
    return NextResponse.json({ error: error?.message || 'Erreur lors de la création de l’article.' }, { status: 500 })
  }

  return NextResponse.json(data, { status: 201 })
}
