import { ModulePage } from "@/components/shared/module-page";

const pages: Record<string, {
  title: string;
  description: string;
  action: string;
  columns: string[];
  tabs: string[];
  rows: Record<string, string | number>[];
  stats: { label: string; value: string; change: string }[];
}> = {
  timetable: {
    title: "My Timetable",
    description: "Your daily and weekly teaching schedule.",
    action: "View Lesson Details",
    columns: ["Day", "Time", "Subject", "Class", "Stream", "Venue", "Status"],
    tabs: ["Daily", "Weekly", "List"],
    stats: [
      { label: "Lessons today", value: "4", change: "1 completed" },
      { label: "Free periods", value: "2", change: "This week" },
      { label: "Classes", value: "6", change: "Across 3 streams" },
      { label: "Rescheduled", value: "1", change: "Awaiting review" },
    ],
    rows: [
      { Day: "Wednesday", Time: "08:00 - 08:40", Subject: "Mathematics", Class: "Grade 8", Stream: "Red", Venue: "Room 12", Status: "Completed" },
      { Day: "Wednesday", Time: "09:40 - 10:20", Subject: "Mathematics", Class: "Grade 7", Stream: "Blue", Venue: "Room 8", Status: "Next lesson" },
      { Day: "Wednesday", Time: "11:00 - 11:40", Subject: "Applied Mathematics", Class: "Grade 9", Stream: "Green", Venue: "Room 14", Status: "Upcoming" },
      { Day: "Wednesday", Time: "13:20 - 14:00", Subject: "Class meeting", Class: "Grade 8", Stream: "Red", Venue: "Room 12", Status: "Upcoming" },
    ],
  },
  classes: {
    title: "My Classes",
    description: "Classes assigned to you as subject or class teacher.",
    action: "Open Class",
    columns: ["Class", "Stream", "Role", "Students", "Attendance", "Next Assessment"],
    tabs: ["All classes", "Class teacher", "Subject teacher"],
    stats: [
      { label: "Assigned classes", value: "6", change: "2 as class teacher" },
      { label: "Students", value: "238", change: "Across all classes" },
      { label: "Average attendance", value: "95.4%", change: "+1.2% this term" },
      { label: "Support cases", value: "6", change: "Need intervention" },
    ],
    rows: [
      { Class: "Grade 8", Stream: "Red", Role: "Class teacher", Students: 40, Attendance: "95%", "Next Assessment": "CAT 2 · Dec 18" },
      { Class: "Grade 7", Stream: "Blue", Role: "Subject teacher", Students: 39, Attendance: "94%", "Next Assessment": "Quiz · Dec 19" },
      { Class: "Grade 9", Stream: "Green", Role: "Subject teacher", Students: 38, Attendance: "97%", "Next Assessment": "Project · Dec 22" },
    ],
  },
  subjects: {
    title: "My Subjects",
    description: "Subject allocations and dedicated teaching workspaces.",
    action: "Open Subject",
    columns: ["Subject", "Code", "Classes", "Streams", "Students", "Term"],
    tabs: ["All subjects", "Mathematics", "Applied Mathematics"],
    stats: [
      { label: "Subjects", value: "3", change: "Current academic year" },
      { label: "Classes", value: "6", change: "Fully allocated" },
      { label: "Students", value: "238", change: "Assigned learners" },
      { label: "Assessments", value: "8", change: "3 awaiting marks" },
    ],
    rows: [
      { Subject: "Mathematics", Code: "MAT", Classes: "Grade 7-9", Streams: "Red, Blue, Green", Students: 238, Term: "Term 3" },
      { Subject: "Applied Mathematics", Code: "AMT", Classes: "Grade 9", Streams: "Green", Students: 38, Term: "Term 3" },
    ],
  },
  "lesson-planning": {
    title: "Lesson Planning",
    description: "Plan lessons, learning outcomes, activities and syllabus coverage.",
    action: "Create Lesson Plan",
    columns: ["Date", "Subject", "Class", "Topic", "Subtopic", "Completion"],
    tabs: ["Scheduled", "Drafts", "Completed"],
    stats: [
      { label: "Lessons planned", value: "42", change: "This term" },
      { label: "Completed", value: "38", change: "90.5% coverage" },
      { label: "Draft plans", value: "3", change: "Needs review" },
      { label: "Syllabus coverage", value: "78%", change: "On track" },
    ],
    rows: [
      { Date: "16 Dec 2026", Subject: "Mathematics", Class: "Grade 8 Red", Topic: "Linear equations", Subtopic: "Solving equations", Completion: "Completed" },
      { Date: "17 Dec 2026", Subject: "Mathematics", Class: "Grade 7 Blue", Topic: "Fractions", Subtopic: "Operations", Completion: "Draft" },
    ],
  },
  curriculum: {
    title: "Curriculum Coverage",
    description: "Track strands, sub-strands and competency-based outcomes.",
    action: "Add Coverage",
    columns: ["Strand", "Sub-strand", "Learning outcome", "Competency", "Coverage", "Status"],
    tabs: ["CBC", "8-4-4", "Learning areas"],
    stats: [
      { label: "Strands", value: "12", change: "Configured" },
      { label: "Learning outcomes", value: "48", change: "Term 3" },
      { label: "Coverage", value: "78%", change: "On track" },
      { label: "Competencies", value: "9", change: "Being assessed" },
    ],
    rows: [
      { Strand: "Numbers", "Sub-strand": "Linear equations", "Learning outcome": "Solve one-variable equations", Competency: "Communication", Coverage: "85%", Status: "On track" },
      { Strand: "Geometry", "Sub-strand": "Angles", "Learning outcome": "Measure and classify angles", Competency: "Critical thinking", Coverage: "72%", Status: "In progress" },
    ],
  },
  attendance: {
    title: "My Attendance",
    description: "Mark and review attendance for assigned class sessions.",
    action: "Submit Attendance",
    columns: ["Admission", "Student", "Present", "Absent", "Late", "Excused"],
    tabs: ["Mark attendance", "Submitted", "History"],
    stats: [
      { label: "Class register", value: "40", change: "Grade 8 Red" },
      { label: "Present", value: "38", change: "95.0%" },
      { label: "Absent", value: "1", change: "2.5%" },
      { label: "Late", value: "1", change: "2.5%" },
    ],
    rows: [
      { Admission: "ADM-2026-0182", Student: "Brian Mwangi", Present: "Present", Absent: "-", Late: "-", Excused: "-" },
      { Admission: "ADM-2025-0094", Student: "Faith Njeri", Present: "Present", Absent: "-", Late: "-", Excused: "-" },
      { Admission: "ADM-2026-0261", Student: "Kevin Mutua", Present: "-", Absent: "Absent", Late: "-", Excused: "-" },
    ],
  },
  assessments: {
    title: "Assessments & Marks",
    description: "Enter, save and submit marks for assigned subjects and classes.",
    action: "Save Marks",
    columns: ["Admission", "Student", "Marks", "Maximum", "Percentage", "Grade", "Comment"],
    tabs: ["Marks entry", "Drafts", "Submitted", "History"],
    stats: [
      { label: "Students", value: "40", change: "Grade 8 Red" },
      { label: "Class average", value: "78.4%", change: "+2.1%" },
      { label: "Missing marks", value: "24", change: "Across 3 subjects" },
      { label: "Submitted", value: "16", change: "Ready for approval" },
    ],
    rows: [
      { Admission: "ADM-2026-0182", Student: "Brian Mwangi", Marks: 42, Maximum: 50, Percentage: "84%", Grade: "A-", Comment: "Excellent progress" },
      { Admission: "ADM-2025-0094", Student: "Faith Njeri", Marks: 38, Maximum: 50, Percentage: "76%", Grade: "B+", Comment: "Good effort" },
      { Admission: "ADM-2026-0261", Student: "Kevin Mutua", Marks: "", Maximum: 50, Percentage: "-", Grade: "-", Comment: "Mark missing" },
    ],
  },
  assignments: {
    title: "Assignments",
    description: "Create work, track submissions and record feedback.",
    action: "Create Assignment",
    columns: ["Assignment", "Subject", "Class", "Deadline", "Submitted", "Status"],
    tabs: ["Active", "Draft", "Completed"],
    stats: [
      { label: "Active assignments", value: "5", change: "Across 4 classes" },
      { label: "Submissions", value: "156", change: "78.4% complete" },
      { label: "Pending review", value: "38", change: "Needs feedback" },
      { label: "Due this week", value: "3", change: "2 deadline reminders" },
    ],
    rows: [
      { Assignment: "Linear equations practice", Subject: "Mathematics", Class: "Grade 8 Red", Deadline: "18 Dec 2026", Submitted: "32 / 40", Status: "Active" },
      { Assignment: "Fractions project", Subject: "Mathematics", Class: "Grade 7 Blue", Deadline: "20 Dec 2026", Submitted: "28 / 39", Status: "Active" },
    ],
  },
  performance: {
    title: "Student Performance",
    description: "Monitor academic progress, intervention needs and learning outcomes.",
    action: "Generate Progress Report",
    columns: ["Student", "Class", "Average", "Attendance", "Trend", "Support Level"],
    tabs: ["All students", "Improving", "Needs support", "High achievers"],
    stats: [
      { label: "Class average", value: "78.4%", change: "+2.1% this term" },
      { label: "High achievers", value: "42", change: "Top 18%" },
      { label: "Needs support", value: "6", change: "Academic intervention" },
      { label: "Missing assessments", value: "24", change: "Across 3 subjects" },
    ],
    rows: [
      { Student: "Brian Mwangi", Class: "Grade 8 Red", Average: "86%", Attendance: "96%", Trend: "Improving", "Support Level": "None" },
      { Student: "Kevin Mutua", Class: "Grade 8 Red", Average: "64%", Attendance: "91%", Trend: "Declining", "Support Level": "Intervention" },
    ],
  },
  resources: {
    title: "Teaching Resources",
    description: "Organize learning materials, lesson notes and curriculum documents.",
    action: "Upload Resource",
    columns: ["Resource", "Type", "Subject", "Class", "Term", "Status"],
    tabs: ["All resources", "My resources", "Shared school", "Curriculum"],
    stats: [
      { label: "Resources", value: "86", change: "12 added this term" },
      { label: "Subject materials", value: "42", change: "Mathematics" },
      { label: "Shared files", value: "18", change: "School resources" },
      { label: "Curriculum docs", value: "9", change: "CBC and 8-4-4" },
    ],
    rows: [
      { Resource: "Linear Equations Worksheet", Type: "Worksheet", Subject: "Mathematics", Class: "Grade 8", Term: "Term 3", Status: "Active" },
      { Resource: "CBC Assessment Rubric", Type: "Rubric", Subject: "Mathematics", Class: "All classes", Term: "Term 3", Status: "Shared" },
    ],
  },
  announcements: {
    title: "Announcements",
    description: "Create announcements for assigned classes and subject groups.",
    action: "New Announcement",
    columns: ["Announcement", "Audience", "Subject", "Published", "Read", "Status"],
    tabs: ["All", "School", "Class", "Subject"],
    stats: [
      { label: "Announcements", value: "18", change: "6 this month" },
      { label: "Unread responses", value: "124", change: "Across portals" },
      { label: "Class notices", value: "8", change: "Active" },
      { label: "School notices", value: "10", change: "This term" },
    ],
    rows: [
      { Announcement: "CAT 2 preparation", Audience: "Grade 8 Red", Subject: "Mathematics", Published: "16 Dec 2026", Read: "36 / 40", Status: "Published" },
      { Announcement: "End-term examination briefing", Audience: "All staff", Subject: "School-wide", Published: "15 Dec 2026", Read: "52 / 68", Status: "Published" },
    ],
  },
  messages: {
    title: "Messages",
    description: "Communicate with assigned students and permitted guardians.",
    action: "New Message",
    columns: ["Conversation", "Recipient", "Subject", "Last message", "Unread", "Status"],
    tabs: ["Inbox", "Sent", "Students", "Parents"],
    stats: [
      { label: "Conversations", value: "48", change: "Assigned contacts" },
      { label: "Unread", value: "7", change: "Needs response" },
      { label: "Parents", value: "12", change: "Recent contacts" },
      { label: "Sent this week", value: "24", change: "All delivered" },
    ],
    rows: [
      { Conversation: "Brian Mwangi", Recipient: "Guardian: Samuel Mwangi", Subject: "Progress update", "Last message": "Today, 10:42 AM", Unread: 1, Status: "Active" },
      { Conversation: "Grade 8 Red", Recipient: "Class group", Subject: "CAT 2 reminder", "Last message": "Yesterday", Unread: 0, Status: "Delivered" },
    ],
  },
  notifications: {
    title: "Notifications",
    description: "Academic reminders and teaching updates.",
    action: "Mark All Read",
    columns: ["Notification", "Category", "Date", "Related to", "Priority", "Status"],
    tabs: ["Unread", "All", "Academic", "School"],
    stats: [
      { label: "Unread", value: "7", change: "3 high priority" },
      { label: "Academic", value: "12", change: "This week" },
      { label: "Deadline alerts", value: "4", change: "Due soon" },
      { label: "System", value: "3", change: "Up to date" },
    ],
    rows: [
      { Notification: "Marks submission deadline", Category: "Academic", Date: "16 Dec 2026", "Related to": "Grade 8 CAT 2", Priority: "High", Status: "Unread" },
      { Notification: "Attendance register incomplete", Category: "Attendance", Date: "16 Dec 2026", "Related to": "Grade 7 Blue", Priority: "Medium", Status: "Unread" },
    ],
  },
  profile: {
    title: "My Profile",
    description: "Your employment, contact and teaching allocation information.",
    action: "Edit Profile",
    columns: ["Allocation", "Details", "Academic year", "Term", "Role", "Status"],
    tabs: ["Profile", "Teaching allocations", "Employment"],
    stats: [
      { label: "Employee", value: "STF-018", change: "David Otieno" },
      { label: "Department", value: "Mathematics", change: "Head of department" },
      { label: "Subjects", value: "3", change: "Current term" },
      { label: "Status", value: "Active", change: "Permanent" },
    ],
    rows: [
      { Allocation: "Mathematics - Grade 8 Red", Details: "Subject and class teacher", "Academic year": "2026", Term: "Term 3", Role: "Class teacher", Status: "Active" },
      { Allocation: "Mathematics - Grade 7 Blue", Details: "Subject teacher", "Academic year": "2026", Term: "Term 3", Role: "Subject teacher", Status: "Active" },
    ],
  },
  settings: {
    title: "Teacher Settings",
    description: "Configure personal preferences and notification settings.",
    action: "Save Preferences",
    columns: ["Setting", "Preference", "Channel", "Scope", "Updated", "Status"],
    tabs: ["Notifications", "Privacy", "Preferences"],
    stats: [
      { label: "Notification channels", value: "3", change: "Email, SMS, in-app" },
      { label: "Privacy", value: "Restricted", change: "Assigned classes" },
      { label: "Language", value: "English", change: "Kenya" },
      { label: "Theme", value: "Light", change: "System default" },
    ],
    rows: [
      { Setting: "Assessment deadline reminders", Preference: "Enabled", Channel: "In-app", Scope: "Personal", Updated: "16 Dec 2026", Status: "Active" },
      { Setting: "Parent message notifications", Preference: "Enabled", Channel: "Email", Scope: "Permitted classes", Updated: "16 Dec 2026", Status: "Active" },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}

export default async function TeacherSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const page = pages[section] ?? pages.profile;

  return (
    <ModulePage
      title={page.title}
      description={page.description}
      actionLabel={page.action}
      stats={page.stats}
      columns={page.columns}
      tabs={page.tabs}
      rows={page.rows}
    />
  );
}
