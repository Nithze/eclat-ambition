import { NextRequest, NextResponse } from 'next/server';
import { authenticateUser } from '@/backend/supabase-db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, password } = body;

    console.log('Login attempt:', { name, password: password ? '[HIDDEN]' : undefined });

    if (!name || !password) {
      return NextResponse.json({ error: 'Nom et mot de passe sont requis' }, { status: 400 });
    }

    const user = await authenticateUser(name, password);

    if (!user) {
      return NextResponse.json({ error: 'Nom ou mot de passe invalide' }, { status: 401 });
    }

    return NextResponse.json({ success: true, user: { id: user.id, name: user.name, email: user.email, role: user.role } }, { status: 200 });
  } catch (error) {
    console.error('Erreur de connexion admin:', error);
    return NextResponse.json({ error: 'Erreur interne du serveur' }, { status: 500 });
  }
}
