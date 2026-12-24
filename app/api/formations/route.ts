import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { requireAdmin } from '@/lib/auth'

function createSupabase() {
  return getSupabaseAdmin()
}

export async function GET() {
  const supabase = createSupabase()
  const { data, error } = await supabase
    .from('formations')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Erreur GET formations:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data ?? [])
}

export async function POST(request: NextRequest) {
  const unauthorized = requireAdmin(request)
  if (unauthorized) return unauthorized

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

  if (!title || !description || !stripeLink) {
    return NextResponse.json({ error: 'Titre, description et lien Stripe sont requis.' }, { status: 400 })
  }

  const supabase = createSupabase()
  const { data, error } = await supabase
    .from('formations')
    .insert({
      title,
      subtitle: subtitle || null,
      description,
      price: Number(price) || 0,
      original_price: originalPrice != null ? Number(originalPrice) : null,
      duration: duration || null,
      level: level || null,
      stripe_link: stripeLink,
      modules: Array.isArray(modules) ? modules : modules ? JSON.parse(modules) : [],
      features: Array.isArray(features) ? features : features ? JSON.parse(features) : [],
      image_url: image_url || null,
      created_at: new Date().toISOString(),
    })
    .select('*')
    .single()

  if (error || !data) {
    console.error('Erreur POST formations:', error)
    return NextResponse.json({ error: error?.message || 'Erreur lors de la création de la formation.' }, { status: 500 })
  }

  return NextResponse.json(data, { status: 201 })
}
