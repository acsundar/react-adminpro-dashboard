import { useNavigate, NavLink } from "react-router-dom";
import {
  FileText,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
} from "lucide-react";

// Auth
import { useAuth } from "../hooks/useAuth";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  { name: "Users", icon: Users, path: "/users" },
  { name: "Reports", icon: FileText, path: "/reports" },
  { name: "Settings", icon: Settings, path: "/settings" },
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
        {menuItems.map(({ name, icon: Icon, path }) => (
          <NavLink
            key={name}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 transition ${isActive ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"}`
            }
          >
            <Icon size={20} />
            {name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-3">
        <button className="flex w-full items-center cursor-pointer gap-3 rounded-lg px-4 py-3 text-slate-300 transition hover:bg-slate-800 hover:text-white">
          <HelpCircle size={20} />
          Help Center
        </button>

        <button
          onClick={handleLogout}
          className="flex w-full items-center cursor-pointer gap-3 rounded-lg px-4 py-3 text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}
