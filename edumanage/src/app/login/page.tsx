
import { GraduationCap, LockKeyhole, User } from "lucide-react";

export default function Page() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-152px)] max-w-md items-center py-8">
      <section className="w-full rounded-xl border border-[#e8ecf2] bg-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white"><GraduationCap size={24} /></div>
          <div><p className="text-lg font-bold text-[#273444]">EduManage</p><p className="text-xs text-[#84909f]">Greenfield Academy</p></div>
        </div>
        <h1 className="text-xl font-bold text-[#273444]">Welcome back</h1>
        <p className="mt-1 text-sm text-[#84909f]">Sign in to continue to your dashboard.</p>
        <div className="mt-6 space-y-4">
          <label className="block text-xs font-semibold text-[#273444]">Email or username
            <div className="mt-2 flex h-11 items-center gap-2 rounded-lg border border-[#e8ecf2] px-3"><User size={16} className="text-[#84909f]" /><input className="w-full text-sm font-normal outline-none" placeholder="name@greenfield.ac.ke" /></div>
          </label>
          <label className="block text-xs font-semibold text-[#273444]">Password
            <div className="mt-2 flex h-11 items-center gap-2 rounded-lg border border-[#e8ecf2] px-3"><LockKeyhole size={16} className="text-[#84909f]" /><input type="password" className="w-full text-sm font-normal outline-none" placeholder="Enter password" /></div>
          </label>
        </div>
        <button className="mt-6 h-11 w-full rounded-lg bg-blue-600 text-xs font-bold text-white hover:bg-blue-700">Sign In</button>
        <button className="mt-4 w-full text-xs font-semibold text-blue-600">Forgot password?</button>
      </section>
    </main>
  );
}
