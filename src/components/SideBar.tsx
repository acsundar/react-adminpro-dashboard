import {
  FileText,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Users", icon: Users, active: false },
  { label: "Reports", icon: FileText, active: false },
  { label: "Settings", icon: Settings, active: false },
];

export default function SideBar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="flex w-64 min-h-screen flex-col bg-slate-950 p-5 text-white">
      <h1 className="mb-10 text-2xl font-bold">
        Admin<span className="text-blue-400">Pro</span>
      </h1>

      <p className="mb-3 text-xs uppercase text-slate-400">Main Menu</p>

      <nav className="flex flex-col gap-2">
        {menuItems.map(({ label, icon: Icon, active }) => (
          <button
            key={label}
            className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm ${active ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-800"}`}
          >
            <Icon size={19} />
            {label}
          </button>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-3">
        <button className="flex items-center gap-3 px-4 py-2 text-sm text-slate-300">
          <HelpCircle size={18} />
          Help Center
        </button>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}
