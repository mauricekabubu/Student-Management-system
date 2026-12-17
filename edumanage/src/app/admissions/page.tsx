import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage
      title="Admissions"
      description="Manage applications, approvals, and new student enrollment."
      actionLabel="New Application"
      stats={[
        { label: "Applications", value: "286", change: "+18 this month" },
        { label: "Approved", value: "164", change: "57.3% approval rate" },
        { label: "Awaiting review", value: "72", change: "12 due this week" },
        { label: "Rejected", value: "18", change: "6.3% of applications" },
      ]}
      columns={["Application", "Applicant", "Class", "Guardian", "Date", "Status"]}
      tabs={["All applications", "Pending", "Approved", "Rejected"]}
      rows={[
        { Application: "ADM-2026-0312", Applicant: "Amani Kilonzo", Class: "Grade 7 Blue", Guardian: "Peter Kilonzo", Date: "16 Dec 2026", Status: "Approved" },
        { Application: "ADM-2026-0311", Applicant: "Mwaniki Gathoni", Class: "Grade 6 Green", Guardian: "Lucy Gathoni", Date: "16 Dec 2026", Status: "Pending" },
        { Application: "ADM-2026-0310", Applicant: "Joy Wambui", Class: "Grade 8 Red", Guardian: "Anne Wambui", Date: "15 Dec 2026", Status: "Pending" },
        { Application: "ADM-2026-0309", Applicant: "Ian Kiptoo", Class: "Grade 5 Yellow", Guardian: "Daniel Kiptoo", Date: "15 Dec 2026", Status: "Approved" },
        { Application: "ADM-2026-0308", Applicant: "Nia Muthoni", Class: "Grade 9 Blue", Guardian: "Esther Muthoni", Date: "14 Dec 2026", Status: "Rejected" },
      ]}
    />
  );
}
