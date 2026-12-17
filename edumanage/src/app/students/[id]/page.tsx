import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Student Profile" description="Personal details, academics, attendance, finance, and guardians." actionLabel="Edit Profile"
      stats={[
        { label: "Average", value: "82%", change: "Top 18% of class" },
        { label: "Attendance", value: "96.2%", change: "This term" },
        { label: "Fee balance", value: "KES 12,500", change: "Due 20 Dec" },
        { label: "Enrollment", value: "Grade 8 Blue", change: "Student admitted 2024" },
      ]}
      tabs={["Personal", "Academics", "Attendance", "Finance", "Guardians"]}
      columns={["Subject", "Teacher", "CAT", "Exam", "Average", "Grade"]}
      rows={[
        { Subject: "Mathematics", Teacher: "David Otieno", CAT: "88%", Exam: "84%", Average: "86%", Grade: "A-" },
        { Subject: "English", Teacher: "Jane Achieng", CAT: "76%", Exam: "81%", Average: "79%", Grade: "B+" },
      ]}
    />
  );
}