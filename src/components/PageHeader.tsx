interface PageHeaderProps {
  title: string;
  description?: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="mb-10 max-w-3xl">
      <h1 className="text-3xl font-bold tracking-[-0.03em] text-stone-950 sm:text-4xl">{title}</h1>
      {description && <p className="mt-3 text-base leading-8 text-stone-600">{description}</p>}
    </header>
  );
}
