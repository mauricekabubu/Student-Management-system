import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Mark Attendance" description="Record attendance for the selected class and date." actionLabel="Submit Register"
      stats={[
        { label: "Class", value: "Grade 8 Red", change: "40 students" },
        { label: "Present", value: "38", change: "95.0%" },
        { label: "Absent", value: "1", change: "2.5%" },
        { label: "Late", value: "1", change: "2.5%" },
      ]}
      columns={["Admission", "Student", "Present", "Absent", "Late", "Excused"]}
      rows={[
        { Admission: "ADM-2026-0182", Student: "Brian Mwangi", Present: "Present", Absent: "-", Late: "-", Excused: "-" },
        { Admission: "ADM-2025-0094", Student: "Faith Njeri", Present: "Present", Absent: "-", Late: "-", Excused: "-" },
        { Admission: "ADM-2026-0261", Student: "Kevin Mutua", Present: "-", Absent: "Absent", Late: "-", Excused: "-" },
      ]}
    />
  );
}