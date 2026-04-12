export function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string | readonly string[];
}) {
  const paragraphs =
    description == null
      ? null
      : Array.isArray(description)
        ? description
        : [description];

  return (
    <div className="mx-auto mb-14 max-w-3xl text-center md:mb-16">
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-accent-soft">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-[2.25rem]">
        {title}
      </h2>
      {paragraphs && paragraphs.length > 0 && (
        <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-400 md:text-lg">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      )}
    </div>
  );
}
