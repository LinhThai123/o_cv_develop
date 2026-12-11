import { getTranslations } from "next-intl/server";
import { profile } from "@/content/profile";
import type { Article, CvContent } from "@/content/types";
import { Link } from "@/i18n/navigation";

const fill =
  "inline-flex h-12 w-full items-center justify-center rounded-full bg-primary px-5 font-bold text-on-primary hover:bg-primary-hover sm:w-auto";
const outline =
  "inline-flex h-12 w-full items-center justify-center rounded-full border border-primary px-5 font-bold text-primary hover:bg-container sm:w-auto";
const chip =
  "inline-flex h-10 items-center rounded-full border border-line bg-card px-3 text-sm font-bold hover:border-primary";

export async function CvView({
  cv,
  posts,
}: {
  cv: CvContent;
  posts: Article[];
}) {
  const t = await getTranslations("cv");
  const pdf = "/cv.pdf";

  return (
    <article>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div aria-hidden className="w-fit shrink-0 rounded-full bg-container p-2">
          <div className="grid h-32 w-32 place-items-center rounded-full bg-primary text-4xl font-extrabold text-on-primary">
            {profile.initials}
          </div>
        </div>
        <div>
          <h1 className="text-5xl font-extrabold tracking-tight">{profile.name}</h1>
          <p className="mt-2 text-xl font-bold text-primary">{cv.headline}</p>
          <p className="mt-3 text-muted">{cv.location}</p>
          <p className="mt-2 font-semibold">{cv.fit}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            <li>
              <a className={chip} href={`mailto:${profile.email}`}>
                {t("email")}
              </a>
            </li>
            <li>
              <a className={chip} href={profile.phoneHref}>
                {profile.phoneDisplay}
              </a>
            </li>
            <li>
              <a className={chip} href={profile.facebook}>
                {t("facebook")}
              </a>
            </li>
          </ul>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a className={fill} href={pdf}>
              {t("download")}
            </a>
            <Link className={outline} href="/contact">
              {t("contact")}
            </Link>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{t("intro")}</h2>
        <div className="mt-4 space-y-4 text-lg leading-8">
          {cv.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{t("highlights")}</h2>
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cv.stats.map((stat) => (
            <li key={stat.label}>
              <p className="text-4xl font-extrabold text-primary">{stat.value}</p>
              <p className="mt-1 text-sm leading-5 text-muted">{stat.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{t("experience")}</h2>
        <ol className="mt-6 border-l-2 border-line">
          {cv.jobs.map((job) => (
            <li key={`${job.org}-${job.title}`} className="relative pb-10 pl-6">
              <span className="absolute top-1 -left-[7px] h-3 w-3 rounded-full bg-primary" />
              <p className="text-sm font-bold text-primary">{job.period}</p>
              <p className="text-sm text-muted">{job.org}</p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight">{job.title}</h3>
              <p className="mt-2 leading-7 text-muted">{job.summary}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-4">
        <h2 className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{t("projects")}</h2>
        <ul className="mt-4 grid gap-4">
          {cv.projects.map((item) => (
            <li key={item.slug} className="relative rounded-xl border border-line bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-extrabold">{item.name}</h3>
                {item.status ? (
                  <span className="rounded-full bg-container px-2.5 py-1 text-xs font-bold text-primary">
                    {item.status}
                  </span>
                ) : null}
              </div>
              <p className="mt-2 leading-7 text-muted">{item.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line px-2.5 py-1 text-sm">
                    {tag}
                  </li>
                ))}
              </ul>
              <Link
                className="mt-4 inline-block font-bold text-primary underline-offset-4 hover:underline"
                href={item.kind === "product" ? `/products/${item.slug}` : `/projects/${item.slug}`}
              >
                {t("view")}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{t("skills")}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {cv.skills.map((group) => (
            <section key={group.title} className="rounded-xl border border-line bg-card p-5">
              <h3 className="text-lg font-extrabold">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-paper px-3 py-1.5 text-sm leading-5"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{t("education")}</h2>
        <ul className="mt-4 space-y-4">
          {cv.education.map((item) => (
            <li key={item.school}>
              <p className="text-sm font-bold text-primary">{item.period}</p>
              <h3 className="text-xl font-extrabold">{item.school}</h3>
              <p className="mt-1 text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{t("languages")}</h2>
        <ul className="mt-4 space-y-2">
          {cv.languages.map((language) => (
            <li key={language.name}>
              <span className="font-bold">{language.name}: </span>
              {language.detail}
            </li>
          ))}
        </ul>
      </section>

      {posts.length > 0 ? (
        <section className="mt-12">
          <h2 className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{t("writing")}</h2>
          <ul className="mt-4 space-y-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  className="font-bold underline-offset-4 hover:underline"
                  href={`/blog/${post.slug}`}
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
