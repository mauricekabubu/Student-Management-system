import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Staff Profile" description="Employment details, subject allocations, classes, and attendance." actionLabel="Edit Staff"
      stats={[{label:"Employment",value:"Permanent",change:"Since 2019"},{label:"Department",value:"Mathematics",change:"Head of Department"},{label:"Attendance",value:"98.2%",change:"This term"},{label:"Status",value:"Active",change:"Fully employed"}]}
      tabs={["Personal","Employment","Allocations","Attendance","Documents"]}
      columns={["Allocation","Class","Subject","Periods","Room","Status"]}
      rows={[
        {Allocation:"Subject teacher",Class:"Grade 8 Red",Subject:"Mathematics",Periods:8,Room:"Room 12",Status:"Active"},
        {Allocation:"Subject teacher",Class:"Grade 9 Green",Subject:"Mathematics",Periods:7,Room:"Room 14",Status:"Active"},
      ]}
    />
  );
}