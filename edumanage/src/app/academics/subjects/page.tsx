import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Subjects" description="Manage learning areas and teacher subject allocations." actionLabel="Add Subject"
      stats={[{label:"Subjects",value:"28",change:"CBC and 8-4-4"},{label:"Learning areas",value:"12",change:"Configured"},{label:"Teachers",value:"52",change:"Allocated"},{label:"Grade levels",value:"9",change:"Primary to secondary"}]}
      columns={["Subject", "Code", "Learning area", "Teacher", "Grade", "Status"]}
      rows={[
        {Subject:"Mathematics",Code:"MAT","Learning area":"Numeracy","Teacher":"David Otieno",Grade:"Grade 7-9",Status:"Active"},
        {Subject:"English",Code:"ENG","Learning area":"Languages","Teacher":"Jane Achieng",Grade:"Grade 1-9",Status:"Active"},
        {Subject:"Integrated Science",Code:"SCI","Learning area":"Science","Teacher":"Peter Njoroge",Grade:"Grade 7-9",Status:"Active"},
      ]}
    />
  );
}