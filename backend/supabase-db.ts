import { getSupabaseAdmin } from '@/lib/supabase-admin'

export interface User {
  id: string
  email: string
  password: string
  name: string
  role: string
  created_at: string
  updated_at: string
}

const userSelect = 'id,email,password,name,role,created_at,updated_at'

function supabaseAdmin() {
  return getSupabaseAdmin()
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const { data, error } = await supabaseAdmin()
    .from('users')
    .select(userSelect)
    .eq('email', email)
    .maybeSingle()

  if (error) {
    console.error('Error fetching user by email:', error)
    return null
  }

  return data
}

export async function getUserByName(name: string): Promise<User | null> {
  const { data, error } = await supabaseAdmin()
    .from('users')
    .select(userSelect)
    .eq('name', name)
    .maybeSingle()

  if (error) {
    console.error('Error fetching user by name:', error)
    return null
  }

  const user = data;
  console.log('User found:', user);
  console.log('Password from DB:', user?.password);

  return data
}

export async function getAllUsers(): Promise<User[]> {
  const { data, error } = await supabaseAdmin()
    .from('users')
    .select(userSelect)

  if (error) {
    console.error('Error fetching all users:', error)
    return []
  }

  return data || []
}

export async function createUser(
  email: string,
  password: string,
  name: string
): Promise<User> {
  const { data, error } = await supabaseAdmin()
    .from('users')
    .insert({
      email,
      password,
      name,
      role: 'admin',
    })
    .select(userSelect)
    .single()

  if (error || !data) {
    console.error('Failed to create user:', error)
    throw new Error(error?.message || 'Unable to create user')
  }

  return data
}

export async function deleteUser(id: string): Promise<boolean> {
  const { error } = await supabaseAdmin()
    .from('users')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting user:', error)
    return false
  }

  return true
}

export async function authenticateUser(name: string, password: string): Promise<User | null> {
  const user = await getUserByName(name);
  console.log('User found:', user);
  console.log('Password from DB:', user?.password);
  console.log('Password received:', password);

  if (!user) {
    return null;
  }

  // Import bcrypt here to avoid circular dependencies
  const bcrypt = require('bcryptjs');
  const passwordMatches = await bcrypt.compare(password, user.password);
  console.log('bcrypt.compare result:', passwordMatches);

  return passwordMatches ? user : null;
}
