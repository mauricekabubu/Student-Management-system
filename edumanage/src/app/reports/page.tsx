import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Reports & Analytics" description="Generate operational, academic, attendance, and finance reports." actionLabel="Create Report"
      stats={[
        { label: "Available reports", value: "24", change: "Across 6 categories" },
        { label: "Generated", value: "186", change: "+18 this month" },
        { label: "Scheduled", value: "8", change: "Monthly & termly" },
        { label: "Data health", value: "98.6%", change: "All sources connected" },
      ]}
      columns={["Report", "Category", "Period", "Last generated", "Format", "Status"]}
      tabs={["Student", "Academic", "Attendance", "Finance", "Staff"]}
      rows={[
        { Report: "Termly Enrollment Summary", Category: "Enrollment", Period: "Term 3 2026", "Last generated": "16 Dec 2026", Format: "PDF", Status: "Ready" },
        { Report: "Fee Collection Analysis", Category: "Finance", Period: "Nov 2026", "Last generated": "15 Dec 2026", Format: "Excel", Status: "Ready" },
        { Report: "Class Attendance Register", Category: "Attendance", Period: "Dec 2026", "Last generated": "14 Dec 2026", Format: "PDF", Status: "Ready" },
      ]}
    />
  );
}