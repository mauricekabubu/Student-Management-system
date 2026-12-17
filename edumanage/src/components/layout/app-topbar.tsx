"use client";

import {
  Search,
  Bell,
  Menu,
  ChevronDown,
  HelpCircle,
  Check,
  Settings,
  LogOut,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

type AppTopbarProps = {
  onMenuClick: () => void;
};

export function AppTopbar({ onMenuClick }: AppTopbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [academicYear, setAcademicYear] = useState("2026");
  const routeLabel =
    pathname === "/"
      ? "Dashboard"
      : pathname.startsWith("/teacher-portal")
        ? "Teacher Workspace"
      : pathname
          .split("/")
          .filter(Boolean)[0]
          ?.replace(/-/g, " ")
          .replace(/\b\w/g, (letter) => letter.toUpperCase()) ?? "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#e5eaf1] bg-white px-4 sm:px-7">
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={21} />
        </button>

        <div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex">
          <span>Greenfield Academy</span>
          <span>/</span>
          <span className="font-semibold text-[#273444]">{routeLabel}</span>
        </div>

        <div className="sm:hidden">
          <p className="text-sm font-semibold text-[#172b45]">EduManage</p>
          <p className="text-[11px] text-slate-400">Greenfield Academy</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <form
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            const query = search.trim();
            if (query) router.push(`/students?search=${encodeURIComponent(query)}`);
          }}
          className="hidden h-10 w-[230px] items-center gap-2 rounded-lg border border-[#e5eaf1] bg-[#f8fafc] px-3 md:flex"
        >
          <Search size={16} className="text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search anything..."
            className="w-full bg-transparent text-xs outline-none placeholder:text-slate-400"
          />
          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400">
            /
          </kbd>
        </form>

        <label className="hidden xl:flex">
          <span className="sr-only">Academic year</span>
          <select
            value={academicYear}
            onChange={(event) => setAcademicYear(event.target.value)}
            className="h-10 rounded-lg border border-[#e5eaf1] bg-white px-3 text-xs font-semibold text-slate-600 outline-none"
          >
            <option value="2026">2026 Academic Year</option>
            <option value="2025">2025 Academic Year</option>
          </select>
        </label>

        <div className="relative">
          <button
            onClick={() => {
              setNotificationsOpen((open) => !open);
              setProfileOpen(false);
            }}
            className="relative rounded-lg p-2.5 text-slate-500 hover:bg-slate-100"
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
          >
            <Bell size={19} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
          </button>
          {notificationsOpen && (
            <div className="absolute right-0 top-12 w-[300px] rounded-xl border border-[#e5eaf1] bg-white p-2 shadow-xl">
              <div className="flex items-center justify-between px-2 py-2">
                <p className="text-xs font-bold text-[#273444]">Notifications</p>
                <span className="text-[10px] font-semibold text-blue-600">3 unread</span>
              </div>
              {[
                ["Fee payment received", "KES 25,000 · Brian Mwangi"],
                ["Attendance register incomplete", "Grade 8 Blue · Today"],
                ["Examination results ready", "Grade 7 · Term 3"],
              ].map(([title, detail]) => (
                <button
                  key={title}
                  onClick={() => {
                    setNotificationsOpen(false);
                    router.push("/communication");
                  }}
                  className="flex w-full gap-3 rounded-lg px-2 py-3 text-left hover:bg-slate-50"
                >
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-500" />
                  <span>
                    <span className="block text-xs font-semibold text-[#273444]">{title}</span>
                    <span className="mt-1 block text-[10px] text-slate-400">{detail}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={() => router.push("/communication")}
          className="hidden items-center gap-2 rounded-lg px-2 py-2 text-slate-500 hover:bg-slate-100 sm:flex"
          aria-label="Help"
        >
          <HelpCircle size={18} />
          <span className="text-xs font-medium">Help</span>
        </button>

        <div className="hidden h-8 w-px bg-slate-200 sm:block" />

        <div className="relative">
          <button
            onClick={() => {
              setProfileOpen((open) => !open);
              setNotificationsOpen(false);
            }}
            className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-slate-50"
            aria-expanded={profileOpen}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8efff] text-xs font-bold text-blue-700">
              MK
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-xs font-semibold text-[#172b45]">School Admin</p>
              <p className="text-[10px] text-slate-400">Administrator</p>
            </div>
            <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
          </button>
          {profileOpen && (
            <div className="absolute right-0 top-12 w-52 rounded-xl border border-[#e5eaf1] bg-white p-2 shadow-xl">
              <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                <Check size={15} /> My profile
              </button>
              <button onClick={() => router.push("/settings")} className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                <Settings size={15} /> Account settings
              </button>
              <button onClick={() => router.push("/login")} className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium text-red-600 hover:bg-red-50">
                <LogOut size={15} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
