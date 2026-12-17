import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#273444]">
          {title}
        </h1>
        <p className="mt-1.5 text-sm text-[#84909f]">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </section>
  );
}

export function Panel({
  title,
  description,
  actions,
  children,
  className = "",
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-xl border border-[#e8ecf2] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.025)] ${className}`}
    >
      {(title || actions) && (
        <div className="flex items-start justify-between gap-3 border-b border-[#edf0f4] px-5 py-4">
          <div>
            {title && <h2 className="text-sm font-bold text-[#273444]">{title}</h2>}
            {description && (
              <p className="mt-1 text-xs text-[#84909f]">{description}</p>
            )}
          </div>
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export function KpiCard({
  label,
  value,
  change,
  icon: Icon,
  tone = "blue",
}: {
  label: string;
  value: string;
  change: string;
  icon: LucideIcon;
  tone?: "blue" | "green" | "amber" | "violet";
}) {
  const tones = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    violet: "bg-violet-50 text-violet-600",
  };

  return (
    <div className="rounded-xl border border-[#e8ecf2] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)]">
      <div className="flex items-start justify-between">
        <p className="text-[13px] font-medium text-[#84909f]">{label}</p>
        <div className={`rounded-lg p-2.5 ${tones[tone]}`}>
          <Icon size={19} />
        </div>
      </div>
      <p className="mt-3 text-[27px] font-bold tracking-tight text-[#273444]">{value}</p>
      <p className="mt-2 text-[11px] font-medium text-emerald-600">{change}</p>
    </div>
  );
}

export function StatusBadge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "success" | "warning" | "danger" | "info";
}) {
  const tones = {
    neutral: "bg-slate-100 text-slate-600",
    success: "bg-emerald-50 text-emerald-700",
    warning: "bg-amber-50 text-amber-700",
    danger: "bg-red-50 text-red-700",
    info: "bg-blue-50 text-blue-700",
  };
  return (
    <span className={`inline-flex rounded-md px-2 py-1 text-[10px] font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}
