import Header from "../components/Header";
import SideBar from "../components/SideBar";

export default function Reports() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <main className="min-w-0 flex-1">
        <Header />

        <div className="p-5 md:p-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
              {/* <p className="mt-1 text-sm text-slate-500">
                Monitor your application users
              </p> */}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
