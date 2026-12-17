"use client";

import Link from "next/link";
import { CalendarCheck, ChevronRight, ClipboardCheck, GraduationCap, Megaphone, Users } from "lucide-react";

const schedule = [
  { time: "8:00 AM", end: "8:40 AM", subject: "Mathematics", className: "Grade 8 Red", room: "Room 12", status: "Completed" },
  { time: "9:40 AM", end: "10:20 AM", subject: "Mathematics", className: "Grade 7 Blue", room: "Room 8", status: "Next lesson" },
  { time: "11:00 AM", end: "11:40 AM", subject: "Mathematics", className: "Grade 9 Green", room: "Room 14", status: "Upcoming" },
  { time: "1:20 PM", end: "2:00 PM", subject: "Class meeting", className: "Grade 8 Red", room: "Room 12", status: "Upcoming" },
];

export default function TeacherPortalPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-slate-400">Wednesday, 16 December 2026</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#273444]">Good morning, David</h1>
          <p className="mt-1.5 text-sm text-[#84909f]">Here is your teaching schedule and priorities for today.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/teacher-portal/attendance" className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700">
            <CalendarCheck size={16} /> Mark Attendance
          </Link>
          <Link href="/teacher-portal/lesson-planning" className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#e8ecf2] bg-white px-4 text-xs font-semibold text-[#84909f] hover:bg-slate-50">
            <ClipboardCheck size={16} /> Create Lesson Plan
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Assigned classes", "6", "+2 class teacher duties", Users],
          ["Assigned subjects", "3", "Mathematics & applied maths", GraduationCap],
          ["Students", "238", "Across 6 classes", Users],
          ["Lessons today", "4", "1 completed", CalendarCheck],
        ].map(([label, value, detail, Icon]) => (
          <div key={String(label)} className="rounded-xl border border-[#e8ecf2] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,.025)]">
            <div className="flex items-start justify-between">
              <p className="text-[13px] font-medium text-[#84909f]">{String(label)}</p>
              <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600"><Icon size={18} /></div>
            </div>
            <p className="mt-3 text-[26px] font-bold tracking-tight text-[#273444]">{String(value)}</p>
            <p className="mt-2 text-[11px] font-medium text-emerald-600">{String(detail)}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,.7fr)]">
        <div className="overflow-hidden rounded-xl border border-[#e8ecf2] bg-white">
          <div className="flex items-center justify-between border-b border-[#edf0f4] px-5 py-4">
            <div><h2 className="text-sm font-bold text-[#273444]">Today&apos;s Teaching Schedule</h2><p className="mt-1 text-xs text-[#84909f]">4 lessons assigned</p></div>
            <Link href="/teacher-portal/timetable" className="text-xs font-semibold text-blue-600">View timetable</Link>
          </div>
          <div className="divide-y divide-[#edf0f4]">
            {schedule.map((lesson) => (
              <Link key={`${lesson.time}-${lesson.className}`} href="/teacher-portal/timetable" className="flex flex-col gap-3 px-5 py-4 hover:bg-slate-50 sm:flex-row sm:items-center">
                <div className="w-24 shrink-0"><p className="text-xs font-bold text-[#273444]">{lesson.time}</p><p className="mt-1 text-[10px] text-[#84909f]">{lesson.end}</p></div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2"><p className="text-xs font-semibold text-[#273444]">{lesson.subject}</p>{lesson.status === "Next lesson" && <span className="rounded-md bg-blue-50 px-2 py-1 text-[9px] font-bold text-blue-700">NEXT LESSON</span>}</div>
                  <p className="mt-1 text-[11px] text-[#84909f]">{lesson.className} · {lesson.room}</p>
                </div>
                <span className={`w-fit rounded-md px-2 py-1 text-[10px] font-semibold ${lesson.status === "Completed" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{lesson.status}</span>
                <ChevronRight size={16} className="text-slate-300" />
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl border border-[#e8ecf2] bg-white p-5">
            <h2 className="text-sm font-bold text-[#273444]">Priority Tasks</h2>
            <div className="mt-4 space-y-3">
              {[["Submit Grade 8 Red marks","Due today","/teacher-portal/assessments"],["Complete lesson coverage","2 lessons pending","/teacher-portal/lesson-planning"],["Review Grade 7 attendance","18% incomplete","/teacher-portal/attendance"]].map(([title, detail, href]) => (
                <Link key={title} href={href} className="flex items-center justify-between rounded-lg border border-[#edf0f4] p-3 hover:bg-slate-50">
                  <div><p className="text-xs font-semibold text-[#273444]">{title}</p><p className="mt-1 text-[10px] text-amber-600">{detail}</p></div><ChevronRight size={15} className="text-slate-300" />
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-[#e8ecf2] bg-white p-5">
            <div className="flex items-center gap-2"><Megaphone size={17} className="text-blue-600" /><h2 className="text-sm font-bold text-[#273444]">Announcements</h2></div>
            <div className="mt-4 space-y-3 text-xs"><p className="font-semibold text-[#273444]">End-term examinations</p><p className="-mt-2 text-[11px] text-[#84909f]">Results entry closes Friday at 4:00 PM.</p><p className="border-t border-[#edf0f4] pt-3 font-semibold text-[#273444]">Staff development meeting</p><p className="-mt-2 text-[11px] text-[#84909f]">Conference Hall · 3:30 PM.</p></div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {[["Recent attendance","Grade 8 Red · 95% present","/teacher-portal/attendance",CalendarCheck],["Pending assessment","Mathematics CAT 2 · 24 missing","/teacher-portal/assessments",ClipboardCheck],["Student support","6 students need intervention","/teacher-portal/performance",Users]].map(([title, detail, href, Icon]) => (
          <Link key={String(title)} href={String(href)} className="flex items-center gap-4 rounded-xl border border-[#e8ecf2] bg-white p-5 hover:border-blue-200 hover:shadow-sm">
            <div className="rounded-lg bg-emerald-50 p-3 text-emerald-600"><Icon size={19} /></div><div className="min-w-0 flex-1"><p className="text-xs font-bold text-[#273444]">{String(title)}</p><p className="mt-1 text-[11px] text-[#84909f]">{String(detail)}</p></div><ChevronRight size={16} className="text-slate-300" />
          </Link>
        ))}
      </section>
    </div>
  );
}
