import Link from "next/link";
import type { Note } from "@/types";

export default function NoteItem({ note }: { note: Note }) {
  return (
    <article className="grid gap-1 border-t border-stone-300 py-6 sm:grid-cols-[8rem_1fr] sm:gap-6">
      <time dateTime={note.date} className="text-sm leading-7 text-stone-600">{note.date.replaceAll("-", ".")}</time>
      <div>
        <h3 className="text-lg font-semibold leading-snug">
          <Link href={`/notes/${note.slug}`} className="hover:text-emerald-800 hover:underline">{note.title}</Link>
        </h3>
        <p className="mt-2 text-base leading-7 text-stone-600">{note.summary}</p>
      </div>
    </article>
  );
}
