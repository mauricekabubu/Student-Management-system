import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Fee Structures" description="Configure class fees and termly billing structures." actionLabel="Add Fee Structure"
      stats={[{label:"Fee structures",value:"18",change:"Across all classes"},{label:"Annual billing",value:"KES 10.4M",change:"Before discounts"},{label:"Active items",value:"42",change:"Tuition and extras"},{label:"Grade levels",value:"9",change:"Configured"}]}
      columns={["Fee structure","Grade","Term","Tuition","Other charges","Status"]}
      rows={[
        { "Fee structure":"Junior School Term 3","Grade":"Grade 7-9","Term":"Term 3","Tuition":"KES 32,500","Other charges":"KES 4,500",Status:"Active"},
        { "Fee structure":"Upper Primary Term 3","Grade":"Grade 5-6","Term":"Term 3","Tuition":"KES 28,500","Other charges":"KES 3,200",Status:"Active"},
      ]}
    />
  );
}