import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Staff" description="Manage employees, assignments, and employment records." actionLabel="Add Staff"
      stats={[
        { label: "Total staff", value: "68", change: "+2 this term" },
        { label: "Teaching", value: "52", change: "76.5% of staff" },
        { label: "Non-teaching", value: "16", change: "Administration & support" },
        { label: "New employees", value: "4", change: "This academic year" },
      ]}
      columns={["Staff ID", "Name", "Department", "Role", "Class/Subject", "Status"]}
      tabs={["All staff", "Teaching", "Non-teaching", "On leave"]}
      rows={[
        { "Staff ID": "STF-024", Name: "Jane Achieng", Department: "Languages", Role: "Teacher", "Class/Subject": "English / Grade 7", Status: "Active" },
        { "Staff ID": "STF-018", Name: "David Otieno", Department: "Mathematics", Role: "Head of Department", "Class/Subject": "Mathematics", Status: "Active" },
        { "Staff ID": "STF-031", Name: "Grace Wambua", Department: "Finance", Role: "Bursar", "Class/Subject": "School Finance", Status: "Active" },
        { "Staff ID": "STF-018", Name: "David Otieno", Department: "Mathematics", Role: "Class & Subject Teacher", "Class/Subject": "Grade 8 Red / Mathematics", Status: "Active" },
      ]}
    />
  );
}