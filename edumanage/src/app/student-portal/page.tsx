import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Student Portal" description="Your timetable, results, attendance, and school announcements." actionLabel="View Timetable"
      stats={[
        { label: "Overall average", value: "82%", change: "Up 3.4 points" },
        { label: "Attendance", value: "96.2%", change: "This term" },
        { label: "Upcoming tests", value: "3", change: "Next: 18 Dec" },
        { label: "Announcements", value: "5", change: "2 unread" },
      ]}
      columns={["Subject", "Teacher", "CAT", "Exam", "Overall", "Status"]}
      tabs={["Overview", "Timetable", "Results", "Attendance", "Announcements"]}
      rows={[
        { Subject: "Mathematics", Teacher: "David Otieno", CAT: "88%", Exam: "84%", Overall: "86%", Status: "Excellent" },
        { Subject: "English", Teacher: "Jane Achieng", CAT: "76%", Exam: "81%", Overall: "79%", Status: "Good" },
        { Subject: "Integrated Science", Teacher: "Peter Njoroge", CAT: "80%", Exam: "82%", Overall: "81%", Status: "Good" },
        { Subject: "Linear equations practice", Teacher: "David Otieno", CAT: "Assignment", Exam: "Due 18 Dec", Overall: "Open", Status: "Pending" },
        { Subject: "CBC Mathematics Worksheet", Teacher: "David Otieno", CAT: "Resource", Exam: "Available", Overall: "Downloaded", Status: "Published" },
      ]}
    />
  );
}