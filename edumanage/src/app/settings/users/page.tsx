import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="System Users" description="Manage user accounts, roles, and access permissions." actionLabel="Invite User"
      stats={[{label:"Users",value:"42",change:"+4 this month"},{label:"Active",value:"38",change:"90.5%"},{label:"Administrators",value:"5",change:"Protected roles"},{label:"Invitations",value:"4",change:"Awaiting activation"}]}
      tabs={["All users","Administrators","Staff","Parents","Students"]}
      columns={["Name","Email","Role","Last login","Department","Status"]}
      rows={[
        {Name:"School Admin",Email:"admin@greenfield.ac.ke",Role:"Administrator","Last login":"Today, 08:42","Department":"Administration",Status:"Active"},
        {Name:"Grace Wambua",Email:"grace@greenfield.ac.ke",Role:"Bursar","Last login":"Today, 08:15","Department":"Finance",Status:"Active"},
      ]}
    />
  );
}