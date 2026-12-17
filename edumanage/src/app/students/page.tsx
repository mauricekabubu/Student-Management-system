import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage
      title="Students"
      description="Search, manage, and review all student records."
      actionLabel="Add Student"
      stats={[
        { label: "Total students", value: "1,248", change: "+8.2% this term" },
        { label: "Active", value: "1,196", change: "95.8% of enrollment" },
        { label: "New this term", value: "86", change: "+12 since last month" },
        { label: "Archived", value: "52", change: "12 withdrawn records" },
      ]}
      columns={["Admission", "Student", "Class", "Guardian", "Balance", "Status"]}
      tabs={["All students", "Active", "New", "Archived"]}
      rows={[
        { Admission: "ADM-2026-0182", Student: "Brian Mwangi", Class: "Grade 8 Blue", Guardian: "Samuel Mwangi", Balance: "KES 12,500", Status: "Active" },
        { Admission: "ADM-2025-0094", Student: "Faith Njeri", Class: "Grade 7 Green", Guardian: "Alice Njeri", Balance: "KES 0", Status: "Active" },
        { Admission: "ADM-2026-0261", Student: "Kevin Mutua", Class: "Grade 6 Red", Guardian: "James Mutua", Balance: "KES 18,000", Status: "Active" },
        { Admission: "ADM-2024-0157", Student: "Sharon Wanjiku", Class: "Grade 9 Yellow", Guardian: "Mary Wanjiku", Balance: "KES 5,500", Status: "Active" },
      ]}
    />
  );
}
