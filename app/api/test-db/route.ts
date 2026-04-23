import { NextResponse } from 'next/server';
import { getAllUsers } from '@/backend/supabase-db';

export async function GET() {
  try {
    const users = await getAllUsers();
    return NextResponse.json({
      success: true,
      users: users.map(u => ({ id: u.id, name: u.name, email: u.email, role: u.role }))
    });
  } catch (error) {
    console.error('Database test error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}