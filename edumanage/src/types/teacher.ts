export type TeacherProfile = {
  id: string;
  employeeNumber: string;
  name: string;
  department: string;
  role: "Teacher" | "Head of Department";
  status: "Active" | "On leave";
};

export type TeacherSubjectAssignment = {
  teacherId: string;
  subjectId: string;
  classId: string;
  streamId: string;
  academicYear: string;
  term: string;
};

export type TeacherClassAssignment = {
  teacherId: string;
  classId: string;
  streamId: string;
  responsibility: "Subject teacher" | "Class teacher";
};

export type TimetablePeriod = {
  id: string;
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
  startTime: string;
  endTime: string;
  subjectId: string;
  classId: string;
  streamId: string;
  venueId: string;
  teacherId: string;
  status: "Scheduled" | "Completed" | "Cancelled" | "Rescheduled";
};

export type LessonPlan = {
  id: string;
  timetablePeriodId: string;
  topic: string;
  subtopic: string;
  objectives: string[];
  learningOutcomes: string[];
  activities: string[];
  resources: string[];
  homework: string;
  plannedDate: string;
  status: "Draft" | "Scheduled" | "Completed";
  teacherNotes: string;
};

export type LessonAttendanceSession = {
  id: string;
  lessonId: string;
  date: string;
  status: "Draft" | "Submitted";
};
