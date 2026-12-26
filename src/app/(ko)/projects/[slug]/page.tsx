import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectVisuals, getScreenNote } from "@/data/project-visuals";
import { notes, projects } from "@/lib/content-data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "프로젝트를 찾을 수 없습니다" };
  }

  return {
    title: `${project.title} | 이규민`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/projects/${slug}`,
      images: ["/opengraph-image.png"],
    },
    twitter: { card: "summary_large_image", title: project.title, description: project.summary },
  };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const slug = decodeURIComponent((await params).slug);
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const visuals = getProjectVisuals(slug);
  const wideVisuals = visuals.filter((visual) => visual.kind !== "screen");
  const screens = visuals.filter((visual) => visual.kind === "screen");
  const screenNote = getScreenNote(slug);
  const relatedNotes = notes.filter((note) => note.relatedProject?.slug === slug);
  const links = [
    ...(project.githubUrl ? [{ label: "GitHub", href: project.githubUrl }] : []),
    ...(project.links ?? []),
  ];

  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/projects" className="text-sm text-stone-600 hover:underline">프로젝트 목록</Link>

      <header className="mt-6 border-b border-stone-300 pb-8">
        <p className="text-sm text-stone-600">{project.org}, {project.period}</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">{project.title}</h1>
        <p className="mt-4 text-lg leading-8 text-stone-700">{project.summary}</p>
        <dl className="mt-6 space-y-2 text-sm leading-7">
          {project.role && (
            <div className="grid gap-x-4 sm:grid-cols-[5rem_1fr]">
              <dt className="text-stone-600">맡은 일</dt>
              <dd>{project.role}</dd>
            </div>
          )}
          <div className="grid gap-x-4 sm:grid-cols-[5rem_1fr]">
            <dt className="text-stone-600">기술</dt>
            <dd>{project.tech.join(", ")}</dd>
          </div>
          {links.length > 0 && (
            <div className="grid gap-x-4 sm:grid-cols-[5rem_1fr]">
              <dt className="text-stone-600">링크</dt>
              <dd className="flex flex-wrap gap-x-4">
                {links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-emerald-800 underline">{link.label}</a>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </header>

      <section className="pt-8">
        <h2 className="text-xl font-bold">배경</h2>
        <p className="mt-3 text-base leading-8 text-stone-700">{project.background}</p>
      </section>

      <section className="pt-10">
        <h2 className="text-xl font-bold">한 일</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-8 text-stone-700">
          {project.work.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="pt-10">
        <h2 className="text-xl font-bold">과정</h2>
        {project.process.map((paragraph) => (
          <p key={paragraph} className="mt-3 text-base leading-8 text-stone-700">{paragraph}</p>
        ))}
        {visuals.length > 0 && <div className="mt-6 space-y-6">
          {wideVisuals.map((visual) => (
            <figure key={visual.src}>
              <Image
                src={visual.src}
                alt={visual.alt}
                width={visual.width}
                height={visual.height}
                sizes="(min-width: 768px) 768px, 100vw"
                className="h-auto w-full rounded-xl border border-stone-300"
              />
              <figcaption className="mt-2 text-sm text-stone-600">{visual.caption}</figcaption>
            </figure>
          ))}
          {screens.length > 0 && (
            <div>
              <div className="grid grid-cols-3 gap-3 sm:gap-6">
                {screens.map((visual) => (
                  <figure key={visual.src}>
                    <Image
                      src={visual.src}
                      alt={visual.alt}
                      width={visual.width}
                      height={visual.height}
                      sizes="(min-width: 768px) 240px, 33vw"
                      className="h-auto w-full rounded-lg"
                    />
                    <figcaption className="mt-2 text-sm text-stone-600">{visual.caption}</figcaption>
                  </figure>
                ))}
              </div>
              {screenNote && <p className="mt-3 text-sm text-stone-600">{screenNote}</p>}
            </div>
          )}
        </div>}
        {project.privateCode && (
          <p className="mt-4 text-sm text-stone-600">코드와 화면은 공개할 수 없어 그림으로 대신했습니다.</p>
        )}
      </section>

      <section className="pt-10">
        <h2 className="text-xl font-bold">결과</h2>
        <p className="mt-3 text-base leading-8 text-stone-700">{project.result}</p>
        {project.regret && <p className="mt-3 text-base leading-8 text-stone-700">{project.regret}</p>}
      </section>

      {relatedNotes.length > 0 && (
        <aside className="mt-12 border-t border-stone-300 pt-6">
          <h2 className="font-semibold">관련 글</h2>
          {relatedNotes.map((note) => (
            <Link key={note.slug} href={`/notes/${note.slug}`} className="mt-2 block text-base leading-7 text-emerald-800 underline">{note.title}</Link>
          ))}
        </aside>
      )}
    </article>
  );
}
