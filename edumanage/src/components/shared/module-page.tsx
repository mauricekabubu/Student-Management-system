"use client";

import { type FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Download,
  Filter,
  Plus,
  Search,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
} from "lucide-react";
import { PageHeader, Panel, StatusBadge } from "./page-patterns";

export type ModuleStat = {
  label: string;
  value: string;
  change: string;
};

export type ModuleRow = Record<string, string | number>;

export function ModulePage({
  title,
  description,
  actionLabel = "Add New",
  stats,
  columns,
  rows,
  tabs,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  stats: ModuleStat[];
  columns: string[];
  rows: ModuleRow[];
  tabs?: string[];
}) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("search") ?? "");
  const [activeTab, setActiveTab] = useState(tabs?.[0] ?? "");
  const [sortColumn, setSortColumn] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("All");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [localRows, setLocalRows] = useState<ModuleRow[]>(() => {
    if (typeof window === "undefined") return rows;
    const key = `edumanage:${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    try {
      const saved = window.localStorage.getItem(key);
      return saved ? JSON.parse(saved) : rows;
    } catch {
      return rows;
    }
  });
  const pageSize = 8;

  const filteredRows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    let result = localRows.filter((row) => {
      const matchesSearch =
        !needle ||
        Object.values(row).some((value) =>
          String(value).toLowerCase().includes(needle),
        );
      const rowStatus = String(row.Status ?? row.status ?? "");
      const matchesStatus =
        statusFilter === "All" ||
        rowStatus.toLowerCase() === statusFilter.toLowerCase();
      const matchesTab =
        !activeTab ||
        activeTab.toLowerCase().startsWith("all ") ||
        rowStatus.toLowerCase().includes(activeTab.toLowerCase()) ||
        Object.values(row).some((value) =>
          String(value).toLowerCase() === activeTab.toLowerCase(),
        );
      return matchesSearch && matchesStatus && matchesTab;
    });

    if (sortColumn) {
      result = [...result].sort((a, b) => {
        const left = String(a[sortColumn] ?? "");
        const right = String(b[sortColumn] ?? "");
        const comparison = left.localeCompare(right, undefined, { numeric: true });
        return sortAscending ? comparison : -comparison;
      });
    }
    return result;
  }, [activeTab, localRows, query, sortAscending, sortColumn, statusFilter]);

  const pageCount = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const visibleRows = filteredRows.slice((page - 1) * pageSize, page * pageSize);

  const persistRows = (nextRows: ModuleRow[]) => {
    const key = `edumanage:${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    setLocalRows(nextRows);
    window.localStorage.setItem(key, JSON.stringify(nextRows));
  };

  const exportCsv = () => {
    const header = columns.map((column) => `"${column.replace(/"/g, '""')}"`).join(",");
    const body = filteredRows.map((row) =>
      columns
        .map((column) => `"${String(row[column] ?? "").replace(/"/g, '""')}"`)
        .join(","),
    );
    const blob = new Blob([[header, ...body].join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAdd = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const record: ModuleRow = {};
    columns.forEach((column) => {
      const value = String(form.get(column) ?? "").trim();
      if (value) record[column] = value;
    });
    if (!Object.keys(record).length) return;
    persistRows([record, ...localRows]);
    setModalOpen(false);
    setToast("Record added successfully");
    window.setTimeout(() => setToast(""), 2600);
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <PageHeader
        title={title}
        description={description}
        actions={
          <>
            <button onClick={exportCsv} className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#e8ecf2] bg-white px-3 text-xs font-semibold text-[#84909f] hover:bg-slate-50">
              <Download size={15} /> Export
            </button>
            <button onClick={() => setModalOpen(true)} className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white shadow-sm hover:bg-blue-700">
              <Plus size={16} /> {actionLabel}
            </button>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-[#e8ecf2] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)]"
            >
              <div className="flex items-start justify-between">
                <p className="text-[13px] font-medium text-[#84909f]">{stat.label}</p>
                <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                  <ArrowUpDown size={18} />
                </div>
              </div>
              <p className="mt-3 text-[26px] font-bold tracking-tight text-[#273444]">{stat.value}</p>
              <p className="mt-2 text-[11px] font-medium text-emerald-600">{stat.change}</p>
            </div>
          );
        })}
      </section>

      <Panel
        title={tabs ? activeTab : "Records"}
        description={`${filteredRows.length} records available`}
        actions={
          <button onClick={() => setFiltersOpen((open) => !open)} className="rounded-lg p-2 text-[#84909f] hover:bg-slate-50" aria-label="Table filters">
            <SlidersHorizontal size={17} />
          </button>
        }
        className="overflow-hidden"
      >
        {tabs && (
          <div className="flex gap-1 overflow-x-auto border-b border-[#edf0f4] px-5">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setPage(1);
                }}
                className={`border-b-2 px-3 py-3 text-xs font-semibold ${
                  activeTab === tab
                    ? "border-blue-600 text-blue-700"
                    : "border-transparent text-[#84909f] hover:text-[#273444]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-3 border-b border-[#edf0f4] p-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex h-10 max-w-md items-center gap-2 rounded-lg border border-[#e8ecf2] bg-white px-3">
            <Search size={16} className="text-[#84909f]" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search records..."
              className="w-full bg-transparent text-xs outline-none"
            />
          </label>
          <button onClick={() => setFiltersOpen((open) => !open)} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#e8ecf2] px-3 text-xs font-semibold text-[#84909f]">
            <Filter size={15} /> Filters
          </button>
        </div>

        {filtersOpen && (
          <div className="flex flex-wrap items-center gap-3 border-b border-[#edf0f4] bg-slate-50/60 px-4 py-3">
            <label className="text-[11px] font-semibold text-[#84909f]">
              Status
              <select
                value={statusFilter}
                onChange={(event) => {
                  setStatusFilter(event.target.value);
                  setPage(1);
                }}
                className="ml-2 h-9 rounded-lg border border-[#e8ecf2] bg-white px-3 text-xs text-[#273444]"
              >
                <option>All</option>
                <option>Active</option>
                <option>Paid</option>
                <option>Pending</option>
                <option>Approved</option>
                <option>Rejected</option>
                <option>Partial</option>
                <option>Outstanding</option>
              </select>
            </label>
            <button
              onClick={() => {
                setStatusFilter("All");
                setQuery("");
                setPage(1);
              }}
              className="h-9 rounded-lg border border-[#e8ecf2] bg-white px-3 text-xs font-semibold text-[#84909f]"
            >
              Clear
            </button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead className="bg-slate-50/80 text-[10px] uppercase tracking-wider text-[#84909f]">
              <tr>
                {columns.map((column) => (
                  <th key={column} className="px-5 py-3 font-semibold">
                    <button
                      onClick={() => {
                        if (sortColumn === column) setSortAscending((ascending) => !ascending);
                        else {
                          setSortColumn(column);
                          setSortAscending(true);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 hover:text-[#273444]"
                    >
                      {column}
                      <ArrowUpDown size={12} />
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf0f4]">
              {visibleRows.map((row, index) => (
                <tr key={index} className="hover:bg-slate-50/70">
                  {columns.map((column, columnIndex) => {
                    const value = row[column] ?? "-";
                    const isStatus = /status/i.test(column);
                    return (
                      <td
                        key={column}
                        className={`px-5 py-4 text-xs ${columnIndex === 0 ? "font-semibold text-[#273444]" : "text-[#84909f]"}`}
                      >
                        {isStatus ? (
                          <StatusBadge
                            tone={
                              /active|paid|approved|present|published/i.test(String(value))
                                ? "success"
                                : /pending|partial|late/i.test(String(value))
                                  ? "warning"
                                  : /absent|rejected|overdue|withdrawn/i.test(String(value))
                                    ? "danger"
                                    : "info"
                            }
                          >
                            {value}
                          </StatusBadge>
                        ) : value}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          {filteredRows.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-sm font-semibold text-[#273444]">No records found</p>
              <p className="mt-1 text-xs text-[#84909f]">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between border-t border-[#edf0f4] px-5 py-3 text-[11px] text-[#84909f]">
          <span>
            Showing {filteredRows.length === 0 ? 0 : (page - 1) * pageSize + 1}–
            {Math.min(page * pageSize, filteredRows.length)} of {filteredRows.length}
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page === 1}
              className="inline-flex items-center gap-1 rounded-md border border-[#e8ecf2] px-2.5 py-1.5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={12} /> Previous
            </button>
            <button className="rounded-md border border-[#e8ecf2] bg-slate-50 px-2.5 py-1.5 font-semibold text-[#273444]">
              {page}
            </button>
            <button
              onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
              disabled={page >= pageCount}
              className="inline-flex items-center gap-1 rounded-md border border-[#e8ecf2] px-2.5 py-1.5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next <ChevronRight size={12} />
            </button>
          </div>
        </div>
      </Panel>

      {modalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4">
          <button
            className="absolute inset-0"
            onClick={() => setModalOpen(false)}
            aria-label="Close dialog"
          />
          <form
            onSubmit={handleAdd}
            className="relative z-10 w-full max-w-lg rounded-xl border border-[#e8ecf2] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#edf0f4] px-5 py-4">
              <div>
                <h2 className="text-sm font-bold text-[#273444]">{actionLabel}</h2>
                <p className="mt-1 text-xs text-[#84909f]">Enter the record details below.</p>
              </div>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-2 text-[#84909f] hover:bg-slate-50" aria-label="Close">
                <X size={17} />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
              {columns.filter((column) => !/status/i.test(column)).map((column) => (
                <label key={column} className="text-xs font-semibold text-[#273444]">
                  {column}
                  <input
                    name={column}
                    required
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#e8ecf2] px-3 text-xs font-normal outline-none focus:border-blue-400"
                  />
                </label>
              ))}
            </div>
            <div className="flex justify-end gap-2 border-t border-[#edf0f4] px-5 py-4">
              <button type="button" onClick={() => setModalOpen(false)} className="h-10 rounded-lg border border-[#e8ecf2] px-4 text-xs font-semibold text-[#84909f]">
                Cancel
              </button>
              <button type="submit" className="h-10 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700">
                Save Record
              </button>
            </div>
          </form>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-[70] rounded-lg bg-[#273444] px-4 py-3 text-xs font-semibold text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
