import { useState, type FormEvent } from "react";

// API Calls
import axios from "axios";

// Type
import type { User, UserRole, UserStatus } from "../../types/user";

// Services
import { createUser, editUser } from "../../services/userService";

interface AddEditUserModalProps {
  handleClose: () => void;
  fetchUsers: () => Promise<void>;
  userToEdit?: User | null;
}

export default function AddEditUserModal({
  handleClose,
  fetchUsers,
  userToEdit = null,
}: AddEditUserModalProps) {
  const [name, setName] = useState(userToEdit?.name ?? "");
  const [email, setEmail] = useState(userToEdit?.email ?? "");
  const [role, setRole] = useState<UserRole>(userToEdit?.role ?? "Viewer");
  const [status, setStatus] = useState<UserStatus>(
    userToEdit?.status ?? "Active",
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    try {
      setIsLoading(true);

      if (!userToEdit) {
        await createUser({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          role,
          status,
        });
      } else {
        await editUser(userToEdit.id, {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          role,
          status,
        });
      }

      await fetchUsers();
      handleClose();
    } catch (err: unknown) {
      if (axios.isAxiosError<{ message?: string }>(err)) {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to save user. Please try again.",
        );
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-800">
            {userToEdit ? "Edit User" : "Add New User"}
          </h2>

          <button
            type="button"
            onClick={handleClose}
            className="text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            X
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>

            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter full name"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>

            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email Address"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Role</label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full rounded-lg border p-3"
            >
              <option value="Admin">Admin</option>
              <option value="Editor">Editor</option>
              <option value="Viewer">Viewer</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Status</label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as UserStatus)}
              className="w-full rounded-lg border p-3"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={isLoading}
              className="rounded-lg border px-4 py-2 cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
            >
              {isLoading
                ? "Saving..."
                : userToEdit
                  ? "Update User"
                  : "Save User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
