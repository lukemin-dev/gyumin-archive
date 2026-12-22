import type { Experience } from "@/types";

export default function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <article className="grid gap-3 border-t border-stone-300 py-8 sm:grid-cols-[10rem_1fr] sm:gap-8">
      <p className="text-sm leading-7 text-stone-600">{experience.period}</p>
      <div>
        <h2 className="text-lg font-bold text-stone-950">{experience.company}</h2>
        <p className="mt-1 text-sm text-stone-600">{experience.title}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-stone-700">
          {experience.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        {experience.tech.length > 0 && <p className="mt-4 text-sm text-stone-600">{experience.tech.join(", ")}</p>}
      </div>
    </article>
  );
}
