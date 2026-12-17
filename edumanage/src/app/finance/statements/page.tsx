import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Student Statements" description="Review invoices, payments, adjustments, and balances." actionLabel="Generate Statement"
      stats={[{label:"Statement accounts",value:"1,248",change:"All active students"},{label:"Billed",value:"KES 10.28M",change:"This year"},{label:"Outstanding",value:"KES 1.86M",change:"286 accounts"},{label:"Generated",value:"624",change:"This term"}]}
      columns={["Student","Admission","Class","Billed","Paid","Balance"]}
      rows={[
        {Student:"Brian Mwangi",Admission:"ADM-2026-0182",Class:"Grade 8 Blue",Billed:"KES 37,500",Paid:"KES 25,000",Balance:"KES 12,500"},
        {Student:"Faith Njeri",Admission:"ADM-2025-0094",Class:"Grade 8 Blue",Billed:"KES 37,500",Paid:"KES 37,500",Balance:"KES 0"},
      ]}
    />
  );
}