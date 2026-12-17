import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Payments" description="Record payments and review transaction history." actionLabel="Record Payment"
      stats={[{label:"Collected today",value:"KES 186K",change:"24 transactions"},{label:"M-Pesa",value:"KES 128K",change:"68.8% today"},{label:"Receipts",value:"186",change:"This month"},{label:"Reversals",value:"KES 18K",change:"3 this month"}]}
      columns={["Receipt","Student","Amount","Method","Date","Status"]}
      tabs={["All payments","Paid","Partial","Reversed"]}
      rows={[
        {Receipt:"RCPT-260184",Student:"Brian Mwangi",Amount:"KES 25,000",Method:"M-Pesa",Date:"16 Dec 2026",Status:"Paid"},
        {Receipt:"RCPT-260183",Student:"Faith Njeri",Amount:"KES 18,500",Method:"Bank",Date:"16 Dec 2026",Status:"Paid"},
      ]}
    />
  );
}