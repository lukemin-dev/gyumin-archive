import Link from "next/link";
import NoteItem from "@/components/NoteItem";
import ProjectCard from "@/components/ProjectCard";
import { homeAlternates } from "@/components/SiteLayout";
import { internshipWork } from "@/data/portfolio";
import { profile } from "@/data/profile";
import { notes, projects } from "@/lib/content-data";

export const metadata = { alternates: homeAlternates };

const pick = (slugs: string[]) =>
  slugs.flatMap((slug) => projects.filter((project) => project.slug === slug));

export default function Home() {
  return (
    <div>
      <header className="max-w-3xl pb-14 pt-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">이규민</h1>
        <p className="mt-6 text-lg leading-9 text-stone-700">
          금호타이어에서 사내 시스템의 DB를 PostgreSQL로 옮기고, 퇴직자 계정 정리를 자동화했습니다.
          그 전에는 한국생산기술연구원과 일본 Crosslink에서 인턴으로 일했습니다.
          지금은 전남대학교 컴퓨터공학과 4학년이고 2027년 2월에 졸업합니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-base">
          <Link href="/resume" className="text-emerald-800 underline">이력서</Link>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-emerald-800 underline">GitHub</a>
          <a href={`mailto:${profile.email}`} className="text-emerald-800 underline">{profile.email}</a>
        </div>
      </header>

      <section aria-labelledby="work-title">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 id="work-title" className="text-2xl font-bold">인턴 때 한 일</h2>
          <Link href="/experience" className="text-sm text-emerald-800 hover:underline">경력 보기</Link>
        </div>
        <div className="grid gap-x-10 md:grid-cols-2">
          {pick(internshipWork).map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="projects-title">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 id="projects-title" className="text-2xl font-bold">수업·개인 프로젝트</h2>
          <Link href="/projects" className="text-sm text-emerald-800 hover:underline">전체 보기</Link>
        </div>
        <div className="grid gap-x-10 md:grid-cols-2">
          {pick(["warehouse-fire-anomaly-monitor", "semiconductor-manufacturing-ai", "java-socket", "harness-studio"]).map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="notes-title">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 id="notes-title" className="text-2xl font-bold">기술 노트</h2>
          <Link href="/notes" className="text-sm text-emerald-800 hover:underline">전체 보기</Link>
        </div>
        {notes.slice(0, 3).map((note) => <NoteItem key={note.slug} note={note} />)}
      </section>
    </div>
  );
}
