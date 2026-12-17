import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Attendance" description="Review daily attendance and class participation." actionLabel="Mark Attendance"
      stats={[
        { label: "Present today", value: "94.6%", change: "1,181 students" },
        { label: "Absent", value: "42", change: "3.4% of students" },
        { label: "Late arrival", value: "25", change: "Follow-up required" },
        { label: "Classes submitted", value: "38 / 42", change: "90.5% complete" },
      ]}
      columns={["Class", "Teacher", "Present", "Absent", "Late", "Status"]}
      tabs={["Daily register", "Trends", "Exceptions"]}
      rows={[
        { Class: "Grade 7 Blue", Teacher: "Jane Achieng", Present: 35, Absent: 2, Late: 1, Status: "Submitted" },
        { Class: "Grade 8 Red", Teacher: "David Otieno", Present: 38, Absent: 1, Late: 1, Status: "Submitted" },
        { Class: "Grade 9 Green", Teacher: "Mary Chebet", Present: 33, Absent: 3, Late: 0, Status: "Pending" },
      ]}
    />
  );
}