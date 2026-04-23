// Database abstraction layer - automatically switches between MySQL (dev) and Supabase (prod)
import { getUserByEmail as mysqlGetUserByEmail, getUserByName as mysqlGetUserByName, getAllUsers as mysqlGetAllUsers, createUser as mysqlCreateUser, deleteUser as mysqlDeleteUser, User as MySQLUser } from './db.js';
import { getUserByEmail as supabaseGetUserByEmail, getUserByName as supabaseGetUserByName, getAllUsers as supabaseGetAllUsers, createUser as supabaseCreateUser, deleteUser as supabaseDeleteUser, User as SupabaseUser } from './supabase-db.js';

// Check if we're in production (Supabase) or development (MySQL)
const isProduction = process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_SUPABASE_URL;

// Export the appropriate User type
export type User = MySQLUser | SupabaseUser;

export async function getUserByEmail(email: string): Promise<User | null> {
  if (isProduction) {
    return await supabaseGetUserByEmail(email);
  }
  return await mysqlGetUserByEmail(email);
}

export async function getUserByName(name: string): Promise<User | null> {
  if (isProduction) {
    return await supabaseGetUserByName(name);
  }
  return await mysqlGetUserByName(name);
}

export async function getAllUsers(): Promise<User[]> {
  if (isProduction) {
    return await supabaseGetAllUsers();
  }
  return await mysqlGetAllUsers();
}

export async function createUser(email: string, password: string, name: string): Promise<User> {
  if (isProduction) {
    return await supabaseCreateUser(email, password, name);
  }
  return await mysqlCreateUser(email, password, name);
}

export async function deleteUser(id: number | string): Promise<boolean> {
  if (isProduction) {
    return await supabaseDeleteUser(id as string);
  }
  return await mysqlDeleteUser(id as number);
}