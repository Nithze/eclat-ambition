import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'

const supabase = getSupabaseAdmin()

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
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

  const updatePayload: Record<string, unknown> = {
    title,
    category,
    excerpt,
    content,
    read_time: readTime,
    image_url,
    updated_at: new Date().toISOString(),
  }

  if (typeof position === 'number') {
    updatePayload.position = position
  }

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
