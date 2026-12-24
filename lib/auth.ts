import { createHmac, timingSafeEqual } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'

const SESSION_COOKIE = 'admin_session'
const SESSION_DURATION_SECONDS = 8 * 60 * 60

function getSessionSecret(): string | null {
  const secret = process.env.SESSION_SECRET
  return secret && secret.length > 0 ? secret : null
}

export function createSession(userId: string): string {
  const secret = getSessionSecret()
  if (!secret) {
    throw new Error('SESSION_SECRET must be configured')
  }

  const payload = Buffer.from(JSON.stringify({
    sub: userId,
    exp: Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS,
  })).toString('base64url')
  const signature = createHmac('sha256', secret).update(payload).digest('base64url')

  return `${payload}.${signature}`
}

export function requireAdmin(request: NextRequest): NextResponse | null {
  const secret = getSessionSecret()
  const unauthorized = () => NextResponse.json({ error: 'Authentification requise' }, { status: 401 })
  if (!secret) return unauthorized()

  const token = request.cookies.get(SESSION_COOKIE)?.value
  if (!token) return unauthorized()

  try {
    const [payload, encodedSignature, ...extraParts] = token.split('.')
    if (!payload || !encodedSignature || extraParts.length > 0) return unauthorized()

    const expectedSignature = createHmac('sha256', secret).update(payload).digest()
    const providedSignature = Buffer.from(encodedSignature, 'base64url')
    if (
      providedSignature.length !== expectedSignature.length ||
      !timingSafeEqual(providedSignature, expectedSignature)
    ) {
      return unauthorized()
    }

    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      sub?: unknown
      exp?: unknown
    }
    if (
      typeof session.sub !== 'string' ||
      typeof session.exp !== 'number' ||
      !Number.isFinite(session.exp) ||
      session.exp <= Math.floor(Date.now() / 1000)
    ) {
      return unauthorized()
    }

    return null
  } catch {
    return unauthorized()
  }
}

export const adminSessionCookie = {
  name: SESSION_COOKIE,
  maxAge: SESSION_DURATION_SECONDS,
  httpOnly: true,
  sameSite: 'strict' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
}