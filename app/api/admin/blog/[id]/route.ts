import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { requireAdmin } from '@/lib/auth'

function createSupabase() {
  return getSupabaseAdmin()
}

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const unauthorized = requireAdmin(request)
  if (unauthorized) return unauthorized

  const { id } = await context.params
  if (!id || typeof id !== 'string' || !/^[-a-fA-F0-9]{36}$/.test(id)) {
    return NextResponse.json({ error: 'ID invalide' }, { status: 400 })
  }

  const supabase = createSupabase()
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Erreur GET admin/blog/[id]:', { id, error })
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const unauthorized = requireAdmin(request)
  if (unauthorized) return unauthorized

  const { id } = await context.params
  const body = await request.json()
  const { title, category, excerpt, content, readTime, image_url, position } = body

  if (!id || typeof id !== 'string' || !/^[-a-fA-F0-9]{36}$/.test(id)) {
    return NextResponse.json({ error: 'ID invalide' }, { status: 400 })
  }

  const updatePayload: Record<string, unknown> = {}
  if (title != null) {
    const trimmedTitle = String(title).trim()
    if (trimmedTitle) updatePayload.title = trimmedTitle
  }
  if (category != null) {
    const trimmedCategory = String(category).trim()
    updatePayload.category = trimmedCategory !== '' ? trimmedCategory : 'Business'
  }
  if (excerpt != null) {
    const trimmedExcerpt = String(excerpt).trim()
    if (trimmedExcerpt) updatePayload.excerpt = trimmedExcerpt
  }
  if (content != null) {
    const trimmedContent = String(content).trim()
    updatePayload.content = trimmedContent !== '' ? trimmedContent : null
  }
  if (readTime != null) {
    const trimmedReadTime = String(readTime).trim()
    updatePayload.read_time = trimmedReadTime !== '' ? trimmedReadTime : null
  }
  if (image_url != null) {
    const trimmedImageUrl = String(image_url).trim()
    updatePayload.image_url = trimmedImageUrl !== '' ? trimmedImageUrl : null
  }
  if (position != null) updatePayload.position = Number(position) || 0

  const supabase = createSupabase()
  const { data, error } = await supabase
    .from('blog_posts')
    .update(updatePayload)
    .eq('id', id)
    .select('*')
    .single()

  if (error || !data) {
    console.error('Erreur PATCH admin/blog/[id]:', { id, error })
    return NextResponse.json({ error: error?.message || 'Erreur de mise à jour.' }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const unauthorized = requireAdmin(request)
  if (unauthorized) return unauthorized

  const { id } = await context.params
  if (!id || typeof id !== 'string' || !/^[-a-fA-F0-9]{36}$/.test(id)) {
    return NextResponse.json({ error: 'ID invalide' }, { status: 400 })
  }

  const supabase = createSupabase()
  const { error } = await supabase
    .from('blog_posts')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Erreur DELETE admin/blog/[id]:', { id, error })
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
