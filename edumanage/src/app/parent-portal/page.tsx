import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Parent Portal" description="Overview for guardian accounts and linked children." actionLabel="Download Statement"
      stats={[
        { label: "Children", value: "2", change: "Both currently active" },
        { label: "Attendance", value: "96.2%", change: "This term" },
        { label: "Fee balance", value: "KES 12,500", change: "Due 20 Dec 2026" },
        { label: "Recent payments", value: "KES 43,500", change: "This year" },
      ]}
      columns={["Child", "Class", "Attendance", "Average", "Fee balance", "Status"]}
      tabs={["Overview", "Attendance", "Results", "Fees", "Announcements"]}
      rows={[
        { Child: "Brian Mwangi", Class: "Grade 8 Blue", Attendance: "96.2%", Average: "82%", "Fee balance": "KES 12,500", Status: "Active" },
        { Child: "Angela Mwangi", Class: "Grade 5 Yellow", Attendance: "97.8%", Average: "88%", "Fee balance": "KES 0", Status: "Active" },
        { Child: "Brian Mwangi", Class: "Grade 8 Blue", Attendance: "Pending", Average: "Assignment due", "Fee balance": "18 Dec 2026", Status: "Notice" },
      ]}
    />
  );
}