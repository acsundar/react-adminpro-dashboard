import { useState } from "react";

// Third-Party
import axios from "axios";
import { toast } from "react-toastify";

// Types
import type { User } from "../../types/user";

// Services
import { deleteUser } from "../../services/userService";

interface DeleteUserModalProps {
  user: User | null;
  handleClose: () => void;
  fetchUsers: () => Promise<void>;
}

export default function DeleteUserModal({
  user,
  handleClose,
  fetchUsers,
}: DeleteUserModalProps) {
  const [isLoading, setIsLoading] = useState(false);

  const deleteUserById = async () => {
    if (user) {
      try {
        setIsLoading(true);
        await deleteUser(user.id);

        toast.success("User deleted successfully.");

        await fetchUsers();
        handleClose();
      } catch (err: unknown) {
        if (axios.isAxiosError<{ message?: string }>(err)) {
          toast.error(
            err.response?.data?.message ||
              err.message ||
              "Unable to delete the user. Please try again.",
          );
        } else {
          toast.error("An unexpected error occurred.");
        }
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-800">Delete User</h2>

          <button
            type="button"
            onClick={handleClose}
            className="text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            X
          </button>
        </div>

        <div>
          <p>
            Are you sure want to delete the{" "}
            <span className="">{user?.name}</span>?
          </p>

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
              type="button"
              onClick={deleteUserById}
              disabled={isLoading}
              className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50 cursor-pointer"
            >
              {isLoading ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
