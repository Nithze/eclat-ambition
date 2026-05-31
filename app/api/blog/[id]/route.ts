import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'

const supabase = getSupabaseAdmin()

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  // validate id
  if (!id || typeof id !== 'string' || !/^[-a-fA-F0-9]{36}$/.test(id)) {
    return NextResponse.json({ error: 'ID invalide' }, { status: 400 })
  }
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Erreur GET blog_posts/[id]:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  const body = await request.json()
  const { title, category, excerpt, content, readTime, image_url, position } = body

  if (!id || typeof id !== 'string' || !/^[-a-fA-F0-9]{36}$/.test(id)) {
    return NextResponse.json({ error: 'ID invalide' }, { status: 400 })
  }

  // build update payload and avoid sending empty strings
  const updatePayload: Record<string, unknown> = {}
  if (title != null) updatePayload.title = String(title)
  if (category != null && String(category).trim() !== '') updatePayload.category = String(category)
  if (excerpt != null) updatePayload.excerpt = String(excerpt)
  if (content != null) {
    if (String(content).trim() !== '') {
      updatePayload.content = String(content)
    } else {
      updatePayload.content = null
    }
  }
  if (readTime != null && String(readTime).trim() !== '') updatePayload.read_time = String(readTime)
  if (image_url != null && String(image_url).trim() !== '') updatePayload.image_url = String(image_url)
  if (typeof position === 'number') updatePayload.position = position
  updatePayload.updated_at = new Date().toISOString()

  const { data, error } = await supabase
    .from('blog_posts')
    .update(updatePayload)
    .eq('id', id)
    .select('*')
    .single()

  if (error || !data) {
    console.error('Erreur PATCH blog_posts/[id]:', error)
    return NextResponse.json({ error: error?.message || 'Erreur de mise à jour.' }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  if (!id || typeof id !== 'string' || !/^[-a-fA-F0-9]{36}$/.test(id)) {
    return NextResponse.json({ error: 'ID invalide' }, { status: 400 })
  }
  const { error } = await supabase
    .from('blog_posts')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Erreur DELETE blog_posts/[id]:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
