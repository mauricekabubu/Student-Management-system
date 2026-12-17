import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Examination Details" description="Configure examination classes, subjects, and publishing." actionLabel="Edit Examination"
      stats={[{label:"Classes",value:"6",change:"Grade 7-9"},{label:"Subjects",value:"12",change:"Per grade"},{label:"Completion",value:"82%",change:"Marks entry"},{label:"Publish date",value:"20 Dec",change:"Scheduled"}]}
      columns={["Class","Class teacher","Students","Marks entered","Completion","Status"]}
      rows={[
        {Class:"Grade 8 Blue","Class teacher":"Jane Achieng",Students:38,"Marks entered":36,Completion:"95%",Status:"Active"},
        {Class:"Grade 8 Red","Class teacher":"David Otieno",Students:40,"Marks entered":32,Completion:"80%",Status:"Pending"},
      ]}
    />
  );
}