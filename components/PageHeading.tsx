import { Link } from "@/i18n/navigation";

export function PageHeading({
  eyebrow,
  title,
  lede,
  crumb,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  crumb?: string;
}) {
  return (
    <header className="max-w-3xl">
      {crumb ? (
        <Link href="/" className="text-sm font-bold text-primary">
          {crumb}
        </Link>
      ) : null}
      <p className={`text-sm font-bold tracking-[0.08em] text-primary uppercase ${crumb ? "mt-4" : ""}`}>
        {eyebrow}
      </p>
      <h1 className="mt-3 text-5xl font-extrabold tracking-tight">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">{lede}</p>
    </header>
  );
}
