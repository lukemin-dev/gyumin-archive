import ExperienceCard from "@/components/ExperienceCard";
import PageHeader from "@/components/PageHeader";
import { experiences } from "@/data/experience";

export const metadata = {
  title: "경력 | 이규민",
  description: "이규민의 인턴 경력과 학부연구생 경험입니다.",
};

export default function ExperiencePage() {
  return (
    <div>
      <PageHeader title="경력" />
      {experiences.map((experience) => <ExperienceCard key={experience.company} experience={experience} />)}
    </div>
  );
}
