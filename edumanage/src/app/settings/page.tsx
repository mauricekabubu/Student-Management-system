import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Settings" description="Configure school information, users, roles, and system preferences." actionLabel="Save Changes"
      stats={[
        { label: "School profile", value: "Complete", change: "Greenfield Academy" },
        { label: "System users", value: "42", change: "7 roles configured" },
        { label: "Permissions", value: "86", change: "Role-based access" },
        { label: "Notifications", value: "12", change: "8 active channels" },
      ]}
      columns={["Setting", "Category", "Configured by", "Last updated", "Scope", "Status"]}
      tabs={["General", "Academic", "Users", "Notifications", "Security"]}
      rows={[
        { Setting: "School information", Category: "General", "Configured by": "School Admin", "Last updated": "12 Dec 2026", Scope: "Institution", Status: "Active" },
        { Setting: "Academic year 2026", Category: "Academic", "Configured by": "Deputy Principal", "Last updated": "08 Jan 2026", Scope: "School", Status: "Active" },
        { Setting: "Fee notification rules", Category: "Finance", "Configured by": "Bursar", "Last updated": "01 Dec 2026", Scope: "Finance", Status: "Active" },
      ]}
    />
  );
}