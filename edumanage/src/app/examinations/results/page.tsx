import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Results" description="Review, publish, and export student report cards." actionLabel="Publish Results"
      stats={[{label:"Students",value:"1,248",change:"All grade levels"},{label:"Average",value:"76.4%",change:"+2.8% term"},{label:"Published",value:"3 exams",change:"Ready to share"},{label:"Report cards",value:"1,248",change:"Generated"}]}
      columns={["Student","Admission","Class","Average","Position","Status"]}
      rows={[
        {Student:"Brian Mwangi",Admission:"ADM-2026-0182",Class:"Grade 8 Blue",Average:"86%",Position:"4 / 38",Status:"Published"},
        {Student:"Faith Njeri",Admission:"ADM-2025-0094",Class:"Grade 8 Blue",Average:"79%",Position:"12 / 38",Status:"Published"},
      ]}
    />
  );
}