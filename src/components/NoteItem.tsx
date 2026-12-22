import Link from "next/link";
import type { Note } from "@/types";

// 목록이 페이지 제목 바로 아래에 있으면 h2, 다른 제목 아래에 있으면 h3을 씁니다.
export default function NoteItem({ note, heading: Heading = "h3" }: { note: Note; heading?: "h2" | "h3" }) {
  return (
    <article className="grid gap-1 border-t border-stone-300 py-6 sm:grid-cols-[8rem_1fr] sm:gap-6">
      <time dateTime={note.date} className="text-sm leading-7 text-stone-600">{note.date.replaceAll("-", ".")}</time>
      <div>
        <Heading className="text-lg font-semibold leading-snug">
          <Link href={`/notes/${note.slug}`} className="hover:text-emerald-800 hover:underline">{note.title}</Link>
        </Heading>
        <p className="mt-2 text-base leading-7 text-stone-600">{note.summary}</p>
      </div>
    </article>
  );
}
