"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  BookOpen,
  CalendarCheck,
  FileText,
  Wallet,
  BriefcaseBusiness,
  MessageSquare,
  BarChart3,
  Settings,
  GraduationCap,
  X,
  UsersRound,
  Clock3,
  ClipboardCheck,
  Megaphone,
  FolderOpen,
  UserRound,
  Bell,
  Sparkles,
} from "lucide-react";

const navigation = [
  {
    title: "OVERVIEW",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "SCHOOL MANAGEMENT",
    items: [
      { label: "Admissions", href: "/admissions", icon: ClipboardList },
      { label: "Students", href: "/students", icon: Users },
      { label: "Academics", href: "/academics", icon: BookOpen },
      { label: "Attendance", href: "/attendance", icon: CalendarCheck },
      { label: "Examinations", href: "/examinations", icon: FileText },
      { label: "Finance", href: "/finance", icon: Wallet },
      { label: "Staff", href: "/staff", icon: BriefcaseBusiness },
      { label: "Parents", href: "/parents", icon: Users },
    ],
  },
  {
    title: "COMMUNICATION",
    items: [
      { label: "EduManage AI", href: "/ai", icon: Sparkles },
      { label: "Messages", href: "/communication", icon: MessageSquare },
      { label: "Reports", href: "/reports", icon: BarChart3 },
    ],
  },
  {
    title: "CONFIGURATION",
    items: [
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
  {
    title: "PORTALS",
    items: [
      { label: "Teacher Portal", href: "/teacher-portal", icon: BriefcaseBusiness },
      { label: "Parent Portal", href: "/parent-portal", icon: UsersRound },
      { label: "Student Portal", href: "/student-portal", icon: GraduationCap },
    ],
  },
];

const teacherNavigation = [
  {
    title: "TEACHER WORKSPACE",
    items: [
      { label: "Overview", href: "/teacher-portal", icon: LayoutDashboard },
      { label: "My Timetable", href: "/teacher-portal/timetable", icon: CalendarCheck },
      { label: "My Classes", href: "/teacher-portal/classes", icon: Users },
      { label: "My Subjects", href: "/teacher-portal/subjects", icon: BookOpen },
    ],
  },
  {
    title: "TEACHING",
    items: [
      { label: "Lesson Planning", href: "/teacher-portal/lesson-planning", icon: ClipboardList },
      { label: "Curriculum Coverage", href: "/teacher-portal/curriculum", icon: FileText },
      { label: "Attendance", href: "/teacher-portal/attendance", icon: UserRound },
      { label: "Assessments & Marks", href: "/teacher-portal/assessments", icon: ClipboardCheck },
      { label: "Assignments", href: "/teacher-portal/assignments", icon: Clock3 },
      { label: "Student Performance", href: "/teacher-portal/performance", icon: BarChart3 },
    ],
  },
  {
    title: "RESOURCES & COMMUNICATION",
    items: [
      { label: "Teaching Resources", href: "/teacher-portal/resources", icon: FolderOpen },
      { label: "Announcements", href: "/teacher-portal/announcements", icon: Megaphone },
      { label: "Messages", href: "/teacher-portal/messages", icon: MessageSquare },
      { label: "Notifications", href: "/teacher-portal/notifications", icon: Bell },
      { label: "EduManage AI", href: "/ai?role=Teacher&module=Teacher%20Workspace&return=/teacher-portal", icon: Sparkles },
    ],
  },
  {
    title: "PERSONAL",
    items: [
      { label: "My Profile", href: "/teacher-portal/profile", icon: UserRound },
      { label: "Settings", href: "/teacher-portal/settings", icon: Settings },
    ],
  },
];

type AppSidebarProps = {
  onClose?: () => void;
};

export function AppSidebar({ onClose }: AppSidebarProps) {
  const pathname = usePathname();
  const visibleNavigation = pathname.startsWith("/teacher-portal")
    ? teacherNavigation
    : navigation;

  return (
    <aside className="sticky top-0 flex h-screen w-[258px] shrink-0 flex-col bg-[#40546b] text-white">
      <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-6">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500">
            <GraduationCap size={23} strokeWidth={2.2} />
          </div>
          <div>
            <p className="text-[19px] font-bold tracking-tight">EduManage</p>
            <p className="text-[10px] font-medium tracking-[0.16em] text-blue-200">
              SCHOOL MANAGEMENT
            </p>
          </div>
        </Link>
        {onClose && (
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-blue-100 hover:bg-white/10 lg:hidden"
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <div className="border-b border-white/10 px-5 py-4">
        <div className="rounded-xl bg-white/[0.08] p-3">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-200">
            Current institution
          </p>
          <p className="mt-1 text-sm font-semibold">Greenfield Academy</p>
          <p className="mt-1 text-xs text-blue-200">Meru, Kenya</p>
        </div>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {visibleNavigation.map((section) => (
          <div key={section.title}>
            <p className="mb-2 px-3 text-[10px] font-bold tracking-[0.14em] text-blue-200/65">
              {section.title}
            </p>
            <div className="space-y-1">
              {section.items.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/dashboard" &&
                    pathname.startsWith(`${item.href}/`));

                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors ${
                      active
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-blue-100/80 hover:bg-white/[0.08] hover:text-white"
                    }`}
                  >
                    <Icon size={17} strokeWidth={1.9} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="rounded-xl bg-white/[0.07] p-3">
          <p className="text-xs font-semibold">EduManage Demo</p>
          <p className="mt-1 text-[11px] text-blue-200">
            Demonstration environment
          </p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-full rounded-full bg-emerald-400" />
          </div>
          <p className="mt-2 text-[10px] text-blue-200/70">
            All systems operational
          </p>
        </div>
      </div>
    </aside>
  );
}
