import Link from "next/link";
import { notFound } from "next/navigation";
import MarkdownBody from "@/components/MarkdownBody";
import { notes } from "@/lib/content-data";

const siteUrl = "https://gyumin-archive.vercel.app";

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);

  if (!note) {
    return { title: "글을 찾을 수 없습니다" };
  }

  return {
    title: `${note.title} | 이규민`,
    description: note.summary,
    alternates: { canonical: `/notes/${note.slug}` },
    openGraph: {
      type: "article",
      title: note.title,
      description: note.summary,
      url: `/notes/${note.slug}`,
      publishedTime: note.date,
      authors: ["이규민"],
      tags: note.tags,
      images: ["/opengraph-image.png"],
    },
    twitter: { card: "summary_large_image", title: note.title, description: note.summary },
  };
}

export default async function NoteDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);

  if (!note) {
    notFound();
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: note.title,
    description: note.summary,
    datePublished: note.date,
    dateModified: note.date,
    mainEntityOfPage: `${siteUrl}/notes/${note.slug}`,
    author: { "@type": "Person", name: "이규민", url: siteUrl },
  };

  return (
    <article className="mx-auto max-w-3xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Link href="/notes" className="text-sm text-stone-600 hover:underline">기술 노트 목록</Link>

      <header className="mb-8 mt-6 border-b border-stone-300 pb-8">
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{note.title}</h1>
        <time dateTime={note.date} className="mt-4 block text-sm text-stone-600">{note.date.replaceAll("-", ".")}</time>
      </header>

      <MarkdownBody content={note.content} />

      {note.relatedProject && (
        <p className="mt-12 border-t border-stone-300 pt-6 text-base">
          관련 프로젝트:{" "}
          <Link href={`/projects/${note.relatedProject.slug}`} className="text-emerald-800 underline">{note.relatedProject.title}</Link>
        </p>
      )}
    </article>
  );
}
