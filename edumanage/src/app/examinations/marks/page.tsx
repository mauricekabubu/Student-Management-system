import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Marks Entry" description="Enter and review assessment scores efficiently." actionLabel="Save Marks"
      stats={[{label:"Students",value:"38",change:"Grade 8 Red"},{label:"Subjects",value:"12",change:"In this class"},{label:"Completion",value:"82%",change:"+14% this week"},{label:"Missing marks",value:"24",change:"Across 3 subjects"}]}
      columns={["Admission","Student","CAT 1","CAT 2","Exam","Overall","Grade"]}
      rows={[
        {Admission:"ADM-2026-0182",Student:"Brian Mwangi","CAT 1":42,"CAT 2":46,Exam:84,Overall:86,Grade:"A-"},
        {Admission:"ADM-2025-0094",Student:"Faith Njeri","CAT 1":38,"CAT 2":40,Exam:79,Overall:79,Grade:"B+"},
      ]}
    />
  );
}