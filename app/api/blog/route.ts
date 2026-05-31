import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'

const supabase = getSupabaseAdmin()

export async function GET() {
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
  const body = await request.json()
  const { title, category, excerpt, content, readTime, image_url, position } = body

  if (!title || !excerpt) {
    return NextResponse.json({ error: 'Le titre et l’extrait sont requis.' }, { status: 400 })
  }

  // sanitize payload: never send empty strings for optional fields
  const insertPayload: Record<string, unknown> = {
    title: String(title),
    category: category && String(category).trim() !== '' ? String(category) : 'Business',
    excerpt: String(excerpt),
    content: content != null && String(content).trim() !== '' ? String(content) : null,
    read_time: readTime != null && String(readTime).trim() !== '' ? String(readTime) : null,
    image_url: image_url != null && String(image_url).trim() !== '' ? String(image_url) : null,
    position: typeof position === 'number' ? position : 0,
  }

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
