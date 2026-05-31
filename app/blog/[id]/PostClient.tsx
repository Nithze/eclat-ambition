"use client"
import React, { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import Link from 'next/link'

type Post = {
  id: string
  title?: string
  category?: string
  excerpt?: string
  content?: string
  published_at?: string
  date?: string
  read_time?: string
}

export default function PostClient({ id }: { id: string }) {
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
        const SUPABASE_ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
        if (!SUPABASE_URL || !SUPABASE_ANON) {
          setError('Missing public Supabase keys (NEXT_PUBLIC_*)')
          setLoading(false)
          return
        }

        const supabase = createClient(SUPABASE_URL, SUPABASE_ANON)
        const { data, error } = await supabase.from('blog_posts').select('*').eq('id', id).single()
        if (error) {
          setError(error.message)
        } else if (mounted) {
          setPost(data as Post)
        }
      } catch (err: any) {
        setError(err?.message || String(err))
      } finally {
        setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [id])

  if (loading) return <div style={{ padding: 24 }}>Chargement de l'article...</div>
  if (error) return <div style={{ padding: 24 }}>Erreur : {error} — <Link href="/blog">Retour</Link></div>
  if (!post) return <div style={{ padding: 24 }}>Article introuvable — <Link href="/blog">Retour</Link></div>

  return (
    <div style={{ minHeight: '100vh', background: '#FFF1E8', padding: '120px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', background: 'white', padding: 32, borderRadius: 12, boxShadow: '0 20px 60px rgba(61,2,2,.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: '0.65rem', letterSpacing: '.35em', textTransform: 'uppercase', color: '#68040499' }}>{post.category}</div>
          <Link href="/blog" style={{ fontSize: '0.85rem', color: '#680404', textDecoration: 'underline' }}>← Retour au blog</Link>
        </div>

        <h1 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '2.4rem', color: '#680404', marginBottom: 12 }}>{post.title}</h1>
        <div style={{ color: '#3d020260', marginBottom: 24 }}>{post.published_at ? new Date(post.published_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : post.date} • {post.read_time || '—'}</div>

        <div style={{ color: '#3d0202', fontStyle: 'italic', marginBottom: 20 }}>{post.excerpt}</div>

        <article style={{ lineHeight: 1.8, color: '#3d0202' }} dangerouslySetInnerHTML={{ __html: post.content || '' }} />
      </div>
    </div>
  )
}
