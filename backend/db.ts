// Legacy MySQL database functions (for local development)
// These will be replaced with Supabase functions in production

import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'eclat_ambition',
  port: parseInt(process.env.DB_PORT || '3306'),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  role: string;
  created_at: Date;
  updated_at: Date;
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return (rows as User[])[0] || null;
  } finally {
    connection.release();
  }
}

export async function getUserByName(name: string): Promise<User | null> {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query(
      'SELECT * FROM users WHERE name = ?',
      [name]
    );
    return (rows as User[])[0] || null;
  } finally {
    connection.release();
  }
}

export async function getAllUsers(): Promise<User[]> {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query('SELECT * FROM users');
    return rows as User[];
  } finally {
    connection.release();
  }
}

export async function createUser(
  email: string,
  password: string,
  name: string
): Promise<User> {
  const connection = await pool.getConnection();
  try {
    const [result] = await connection.query(
      'INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)',
      [email, password, name, 'admin']
    );

    const insertResult = result as any;
    return {
      id: insertResult.insertId,
      email,
      password,
      name,
      role: 'admin',
      created_at: new Date(),
      updated_at: new Date(),
    };
  } finally {
    connection.release();
  }
}

export async function deleteUser(id: number): Promise<boolean> {
  const connection = await pool.getConnection();
  try {
    const [result] = await connection.query('DELETE FROM users WHERE id = ?', [
      id,
    ]);
    const deleteResult = result as any;
    return deleteResult.affectedRows > 0;
  } finally {
    connection.release();
  }
}

export async function closePool(): Promise<void> {
  await pool.end();
}
