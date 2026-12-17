import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Classes & Streams" description="Configure class levels, streams, capacity, and class teachers." actionLabel="Add Stream"
      stats={[{label:"Classes",value:"42",change:"All grades"},{label:"Students",value:"1,248",change:"Across 42 streams"},{label:"Class teachers",value:"42",change:"Fully assigned"},{label:"Subjects",value:"28",change:"Curriculum areas"}]}
      columns={["Class", "Stream", "Teacher", "Students", "Capacity", "Status"]}
      tabs={["All classes","Primary","Junior school","Senior school"]}
      rows={[
        {Class:"Grade 7",Stream:"Blue",Teacher:"Jane Achieng",Students:38,Capacity:40,Status:"Active"},
        {Class:"Grade 8",Stream:"Red",Teacher:"David Otieno",Students:40,Capacity:40,Status:"Active"},
        {Class:"Grade 9",Stream:"Green",Teacher:"Mary Chebet",Students:36,Capacity:40,Status:"Active"},
      ]}
    />
  );
}