import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-auto min-h-20 sm:h-20 flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8 py-4">
      <div className="mb-3 sm:mb-auto">
        <h2 className="text-xl font-semibold text-slate-800">Dashboard</h2>
        <p className="hidden sm:block text-sm text-slate-500">
          Welcome back! Here's your business overview
        </p>
      </div>

      <div className="flex flex-col sm:flex-row w-full sm:w-auto items-center justify-between sm:justify-end gap-5">
        <div className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2">
          <Search size={17} className="text-slate-500" />
          <input
            placeholder="Search..."
            className="w-32 bg-transparent text-sm outline-none"
          />
        </div>

        <button aria-label="Notifications">
          <Bell className="text-slate-600" />
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
          CS
        </div>
      </div>
    </header>
  );
}
