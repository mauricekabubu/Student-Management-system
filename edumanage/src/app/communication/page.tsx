import { ModulePage } from "@/components/shared/module-page";

export default function Page() {
  return (
    <ModulePage title="Communication" description="Publish announcements and manage school messages." actionLabel="New Message"
      stats={[
        { label: "Announcements", value: "18", change: "6 this month" },
        { label: "SMS delivered", value: "2,842", change: "96.8% success" },
        { label: "Unread", value: "124", change: "Across portals" },
        { label: "Audience", value: "1,248", change: "Students & parents" },
      ]}
      columns={["Message", "Audience", "Channel", "Sent", "Delivery", "Status"]}
      tabs={["Messages", "Announcements", "Notifications"]}
      rows={[
        { Message: "End of term timetable", Audience: "Parents", Channel: "SMS & Email", Sent: "16 Dec 2026", Delivery: "98%", Status: "Delivered" },
        { Message: "Closing day reminder", Audience: "All parents", Channel: "SMS", Sent: "15 Dec 2026", Delivery: "96%", Status: "Delivered" },
        { Message: "Teacher staff meeting", Audience: "Staff", Channel: "Email", Sent: "14 Dec 2026", Delivery: "100%", Status: "Delivered" },
      ]}
    />
  );
}