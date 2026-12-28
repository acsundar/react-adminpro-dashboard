import api from "./api";
import type { User, ApiResponse } from "../types/user";

// GET ALL USERS
export async function getUsers(): Promise<User[]> {
  const response = await api.get<ApiResponse<User[]>>("/users");

  return response.data.data;
}

// GET SINGLE USER
export async function getUserById(id: number): Promise<User> {
  const response = await api.get<ApiResponse<User>>(`/users/${id}`);

  return response.data.data;
}

// CREATE NEW USER
export async function createUser(
  user: Omit<User, "id" | "created_at" | "updated_at">,
): Promise<User> {
  const response = await api.post<ApiResponse<User>>("/users", user);

  return response.data.data;
}

// EDIT USER
export async function editUser(
  id: number,
  user: Omit<User, "id" | "created_at" | "updated_at">,
): Promise<User> {
  const response = await api.put<ApiResponse<User>>(`/users/${id}`, user);

  return response.data.data;
}

// DELETE USER
export async function deleteUser(id: number): Promise<void> {
  await api.delete(`/users/${id}`);
}
