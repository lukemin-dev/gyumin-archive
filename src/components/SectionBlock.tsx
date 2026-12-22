interface SectionBlockProps {
  title: string;
  children: React.ReactNode;
}

export default function SectionBlock({ title, children }: SectionBlockProps) {
  return (
    <section className="grid gap-4 border-t border-stone-300 py-8 sm:grid-cols-[10rem_1fr] sm:gap-8">
      <h2 className="text-lg font-bold text-stone-950">{title}</h2>
      <div className="text-base leading-8 text-stone-700">{children}</div>
    </section>
  );
}
