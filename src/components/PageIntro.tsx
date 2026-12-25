export function PageIntro({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-steel">
      <div className="shell grid gap-5 py-14 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16 lg:py-24">
        <h1 className="display">{title}</h1>
        <p className="max-w-xl text-lg text-ink/85">{children}</p>
      </div>
    </section>
  );
}
