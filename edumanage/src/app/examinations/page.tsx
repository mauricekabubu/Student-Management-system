import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Examinations" description="Create assessments, enter marks, and publish results." actionLabel="New Examination"
      stats={[
        { label: "Active examinations", value: "6", change: "Term 3 assessments" },
        { label: "Marks complete", value: "82%", change: "+7% this week" },
        { label: "Awaiting entry", value: "14", change: "Across 4 subjects" },
        { label: "Results published", value: "3", change: "2 scheduled" },
      ]}
      columns={["Examination", "Term", "Classes", "Completion", "Publish date", "Status"]}
      tabs={["Examinations", "Marks entry", "Results"]}
      rows={[
        { Examination: "End Term Assessment", Term: "Term 3", Classes: "Grade 7-9", Completion: "92%", "Publish date": "20 Dec 2026", Status: "Published" },
        { Examination: "Mid Term Test", Term: "Term 3", Classes: "Grade 1-9", Completion: "100%", "Publish date": "16 Oct 2026", Status: "Published" },
        { Examination: "CAT 2", Term: "Term 3", Classes: "Grade 7-9", Completion: "68%", "Publish date": "18 Dec 2026", Status: "Pending" },
      ]}
    />
  );
}