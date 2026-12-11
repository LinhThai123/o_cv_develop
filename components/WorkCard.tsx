import { CoverImage } from "@/components/CoverImage";
import { Link } from "@/i18n/navigation";

export function WorkCard({
  href,
  kicker,
  title,
  summary,
  status,
  tags,
  action,
  cover,
}: {
  href: string;
  kicker?: string;
  title: string;
  summary: string;
  status?: string;
  tags: string[];
  action: string;
  cover?: string | null;
}) {
  const meta = [kicker, status].filter(Boolean).join(" · ");

  return (
    <article className="relative flex h-full flex-col rounded-xl border border-line bg-card p-5 transition-shadow hover:shadow-md">
      {cover ? (
        <CoverImage
          src={cover}
          sizes="(min-width: 768px) 33vw, 100vw"
          className="-mx-5 -mt-5 mb-4 rounded-t-xl border-b border-line"
        />
      ) : null}
      {meta ? <p className="text-sm text-muted">{meta}</p> : null}
      <h2 className="mt-2 text-xl font-extrabold leading-7 tracking-tight">{title}</h2>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-muted">{summary}</p>
      {tags.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="rounded-full border border-line px-2.5 py-1 text-sm">
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
      <Link
        href={href}
        className="mt-4 font-bold text-primary after:absolute after:inset-0"
      >
        {action}
      </Link>
    </article>
  );
}
