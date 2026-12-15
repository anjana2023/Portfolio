export function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="reveal px-5 py-16 md:px-14 md:py-24">
      <p className="border-l-4 border-brand pl-2 text-[11px] font-bold uppercase tracking-[0.3em] text-brand">{eyebrow}</p>
      <h2 id={`${id}-title`} className="mb-8 mt-2 font-display text-5xl uppercase md:text-7xl">{title}</h2>
      {children}
    </section>
  );
}
