import { pool } from "../config/db";
import type { CreateUserInput, UpdateUserInput, User } from "../types/user";

// GET ALL USERS
export async function getAllUsers(): Promise<User[]> {
  const result = await pool.query("SELECT * FROM users ORDER BY id DESC");

  return result.rows as User[];
}

// GET USER BY ID
export async function getUserById(id: number): Promise<User | null> {
  const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);

  return (result.rows[0] as User) || null;
}

// CREATE USER
export async function createUser(user: CreateUserInput): Promise<User> {
  const { name, email, role, status } = user;

  const result = await pool.query(
    `INSERT INTO users (name, email, role, status) VALUES ($1, $2, $3, $4) RETURNING *`,
    [name, email, role, status],
  );

  return result.rows[0] as User;
}

// UPDATE USER
export async function updateUser(
  id: number,
  user: UpdateUserInput,
): Promise<User | null> {
  const { name, email, role, status } = user;

  const result = await pool.query(
    `UPDATE users SET name = $1, email = $2, role = $3, status = $4, updated_at = CURRENT_TIMESTAMP WHERE id = $5 RETURNING *`,
    [name, email, role, status, id],
  );

  return (result.rows[0] as User) || null;
}

// DELETE USER
export async function deleteUser(id: number): Promise<boolean> {
  const result = await pool.query("DELETE FROM users WHERE id = $1", [id]);

  return (result.rowCount ?? 0) > 0;
}
