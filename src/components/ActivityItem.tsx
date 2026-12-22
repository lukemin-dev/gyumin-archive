import type { Activity } from "@/types";

export default function ActivityItem({ activity }: { activity: Activity }) {
  return (
    <article className="grid gap-3 border-t border-stone-300 py-7 sm:grid-cols-[10rem_1fr] sm:gap-8">
      <p className="text-sm leading-7 text-stone-600">{activity.period}</p>
      <div>
        <h2 className="text-lg font-bold text-stone-950">{activity.title}</h2>
        <p className="mt-2 text-base leading-7 text-stone-700">{activity.description}</p>
      </div>
    </article>
  );
}
