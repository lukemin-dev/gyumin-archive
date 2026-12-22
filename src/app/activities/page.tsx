import ActivityItem from "@/components/ActivityItem";
import PageHeader from "@/components/PageHeader";
import { activities } from "@/lib/content-data";

export const metadata = {
  title: "대외활동 | 이규민",
  description: "이규민의 대외활동입니다.",
};

export default function ActivitiesPage() {
  return (
    <div>
      <PageHeader title="대외활동" />
      {activities.map((activity) => <ActivityItem key={activity.title} activity={activity} />)}
    </div>
  );
}
