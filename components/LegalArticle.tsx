export function LegalArticle({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: string[];
}) {
  return (
    <article className="mx-auto w-full max-w-[1248px] px-6 py-12">
      <div className="max-w-2xl">
      <h1 className="text-5xl font-extrabold tracking-tight">{title}</h1>
      <div className="mt-6 space-y-4 leading-8 text-muted">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      </div>
    </article>
  );
}
