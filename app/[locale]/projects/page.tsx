import { getTranslations } from "next-intl/server";
import { Frame } from "@/components/Frame";
import { PageHeading } from "@/components/PageHeading";
import { WorkCard } from "@/components/WorkCard";
import { getContent } from "@/content";
import { prepareLocale } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "pages" });
  return pageMeta(locale, "/projects", t("projectsTitle"), t("projectsLede"));
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const t = await getTranslations("pages");
  const content = getContent(locale);

  return (
    <Frame>
      <PageHeading
        crumb={t("home")}
        eyebrow={t("projectsEyebrow")}
        title={t("projectsTitle")}
        lede={t("projectsLede")}
      />
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {content.projects.map((project) => (
          <li key={project.slug}>
            <WorkCard
              href={`/projects/${project.slug}`}
              kicker={t("projectsTitle")}
              title={project.title}
              summary={project.summary}
              status={project.status}
              tags={project.tags}
              action={t("openProject")}
            />
          </li>
        ))}
      </ul>
    </Frame>
  );
}
