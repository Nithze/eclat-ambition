import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { requireAdmin } from '@/lib/auth'

function createSupabase() {
  return getSupabaseAdmin()
}

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  const supabase = createSupabase()
  const { data, error } = await supabase
    .from('formations')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Erreur GET formations/[id]:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const unauthorized = requireAdmin(request)
  if (unauthorized) return unauthorized

  const { id } = await context.params
  const body = await request.json()
  const {
    title,
    subtitle,
    description,
    price,
    originalPrice,
    duration,
    level,
    stripeLink,
    modules,
    features,
    image_url,
  } = body

  const supabase = createSupabase()
  const { data, error } = await supabase
    .from('formations')
    .update({
      title,
      subtitle,
      description,
      price: Number(price) || 0,
      original_price: originalPrice != null ? Number(originalPrice) : null,
      duration,
      level,
      stripe_link: stripeLink,
      modules: Array.isArray(modules) ? modules : modules ? JSON.parse(modules) : [],
      features: Array.isArray(features) ? features : features ? JSON.parse(features) : [],
      image_url,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select('*')
    .single()

  if (error || !data) {
    console.error('Erreur PATCH formations/[id]:', error)
    return NextResponse.json({ error: error?.message || 'Erreur de mise à jour.' }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const unauthorized = requireAdmin(request)
  if (unauthorized) return unauthorized

  const { id } = await context.params
  const supabase = createSupabase()
  const { error } = await supabase
    .from('formations')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Erreur DELETE formations/[id]:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
