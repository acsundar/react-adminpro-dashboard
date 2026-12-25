import {
  BriefcaseBusiness,
  ClipboardList,
  IndianRupee,
  Users,
} from "lucide-react";

// Components
import Header from "../components/Header";
import SideBar from "../components/SideBar";
import StatCard from "../components/StatCard";

const stats = [
  {
    title: "Total Users",
    value: "2,450",
    change: "+12.5% from last month",
    icon: Users,
  },
  {
    title: "Total Revenue",
    value: "₹1,25,000",
    change: "+8.2% from last month",
    icon: IndianRupee,
  },
  {
    title: "Active Projects",
    value: "32",
    change: "+4 new projects",
    icon: BriefcaseBusiness,
  },
  {
    title: "Pending Tasks",
    value: "18",
    change: "5 completed this week",
    icon: ClipboardList,
  },
];

const recentUsers = [
  {
    name: "Arun Kumar",
    email: "arun@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    name: "Priya Sharma",
    email: "priya@example.com",
    role: "Editor",
    status: "Active",
  },
  {
    name: "Rahul Raj",
    email: "rahul@example.com",
    role: "User",
    status: "Pending",
  },
  {
    name: "Divya S",
    email: "divya@example.com",
    role: "Editor",
    status: "Active",
  },
];

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      <SideBar />

      <main className="min-w-0 flex-1">
        <Header />

        <div className="p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Overview</h2>
            <p className="mt-1 text-sm text-slate-500">
              Monitor your business performance
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <StatCard key={item.title} {...item} />
            ))}
          </div>

          <section className="mt-8 mb-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 p-5">
              <h3 className="font-semibold">Recent Users</h3>
              <p className="mt-1 text-sm text-slate-500">
                Latest Registered Users
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <td className="p-4">Name</td>
                    <td className="p-4">Email</td>
                    <td className="p-4">Role</td>
                    <td className="p-4">Status</td>
                  </tr>
                </thead>

                <tbody>
                  {recentUsers.map((user) => (
                    <tr key={user.email} className="border-t border-slate-100">
                      <td className="p-4 font-medium">{user.name}</td>
                      <td className="p-4 text-slate-500">{user.email}</td>
                      <td className="p-4">{user.role}</td>
                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs ${user.status === "Active" ? "bg-green-100 text-gray-700" : "bg-amber-100 text-amber-700"}`}
                        >
                          {user.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
