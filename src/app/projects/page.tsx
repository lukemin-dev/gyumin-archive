import ProjectCard from "@/components/ProjectCard";
import PageHeader from "@/components/PageHeader";
import { internshipWork } from "@/data/portfolio";
import { projects } from "@/lib/content-data";

export const metadata = {
  title: "프로젝트 | 이규민",
  description: "이규민이 인턴과 수업, 개인 프로젝트로 한 일입니다.",
};

export default function ProjectsPage() {
  const internship = projects.filter((project) => internshipWork.includes(project.slug));
  const others = projects.filter((project) => !internshipWork.includes(project.slug));

  return (
    <div>
      <PageHeader title="프로젝트" />

      <section className="mb-14">
        <h2 className="mb-5 text-xl font-bold tracking-tight text-stone-950">인턴 때 한 일</h2>
        <div className="grid gap-x-10 md:grid-cols-2">
          {internship.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-xl font-bold tracking-tight text-stone-950">수업·개인 프로젝트</h2>
        <div className="grid gap-x-10 md:grid-cols-2">
          {others.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>
    </div>
  );
}
