import { PageHeader, Panel } from "@/components/shared/page-patterns";

export default function Page() {
  const fields = ["First name", "Middle name", "Surname", "Gender", "Date of birth", "Admission number", "Class", "Stream"];
  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <PageHeader title="Add Student" description="Create a student record and assign the initial enrollment." actions={
        <><button className="h-10 rounded-lg border border-[#e8ecf2] bg-white px-4 text-xs font-semibold text-[#84909f]">Cancel</button><button className="h-10 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white">Save Student</button></>
      } />
      <Panel title="Student information" description="Personal and enrollment details" className="p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <label key={field} className="text-xs font-semibold text-[#273444]">{field}
              <input className="mt-2 h-10 w-full rounded-lg border border-[#e8ecf2] px-3 text-sm font-normal outline-none focus:border-blue-400" placeholder={`Enter ${field.toLowerCase()}`} />
            </label>
          ))}
        </div>
      </Panel>
      <Panel title="Guardian information" description="Primary guardian contact" className="p-5">
        <div className="grid gap-4 sm:grid-cols-3">
          {["Guardian name", "Relationship", "Phone number", "Email address", "National ID", "Address"].map((field) => (
            <label key={field} className="text-xs font-semibold text-[#273444]">{field}<input className="mt-2 h-10 w-full rounded-lg border border-[#e8ecf2] px-3 text-sm font-normal outline-none" placeholder={`Enter ${field.toLowerCase()}`} /></label>
          ))}
        </div>
      </Panel>
    </div>
  );
}
