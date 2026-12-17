import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Finance" description="Monitor fee collection, balances, payments, and reversals." actionLabel="Record Payment"
      stats={[
        { label: "Collected", value: "KES 8.42M", change: "+12.5% this year" },
        { label: "Outstanding", value: "KES 1.86M", change: "14.8% of billed fees" },
        { label: "Payments today", value: "KES 186K", change: "24 transactions" },
        { label: "Reversals", value: "KES 18K", change: "3 this month" },
      ]}
      columns={["Receipt", "Student", "Amount", "Method", "Date", "Status"]}
      tabs={["All transactions", "Paid", "Partial", "Outstanding"]}
      rows={[
        { Receipt: "RCPT-260184", Student: "Brian Mwangi", Amount: "KES 25,000", Method: "M-Pesa", Date: "16 Dec 2026", Status: "Paid" },
        { Receipt: "RCPT-260183", Student: "Faith Njeri", Amount: "KES 18,500", Method: "Bank", Date: "16 Dec 2026", Status: "Paid" },
        { Receipt: "RCPT-260182", Student: "Kevin Mutua", Amount: "KES 12,000", Method: "M-Pesa", Date: "15 Dec 2026", Status: "Partial" },
      ]}
    />
  );
}