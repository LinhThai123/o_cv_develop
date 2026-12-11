import { Link } from "@/i18n/navigation";

export function ServiceCard({
  title,
  summary,
  points,
  action,
}: {
  title: string;
  summary: string;
  points: string[];
  action: string;
}) {
  return (
    <article className="relative flex h-full flex-col rounded-xl border border-line bg-card p-5">
      <h2 className="text-xl font-extrabold tracking-tight">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted">{summary}</p>
      <ul className="mt-4 flex-1 list-disc space-y-1 pl-5 text-sm leading-6">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <Link href="/contact" className="mt-4 font-bold text-primary after:absolute after:inset-0">
        {action}
      </Link>
    </article>
  );
}
