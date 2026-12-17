import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Academic Years" description="Manage academic calendars and term configurations." actionLabel="Add Academic Year"
      stats={[{label:"Current year",value:"2026",change:"Term 3 active"},{label:"Terms",value:"3",change:"Configured"},{label:"Progress",value:"92%",change:"Academic year"},{label:"Enrollments",value:"1,248",change:"Current year"}]}
      columns={["Academic year","Start date","End date","Terms","Status","Actions"]}
      rows={[
        { "Academic year":"2026","Start date":"05 Jan 2026","End date":"18 Dec 2026","Terms":"Term 1-3",Status:"Active","Actions":"Manage"},
        { "Academic year":"2025","Start date":"06 Jan 2025","End date":"19 Dec 2025","Terms":"Term 1-3",Status:"Closed","Actions":"View"},
      ]}
    />
  );
}