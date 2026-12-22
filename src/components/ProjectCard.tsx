import Image from "next/image";
import Link from "next/link";
import { getProjectCover } from "@/data/project-visuals";
import type { Project } from "@/types";

export default function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const href = `/projects/${project.slug}`;
  const cover = getProjectCover(project.slug);

  return (
    <article className={wide ? "grid gap-6 border-t border-stone-300 py-8 md:grid-cols-2 md:items-center md:gap-10" : "flex h-full flex-col border-t border-stone-300 py-6"}>
      {cover && (
        <Link href={href} tabIndex={-1} aria-hidden="true" className={`block overflow-hidden rounded-xl border border-stone-300 ${wide ? "" : "mb-5"}`}>
          <Image src={cover} alt="" width={800} height={440} sizes="(min-width: 768px) 480px, 100vw" className="aspect-[20/11] h-auto w-full object-cover" />
        </Link>
      )}
      <div className="flex flex-1 flex-col">
        <p className="text-xs text-stone-600"><span className="font-semibold text-emerald-800">{project.type}</span> · {project.period}</p>
        <h3 className="mt-3 text-xl font-bold leading-snug"><Link href={href} className="hover:text-emerald-800">{project.title}</Link></h3>
        <p className="mt-3 text-sm leading-7 text-stone-600">{project.role || project.theme}</p>
        <p className="mt-3 text-base leading-7">{project.shortResult || project.result}</p>
        <div className="mt-auto flex gap-5 pt-5 text-sm font-semibold text-emerald-800">
          <Link href={href} className="hover:underline">작업 내용 →</Link>
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub ↗</a>}
        </div>
      </div>
    </article>
  );
}
