import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Parents & Guardians" description="View guardian profiles, linked students, and account information." actionLabel="Add Guardian"
      stats={[
        { label: "Guardians", value: "842", change: "+24 this term" },
        { label: "Linked students", value: "1,248", change: "1.48 average" },
        { label: "Fee balances", value: "KES 1.86M", change: "286 accounts" },
        { label: "Contacted this week", value: "312", change: "78.4% delivered" },
      ]}
      columns={["Guardian ID", "Guardian", "Phone", "Linked student", "Balance", "Status"]}
      tabs={["All guardians", "Fees due", "Recently added"]}
      rows={[
        { "Guardian ID": "PAR-0842", Guardian: "Samuel Mwangi", Phone: "+254 712 184 220", "Linked student": "Brian Mwangi", Balance: "KES 12,500", Status: "Active" },
        { "Guardian ID": "PAR-0841", Guardian: "Alice Njeri", Phone: "+254 720 551 018", "Linked student": "Faith Njeri", Balance: "KES 0", Status: "Active" },
        { "Guardian ID": "PAR-0839", Guardian: "James Mutua", Phone: "+254 798 443 117", "Linked student": "Kevin Mutua", Balance: "KES 18,000", Status: "Active" },
      ]}
    />
  );
}