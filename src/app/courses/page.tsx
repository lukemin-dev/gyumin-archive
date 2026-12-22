import ActivityItem from "@/components/ActivityItem";
import PageHeader from "@/components/PageHeader";
import { courses } from "@/data/courses";

export const metadata = {
  title: "교육 | 이규민",
  description: "이규민이 들은 교육 과정입니다.",
};

export default function CoursesPage() {
  return (
    <div>
      <PageHeader title="교육" />
      {courses.map((course) => <ActivityItem key={course.title} activity={course} />)}
    </div>
  );
}
