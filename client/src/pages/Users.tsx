import { useCallback, useEffect, useState } from "react";
import { Pencil, RefreshCcw, Search, Trash, UsersIcon } from "lucide-react";

// Components
import Header from "../components/Header";
import SideBar from "../components/SideBar";
import AddEditUserModal from "../Modals/Users/AddEditUserModal";
import DeleteUserModal from "../Modals/Users/DeleteUserModal";

// Types
import type { User } from "../types/user";

// Services
import { getUsers } from "../services/userService";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);

  // Filter
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Modal
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [showAddEditUserModal, setShowAddEditUserModal] = useState(false);

  // Loading
  const [loading, setLoading] = useState<boolean>(true);

  // Error
  const [error, setError] = useState("");

  const fetchUsers = useCallback(async () => {
    try {
      setError("");

      const data = await getUsers();
      setUsers(data);
    } catch {
      setError("Unable to load users. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const filteredUsers = users.filter((user) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      user.name.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search);

    const matchesRole = roleFilter === "All" || roleFilter === user.role;

    const matchesStatus =
      statusFilter === "All" || statusFilter === user.status;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const totalUsers = filteredUsers.length;
  const totalPages = Math.ceil(totalUsers / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const endIndex = startIndex + usersPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  useEffect(() => {
    let isMounted = true;

    async function loadUsers() {
      try {
        setLoading(true);
        setError("");

        const data = await getUsers();

        if (isMounted) {
          setUsers(data);
        }
      } catch (error) {
        console.error("Failed to fetch the users: ", error);

        if (isMounted) {
          setError("Unable to load users. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
    loadUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <main className="min-w-0 flex-1">
        <Header />

        <div className="p-5 md:p-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">
                Users Management
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Monitor your application users
              </p>
            </div>

            <div className="flex justify-end gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
                <UsersIcon size={18} className="text-slate-400" />
                <span className="text-sm font-medium text-slate-500">
                  {filteredUsers.length} / {users.length} Users
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedUser(null);
                  setShowAddEditUserModal(true);
                }}
                className="rounded-lg px-4 py-3 text-white bg-blue-600 hover:bg-blue-700 cursor-pointer"
              >
                + Add User
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-semibold text-slate-800">All Users</h2>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="search"
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-blue-500 sm:w-64"
                  />
                </div>

                <select
                  value={roleFilter}
                  onChange={(e) => {
                    setRoleFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Roles</option>
                  <option value="Admin">Admin</option>
                  <option value="Editor">Editor</option>
                  <option value="Viewer">Viewer</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>

                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setRoleFilter("All");
                    setStatusFilter("All");
                    setCurrentPage(1);
                  }}
                  className="rounded-lg bg-blue-600 hover:bg-blue-700 text-white border border-slate-300 px-3 py-2 text-sm cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>

            {loading ? (
              <div className="p-10 text-center text-slate-500">
                Loading users...
              </div>
            ) : error ? (
              <div className="p-10 text-center">
                <p className="mb-3 text-sm text-red-600">{error}</p>
                <button
                  onClick={() => {
                    setLoading(true);
                    void fetchUsers();
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
                >
                  <RefreshCcw size={16} />
                  Retry
                </button>
              </div>
            ) : users.length === 0 ? (
              <div className="p-10 text-center text-slate-500">
                No users found
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500">
                      <tr>
                        <th className="px-5 py-4 font-bold">Name</th>
                        <th className="px-5 py-4 font-bold">Email</th>
                        <th className="px-5 py-4 font-bold">Role</th>
                        <th className="px-5 py-4 font-bold">Status</th>
                        <th className="px-5 py-4 font-bold">Actions</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {filteredUsers.length === 0 && !loading && (
                        <tr>
                          <td
                            colSpan={5}
                            className="py-8 text-center text-slate-500"
                          >
                            No users found
                          </td>
                        </tr>
                      )}
                      {paginatedUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-slate-50">
                          <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-800">
                            {user.name}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                            {user.email}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                            {user.role}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-medium ${user.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}
                            >
                              {user.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex gap-4">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedUser(user);
                                  setShowAddEditUserModal(true);
                                }}
                                title="Edit User"
                                className="text-blue-600 hover:text-blue-800 cursor-pointer"
                              >
                                <Pencil size={20} />
                              </button>
                              <button
                                type="button"
                                onClick={() => setUserToDelete(user)}
                                title="Delete User"
                                className="text-red-600 hover:text-red-800 cursor-pointer"
                              >
                                <Trash size={20} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="flex flex-col gap-3 border-t border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-500">
                      Rows per page
                    </span>

                    <select
                      value={usersPerPage}
                      onChange={(e) => {
                        setUsersPerPage(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="rounded-ld border border-slate-200 px-2 py-1 text-sm"
                    >
                      <option value="5">5</option>
                      <option value="10">10</option>
                      <option value="15">15</option>
                      <option value="20">20</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-500">
                      {totalUsers === 0
                        ? "0 Users"
                        : `${startIndex + 1}-${Math.min(endIndex, totalUsers)} of ${totalUsers} users`}
                    </span>

                    <button
                      type="button"
                      onClick={() => setCurrentPage((prev) => prev - 1)}
                      disabled={currentPage === 1}
                      className="rounded-lg border px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>

                    <span className="text-sm font-medium">
                      {currentPage} / {Math.max(totalPages, 1)}
                    </span>

                    <button
                      type="button"
                      onClick={() => setCurrentPage((prev) => prev + 1)}
                      disabled={currentPage >= totalPages}
                      className="rounded-lg border px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {showAddEditUserModal && (
            <AddEditUserModal
              handleClose={() => {
                setSelectedUser(null);
                setShowAddEditUserModal(false);
              }}
              fetchUsers={fetchUsers}
              userToEdit={selectedUser}
            />
          )}

          {userToDelete && (
            <DeleteUserModal
              user={userToDelete}
              handleClose={() => setUserToDelete(null)}
              fetchUsers={fetchUsers}
            />
          )}
        </div>
      </main>
    </div>
  );
}
