import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Academics" description="Configure academic years, terms, classes, subjects, and timetables." actionLabel="Create Class"
      stats={[
        { label: "Academic year", value: "2026", change: "Term 3 active" },
        { label: "Classes", value: "42", change: "Across 12 grades" },
        { label: "Subjects", value: "28", change: "CBC & 8-4-4" },
        { label: "Teachers allocated", value: "68", change: "96% allocation" },
      ]}
      columns={["Class", "Stream", "Class teacher", "Students", "Subjects", "Status"]}
      tabs={["Classes", "Subjects", "Timetable"]}
      rows={[
        { Class: "Grade 7", Stream: "Blue", "Class teacher": "Jane Achieng", Students: 38, Subjects: 12, Status: "Active" },
        { Class: "Grade 8", Stream: "Red", "Class teacher": "David Otieno", Students: 40, Subjects: 13, Status: "Active" },
        { Class: "Grade 9", Stream: "Green", "Class teacher": "Mary Chebet", Students: 36, Subjects: 14, Status: "Active" },
      ]}
    />
  );
}