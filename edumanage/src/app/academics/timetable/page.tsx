import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Timetable" description="Plan class periods and teacher allocations." actionLabel="Create Timetable"
      stats={[{label:"Active timetables",value:"42",change:"All classes"},{label:"Scheduled periods",value:"1,680",change:"This week"},{label:"Streams",value:"42",change:"Fully configured"},{label:"Teachers",value:"68",change:"Available"}]}
      columns={["Class","Monday","Tuesday","Wednesday","Thursday","Friday"]}
      tabs={["Grade 7","Grade 8","Grade 9"]}
      rows={[
        {Class:"8:00 - 8:40",Monday:"Mathematics",Tuesday:"English",Wednesday:"Science",Thursday:"Social Studies",Friday:"CRE"},
        {Class:"8:40 - 9:20",Monday:"English",Tuesday:"Mathematics",Wednesday:"Pre-Tech",Thursday:"Science",Friday:"PE"},
        {Class:"9:40 - 10:20",Monday:"Science",Tuesday:"Agriculture",Wednesday:"Mathematics",Thursday:"English",Friday:"Art"},
        {Class:"Conflict check",Monday:"No conflict",Tuesday:"No conflict",Wednesday:"No conflict",Thursday:"Room 14 available",Friday:"No conflict"},
      ]}
    />
  );
}