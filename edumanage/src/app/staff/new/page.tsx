import { PageHeader, Panel } from "@/components/shared/page-patterns";

export default function Page() {
  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <PageHeader title="Add Staff" description="Create an employee profile and assign roles." actions={<><button className="h-10 rounded-lg border border-[#e8ecf2] bg-white px-4 text-xs font-semibold text-[#84909f]">Cancel</button><button className="h-10 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white">Save Staff</button></>} />
      <Panel title="Employment details" description="Personal and employment information" className="p-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {["Staff number","First name","Surname","Gender","National ID","Phone number","Email","Department","Role","Employment type","Date joined","Status"].map((field)=>(
            <label key={field} className="text-xs font-semibold text-[#273444]">{field}<input className="mt-2 h-10 w-full rounded-lg border border-[#e8ecf2] px-3 text-sm font-normal outline-none" placeholder={`Enter ${field.toLowerCase()}`} /></label>
          ))}
        </div>
      </Panel>
    </div>
  );
}