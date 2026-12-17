import Link from "next/link";
import {
  Users,
  UserCheck,
  Wallet,
  GraduationCap,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  CalendarDays,
  Clock,
  MoreHorizontal,
} from "lucide-react";

const stats = [
  {
    label: "Total Students",
    value: "1,248",
    change: "+8.2%",
    positive: true,
    note: "vs previous term",
    icon: Users,
    color: "bg-blue-50 text-blue-600",
  },
  {
    label: "Teaching Staff",
    value: "68",
    change: "+2",
    positive: true,
    note: "new this term",
    icon: UserCheck,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Fee Collection",
    value: "KES 8.4M",
    change: "+12.5%",
    positive: true,
    note: "vs previous term",
    icon: Wallet,
    color: "bg-amber-50 text-amber-600",
  },
  {
    label: "Attendance Rate",
    value: "94.6%",
    change: "-0.8%",
    positive: false,
    note: "vs last week",
    icon: GraduationCap,
    color: "bg-violet-50 text-violet-600",
  },
];

const collection = [
  { month: "Jan", value: 42 },
  { month: "Feb", value: 58 },
  { month: "Mar", value: 48 },
  { month: "Apr", value: 72 },
  { month: "May", value: 62 },
  { month: "Jun", value: 86 },
  { month: "Jul", value: 68 },
  { month: "Aug", value: 92 },
  { month: "Sep", value: 76 },
  { month: "Oct", value: 84 },
  { month: "Nov", value: 70 },
  { month: "Dec", value: 96 },
];

const payments = [
  {
    name: "Brian Mwangi",
    admission: "ADM-2024-0182",
    date: "Today, 10:42 AM",
    method: "M-Pesa",
    amount: "KES 25,000",
    initials: "BM",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Faith Njeri",
    admission: "ADM-2023-0094",
    date: "Today, 09:18 AM",
    method: "Bank",
    amount: "KES 18,500",
    initials: "FN",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Kevin Mutua",
    admission: "ADM-2025-0261",
    date: "Yesterday",
    method: "M-Pesa",
    amount: "KES 12,000",
    initials: "KM",
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Sharon Wanjiku",
    admission: "ADM-2024-0157",
    date: "Yesterday",
    method: "Cash",
    amount: "KES 8,000",
    initials: "SW",
    color: "bg-emerald-100 text-emerald-700",
  },
];

const events = [
  {
    day: "18",
    month: "DEC",
    title: "End of Term Examinations",
    detail: "All classes · 8:00 AM",
    color: "bg-blue-50 text-blue-700",
  },
  {
    day: "20",
    month: "DEC",
    title: "Staff Academic Meeting",
    detail: "Conference Hall · 10:00 AM",
    color: "bg-violet-50 text-violet-700",
  },
  {
    day: "22",
    month: "DEC",
    title: "Closing Day",
    detail: "School Grounds · 9:00 AM",
    color: "bg-amber-50 text-amber-700",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium text-slate-400">
            Tuesday, 16 December 2026
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#172b45] sm:text-[28px]">
            Good afternoon, Administrator
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here&apos;s what&apos;s happening at Greenfield Academy today.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/students/new"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={16} />
            Add Student
          </Link>
          <Link
            href="/reports"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#e5eaf1] bg-white px-4 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            <CalendarDays size={15} />
            View Reports
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon = stat.positive ? ArrowUpRight : ArrowDownRight;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-[#e8edf3] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)]"
            >
              <div className="flex items-start justify-between">
                <p className="text-[13px] font-medium text-slate-500">
                  {stat.label}
                </p>
                <div className={`rounded-lg p-2.5 ${stat.color}`}>
                  <Icon size={19} />
                </div>
              </div>
              <p className="mt-3 text-[27px] font-bold tracking-tight text-[#172b45]">
                {stat.value}
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-[11px]">
                <span
                  className={`inline-flex items-center gap-0.5 font-semibold ${
                    stat.positive ? "text-emerald-600" : "text-red-500"
                  }`}
                >
                  <TrendIcon size={13} />
                  {stat.change}
                </span>
                <span className="text-slate-400">{stat.note}</span>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-xl border border-[#e8edf3] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)] xl:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-[#172b45]">
                Fee Collection Overview
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Monthly collection performance · 2026
              </p>
            </div>
            <button className="rounded-lg border border-[#e5eaf1] px-3 py-2 text-xs font-medium text-slate-600">
              This Year
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[27px] font-bold tracking-tight text-[#172b45]">
                KES 8,420,000
              </p>
              <p className="mt-1 text-xs text-emerald-600">
                +12.5% <span className="text-slate-400">compared to last year</span>
              </p>
            </div>
            <div className="flex items-center gap-4 text-[10px] text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                Collections
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-100" />
                Target
              </span>
            </div>
          </div>

          <div className="mt-5 flex h-[190px] items-end gap-2 border-b border-slate-100 pb-0 sm:gap-3">
            {collection.map((item) => (
              <div
                key={item.month}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <div className="flex h-full w-full items-end justify-center gap-1">
                  <div
                    className="w-full max-w-[15px] rounded-t-[3px] bg-blue-600 transition hover:bg-blue-700"
                    style={{ height: `${item.value}%` }}
                    title={`${item.month}: collection index ${item.value}`}
                  />
                  <div
                    className="hidden w-full max-w-[15px] rounded-t-[3px] bg-blue-100 sm:block"
                    style={{ height: `${Math.max(item.value - 12, 15)}%` }}
                  />
                </div>
                <span className="pb-2 text-[10px] text-slate-400">
                  {item.month}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#e8edf3] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-[#172b45]">
                Attendance Today
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Student attendance summary
              </p>
            </div>
            <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
              <MoreHorizontal size={19} />
            </button>
          </div>

          <div className="flex flex-col items-center py-7">
            <div className="relative flex h-40 w-40 items-center justify-center rounded-full"
              style={{
                background:
                  "conic-gradient(#16a36a 0% 94.6%, #e9eef5 94.6% 100%)",
              }}
            >
              <div className="flex h-[118px] w-[118px] flex-col items-center justify-center rounded-full bg-white">
                <p className="text-[29px] font-bold text-[#172b45]">94.6%</p>
                <p className="text-[10px] text-slate-400">Present</p>
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-slate-500">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Present
              </span>
              <span className="font-semibold text-[#172b45]">1,181</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-slate-500">
                <span className="h-2 w-2 rounded-full bg-red-400" />
                Absent
              </span>
              <span className="font-semibold text-[#172b45]">42</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-slate-500">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Late
              </span>
              <span className="font-semibold text-[#172b45]">25</span>
            </div>
          </div>

          <Link
            href="/attendance"
            className="mt-5 flex items-center justify-center gap-1 border-t border-slate-100 pt-4 text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            View attendance <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="overflow-hidden rounded-xl border border-[#e8edf3] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.025)] xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-sm font-bold text-[#172b45]">
                Recent Payments
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Latest transactions recorded
              </p>
            </div>
            <Link
              href="/finance/payments"
              className="text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              View all
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-slate-50/80 text-[10px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-5 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Method</th>
                  <th className="px-5 py-3 text-right font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {payments.map((payment) => (
                  <tr key={payment.admission} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-9 w-9 items-center justify-center rounded-full text-[10px] font-bold ${payment.color}`}>
                          {payment.initials}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#172b45]">
                            {payment.name}
                          </p>
                          <p className="mt-0.5 text-[10px] text-slate-400">
                            {payment.admission}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[11px] text-slate-500">
                      {payment.date}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600">
                        {payment.method}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right text-xs font-semibold text-[#172b45]">
                      {payment.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-[#e8edf3] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-[#172b45]">
                Upcoming Events
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                School calendar
              </p>
            </div>
            <CalendarDays size={18} className="text-slate-400" />
          </div>

          <div className="mt-5 space-y-4">
            {events.map((event) => (
              <div key={event.title} className="flex gap-3">
                <div className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg ${event.color}`}>
                  <span className="text-base font-bold leading-none">{event.day}</span>
                  <span className="mt-1 text-[9px] font-bold tracking-wider">{event.month}</span>
                </div>
                <div className="min-w-0 pt-1">
                  <p className="text-xs font-semibold text-[#172b45]">
                    {event.title}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    {event.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-lg bg-blue-50 p-3 text-blue-700">
            <Clock size={16} />
            <p className="text-[10px] font-medium">
              3 upcoming school events
            </p>
          </div>

          <Link
            href="/academics"
            className="mt-4 flex items-center justify-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            View academic calendar <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>

      <div className="rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3">
        <p className="text-[11px] text-blue-800">
          <span className="font-bold">Demo data:</span> Dashboard figures and
          transactions are fictional sample data for demonstration purposes.
          They are not connected to real school records or payment services.
        </p>
      </div>
    </div>
  );
}
