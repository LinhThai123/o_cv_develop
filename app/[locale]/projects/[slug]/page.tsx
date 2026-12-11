import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Frame } from "@/components/Frame";
import { getContent } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { prepareLocale } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  return getContent(params.locale as Locale).projects.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = prepareLocale(raw);
  const project = getContent(locale).projects.find((item) => item.slug === slug);
  if (!project) return {};
  return pageMeta(locale, `/projects/${slug}`, project.title, project.summary);
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = prepareLocale(raw);
  const t = await getTranslations("pages");
  const project = getContent(locale).projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <Frame>
      <article className="max-w-2xl">
        <Link href="/projects" className="font-bold text-primary">
          {t("back")}
        </Link>
        {project.status ? (
          <p className="mt-6 text-sm text-muted">
            {t("projectsTitle")} · {project.status}
          </p>
        ) : null}
        <h1 className="mt-3 text-5xl font-extrabold tracking-tight">{project.title}</h1>
        <p className="mt-4 text-lg leading-8 text-muted">{project.summary}</p>
        {project.tags.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-2.5 py-1 text-sm">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-6 space-y-4 leading-8">
          {project.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </Frame>
  );
}
