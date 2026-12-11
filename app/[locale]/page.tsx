import { getTranslations } from "next-intl/server";
import { Avatar } from "@/components/Avatar";
import { profile } from "@/content/profile";
import { getContent } from "@/content";
import { ServiceCard } from "@/components/ServiceCard";
import { WorkCard } from "@/components/WorkCard";
import { Link } from "@/i18n/navigation";
import { prepareLocale } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";

const fill =
  "inline-flex h-12 items-center justify-center rounded-full bg-primary px-5 font-bold text-on-primary hover:bg-primary-hover";
const outline =
  "inline-flex h-12 items-center justify-center rounded-full border border-primary px-5 font-bold text-primary hover:bg-container";

const steps = [
  ["step1Title", "step1Body"],
  ["step2Title", "step2Body"],
  ["step3Title", "step3Body"],
  ["step4Title", "step4Body"],
  ["step5Title", "step5Body"],
  ["step6Title", "step6Body"],
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "meta" });
  const meta = pageMeta(locale, "/", t("title"), t("description"));
  return { ...meta, title: { absolute: t("title") } };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const content = getContent(locale);
  const t = await getTranslations("home");
  const pages = await getTranslations("pages");
  const cv = content.cv.general;

  return (
    <div>
      <section className="mx-auto flex w-full max-w-[1248px] flex-col-reverse items-start gap-8 px-6 py-12 md:flex-row md:items-center md:gap-14 md:py-16">
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <p className="text-lg font-bold text-primary">{t("hello")}</p>
          <h1 className="text-5xl font-extrabold tracking-tight md:text-6xl">{t("headline")}</h1>
          <p className="max-w-xl text-2xl font-bold leading-snug">{t("subhead")}</p>
          <p className="max-w-xl text-lg leading-8 text-muted">{content.pitch}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link className={fill} href="/contact">
              {t("ctaContact")}
            </Link>
            <Link className={outline} href="/cv">
              {t("ctaCv")}
            </Link>
          </div>
        </div>
        {/* Mobile: ảnh nhỏ nằm trên phần chữ (flex-col-reverse), canh trái. Desktop: ảnh lớn bên phải. */}
        <div className="flex justify-start md:w-[320px] md:shrink-0 md:justify-center">
          <div className="grid aspect-square w-40 place-items-center rounded-full bg-container p-2 md:w-full md:max-w-[280px] md:p-3">
            <Avatar size={280} alt={profile.name} preload className="h-full w-full" />
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <dl className="mx-auto grid w-full max-w-[1248px] grid-cols-2 gap-x-8 gap-y-8 px-6 py-10 lg:grid-cols-4">
          {cv.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dd className="text-4xl font-extrabold text-primary">{stat.value}</dd>
              <dt className="text-sm leading-5 text-muted">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto w-full max-w-[1248px] px-6 py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold tracking-[0.08em] text-primary uppercase">
              {t("workEyebrow")}
            </p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-tight">{t("workTitle")}</h2>
          </div>
          <Link href="/projects" className="font-bold text-primary">
            {t("viewAll")}
          </Link>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {content.projects.map((project) => (
            <li key={project.slug}>
              <WorkCard
                href={`/projects/${project.slug}`}
                kicker={t("workEyebrow")}
                title={project.title}
                summary={project.summary}
                status={project.status}
                tags={project.tags}
                action={pages("openProject")}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface">
        <div className="mx-auto w-full max-w-[1248px] px-6 py-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold tracking-[0.08em] text-primary uppercase">
                {t("servicesEyebrow")}
              </p>
              <h2 className="mt-2 text-4xl font-extrabold tracking-tight">{t("servicesTitle")}</h2>
            </div>
            <Link href="/services" className="font-bold text-primary">
              {t("servicesAll")}
            </Link>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {content.services.map((service) => (
              <li key={service.title}>
                <ServiceCard
                  title={service.title}
                  summary={service.summary}
                  points={service.points}
                  action={t("discuss")}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1248px] px-6 py-14">
        <p className="text-sm font-bold tracking-[0.08em] text-primary uppercase">
          {t("processEyebrow")}
        </p>
        <h2 className="mt-2 text-4xl font-extrabold tracking-tight">{t("processTitle")}</h2>
        <ol className="mt-8 grid list-none gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([title, body], index) => (
            <li key={title} className="flex items-start gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-container text-sm font-extrabold text-primary">
                {index + 1}
              </span>
              <div>
                <h3 className="font-extrabold">{t(title)}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{t(body)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto w-full max-w-[1248px] px-6 pb-16">
        <div className="flex flex-col items-center gap-5 rounded-xl bg-container px-6 py-12 text-center md:px-8 md:py-16">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">{t("closeTitle")}</h2>
          <p className="max-w-xl text-lg leading-8">{t("closeLede")}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link className={fill} href="/contact">
              {t("ctaContact")}
            </Link>
            <a className={outline} href={profile.phoneHref}>
              {profile.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
