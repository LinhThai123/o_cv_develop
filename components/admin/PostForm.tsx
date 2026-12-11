"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { savePost, type PostField, type PostFormState } from "@/app/admin/actions";
import { CoverField } from "@/components/admin/CoverField";
import { slugify } from "@/lib/slug";

type Values = {
  id?: string;
  cover: string;
  slug: string;
  date: string;
  tags: string;
  published: boolean;
  viTitle: string;
  viSummary: string;
  viBody: string;
  enTitle: string;
  enSummary: string;
  enBody: string;
};

type Lang = "vi" | "en";
type TextKey = Exclude<keyof Values, "id" | "published">;

const empty: Values = {
  cover: "",
  slug: "",
  date: "",
  tags: "",
  published: false,
  viTitle: "",
  viSummary: "",
  viBody: "",
  enTitle: "",
  enSummary: "",
  enBody: "",
};

const VI_FIELDS: PostField[] = ["viTitle", "viSummary", "viBody"];
const EN_FIELDS: PostField[] = ["enTitle", "enSummary", "enBody"];

const inputBase =
  "w-full rounded-2xl border bg-paper px-4 outline-none transition-colors focus:border-primary focus:bg-card";

function countParagraphs(text: string): number {
  return text.split(/\n\s*\n/).filter((part) => part.trim()).length;
}

export function PostForm({
  initial,
  mode,
  blobEnabled,
}: {
  initial: Partial<Values>;
  mode: "create" | "edit";
  blobEnabled: boolean;
}) {
  // State có kiểm soát: React 19 tự reset form sau khi submit, nên giữ giá trị ở đây để không mất bài khi có lỗi.
  const [values, setValues] = useState<Values>({ ...empty, ...initial });
  const [slugTouched, setSlugTouched] = useState(mode === "edit" || Boolean(initial.slug));
  const [lang, setLang] = useState<Lang>("vi");
  const [dirty, setDirty] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [state, action, pending] = useActionState<PostFormState, FormData>(savePost, {});
  const errors = state.fieldErrors ?? {};

  // Khi server trả lỗi, chuyển sang tab có trường bị lỗi (điều chỉnh state trong render, không dùng effect).
  const [handledState, setHandledState] = useState(state);
  if (state !== handledState) {
    setHandledState(state);
    const fieldErrors = state.fieldErrors ?? {};
    if (VI_FIELDS.some((name) => fieldErrors[name])) setLang("vi");
    else if (EN_FIELDS.some((name) => fieldErrors[name])) setLang("en");
  }

  // Cảnh báo khi đóng tab hoặc tải lại trang lúc còn thay đổi chưa lưu.
  useEffect(() => {
    if (!dirty || pending) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, pending]);

  const update = (key: TextKey, value: string) => {
    setDirty(true);
    setValues((current) => {
      const next = { ...current, [key]: value };
      if (key === "viTitle" && !slugTouched) next.slug = slugify(value);
      return next;
    });
  };

  const tags = values.tags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
  const hasEnglish = Boolean(values.enTitle || values.enSummary || values.enBody);
  const errorCount = Object.keys(errors).length;

  const tabs: { id: Lang; label: string; fields: PostField[]; note?: string }[] = [
    { id: "vi", label: "Tiếng Việt", fields: VI_FIELDS },
    { id: "en", label: "English", fields: EN_FIELDS, note: hasEnglish ? undefined : "tuỳ chọn" },
  ];

  return (
    <form action={action} noValidate>
      {values.id ? <input type="hidden" name="id" value={values.id} /> : null}

      <div>
        <Link href="/admin" className="text-sm font-bold text-primary">
          ← Danh sách bài viết
        </Link>
        <h1 className="mt-2 text-3xl font-extrabold">
          {mode === "create" ? "Viết bài mới" : "Sửa bài viết"}
        </h1>
      </div>

      {state.error || errorCount > 0 ? (
        <p role="alert" className="mt-6 rounded-2xl bg-container px-4 py-3 font-semibold">
          {state.error ?? `Có ${errorCount} trường cần sửa. Các trường lỗi được đánh dấu bên dưới.`}
        </p>
      ) : null}

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* Nội dung */}
        <div className="overflow-hidden rounded-3xl border border-line bg-card">
          <div role="tablist" aria-label="Ngôn ngữ" className="flex gap-1 border-b border-line bg-surface px-3 pt-3">
            {tabs.map((tab) => {
              const active = lang === tab.id;
              const hasError = tab.fields.some((name) => errors[name]);
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={active}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setLang(tab.id)}
                  className={`relative -mb-px flex items-center gap-2 rounded-t-2xl border px-5 py-3 text-sm font-bold transition-colors ${
                    active
                      ? "border-line border-b-card bg-card text-ink"
                      : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {tab.label}
                  {tab.note ? <span className="font-semibold text-muted">({tab.note})</span> : null}
                  {hasError ? (
                    <span className="h-2 w-2 rounded-full bg-primary" aria-label="có lỗi" />
                  ) : null}
                </button>
              );
            })}
          </div>

          {tabs.map((tab) => {
            const prefix = tab.id;
            return (
              <div
                key={tab.id}
                role="tabpanel"
                id={`panel-${tab.id}`}
                aria-labelledby={`tab-${tab.id}`}
                hidden={lang !== tab.id}
                className="space-y-6 p-6"
              >
                {tab.id === "en" ? (
                  <p className="rounded-2xl bg-surface px-4 py-3 text-sm text-muted">
                    Không bắt buộc. Để trống cả ba ô thì bài chỉ hiện ở trang tiếng Việt.
                  </p>
                ) : null}
                <TextField
                  name={`${prefix}Title`}
                  label={tab.id === "vi" ? "Tiêu đề" : "Title"}
                  value={values[`${prefix}Title`]}
                  onChange={(value) => update(`${prefix}Title`, value)}
                  error={errors[`${prefix}Title`]}
                  max={200}
                  large
                />
                <TextField
                  name={`${prefix}Summary`}
                  label={tab.id === "vi" ? "Tóm tắt" : "Summary"}
                  hint={tab.id === "vi" ? "Hiện ở danh sách blog và làm mô tả SEO." : "Shown in the blog list and as SEO description."}
                  value={values[`${prefix}Summary`]}
                  onChange={(value) => update(`${prefix}Summary`, value)}
                  error={errors[`${prefix}Summary`]}
                  max={500}
                  rows={3}
                />
                <TextField
                  name={`${prefix}Body`}
                  label={tab.id === "vi" ? "Nội dung" : "Body"}
                  hint={
                    tab.id === "vi"
                      ? "Mỗi đoạn văn cách nhau bằng một dòng trống."
                      : "Separate paragraphs with a blank line."
                  }
                  value={values[`${prefix}Body`]}
                  onChange={(value) => update(`${prefix}Body`, value)}
                  error={errors[`${prefix}Body`]}
                  rows={20}
                  footer={`${countParagraphs(values[`${prefix}Body`])} đoạn · ${values[`${prefix}Body`].length.toLocaleString("vi-VN")} ký tự`}
                />
              </div>
            );
          })}
        </div>

        {/* Cột cài đặt */}
        <aside className="space-y-6 lg:sticky lg:top-6">
          <section className="rounded-3xl border border-line bg-card p-5">
            <h2 className="text-xs font-bold tracking-[0.14em] text-muted uppercase">Trạng thái</h2>
            <label className="mt-4 flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                name="published"
                checked={values.published}
                onChange={(event) => {
                  setDirty(true);
                  setValues((current) => ({ ...current, published: event.target.checked }));
                }}
                className="peer sr-only"
              />
              <span
                aria-hidden
                className="relative mt-0.5 h-6 w-11 shrink-0 rounded-full bg-line transition-colors peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2 after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-card after:shadow after:transition-transform peer-checked:after:translate-x-5"
              />
              <span>
                <span className="block font-bold">{values.published ? "Xuất bản" : "Bản nháp"}</span>
                <span className="block text-sm text-muted">
                  {values.published ? "Bài hiện công khai trên blog." : "Chỉ bạn thấy trong trang quản trị."}
                </span>
              </span>
            </label>

            <button
              type="submit"
              disabled={pending || uploading}
              className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-primary px-6 font-bold text-on-primary hover:bg-primary-hover disabled:opacity-60"
            >
              {pending ? "Đang lưu…" : uploading ? "Đang upload ảnh…" : values.published ? "Lưu và xuất bản" : "Lưu nháp"}
            </button>
            <p className="mt-2 min-h-5 text-center text-xs text-muted">
              {dirty ? "Có thay đổi chưa lưu" : mode === "edit" ? "Chưa có thay đổi" : ""}
            </p>
          </section>

          <CoverField
            value={values.cover}
            onChange={(url) => update("cover", url)}
            onUploadingChange={setUploading}
            blobEnabled={blobEnabled}
            error={errors.cover}
          />

          <section className="space-y-5 rounded-3xl border border-line bg-card p-5">
            <h2 className="text-xs font-bold tracking-[0.14em] text-muted uppercase">Thông tin bài</h2>

            <div>
              <label htmlFor="slug" className="text-sm font-bold">
                Đường dẫn (slug)
              </label>
              <input
                id="slug"
                name="slug"
                value={values.slug}
                onChange={(event) => {
                  setSlugTouched(true);
                  update("slug", event.target.value);
                }}
                onBlur={() => setValues((current) => ({ ...current, slug: slugify(current.slug) }))}
                aria-invalid={errors.slug ? true : undefined}
                aria-describedby="slug-hint"
                placeholder="tu-tao-tu-tieu-de"
                className={`${inputBase} mt-2 h-11 text-sm ${errors.slug ? "border-primary" : "border-line"}`}
              />
              <p id="slug-hint" className="mt-1 truncate text-xs text-muted" title={`/vi/blog/${values.slug}`}>
                /vi/blog/<span className="font-semibold text-ink">{values.slug || "…"}</span>
              </p>
              {errors.slug ? <FieldError>{errors.slug}</FieldError> : null}
            </div>

            <div>
              <label htmlFor="date" className="text-sm font-bold">
                Ngày đăng
              </label>
              <input
                id="date"
                name="date"
                type="date"
                value={values.date}
                onChange={(event) => update("date", event.target.value)}
                aria-invalid={errors.date ? true : undefined}
                className={`${inputBase} mt-2 h-11 text-sm ${errors.date ? "border-primary" : "border-line"}`}
              />
              {errors.date ? <FieldError>{errors.date}</FieldError> : null}
            </div>

            <div>
              <label htmlFor="tags" className="text-sm font-bold">
                Thẻ
              </label>
              <input
                id="tags"
                name="tags"
                value={values.tags}
                onChange={(event) => update("tags", event.target.value)}
                placeholder="nextjs, backend"
                className={`${inputBase} mt-2 h-11 border-line text-sm`}
              />
              {tags.length > 0 ? (
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {tags.map((tag, index) => (
                    <li key={`${tag}-${index}`} className="rounded-full bg-container px-2.5 py-0.5 text-xs font-bold">
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-xs text-muted">Cách nhau bằng dấu phẩy.</p>
              )}
            </div>
          </section>
        </aside>
      </div>

      {/* Thanh lưu dính đáy màn hình trên mobile, vì cột cài đặt nằm dưới nội dung dài. */}
      <div className="sticky bottom-0 -mx-4 mt-6 flex items-center gap-3 border-t border-line bg-card/95 px-4 py-3 backdrop-blur lg:hidden">
        <span className="min-w-0 flex-1 truncate text-sm text-muted">
          {values.published ? "Xuất bản" : "Bản nháp"}
          {dirty ? " · chưa lưu" : ""}
        </span>
        <button
          type="submit"
          disabled={pending || uploading}
          className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 font-bold text-on-primary hover:bg-primary-hover disabled:opacity-60"
        >
          {pending ? "Đang lưu…" : uploading ? "Đang upload ảnh…" : values.published ? "Lưu và xuất bản" : "Lưu nháp"}
        </button>
      </div>
    </form>
  );
}

function FieldError({ children }: { children: React.ReactNode }) {
  return <p className="mt-1 text-sm font-semibold text-primary">{children}</p>;
}

function TextField({
  name,
  label,
  hint,
  value,
  onChange,
  error,
  max,
  rows,
  large,
  footer,
}: {
  name: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  max?: number;
  rows?: number;
  large?: boolean;
  footer?: string;
}) {
  const border = error ? "border-primary ring-1 ring-primary" : "border-line";
  const over = max !== undefined && value.length > max;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={name} className="font-bold">
          {label}
        </label>
        {max !== undefined ? (
          <span className={`text-xs tabular-nums ${over ? "font-bold text-primary" : "text-muted"}`}>
            {value.length}/{max}
          </span>
        ) : null}
      </div>
      {hint ? <p className="text-sm text-muted">{hint}</p> : null}
      {rows ? (
        <textarea
          id={name}
          name={name}
          rows={rows}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          className={`${inputBase} ${border} mt-2 resize-y py-3 leading-7`}
        />
      ) : (
        <input
          id={name}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          className={`${inputBase} ${border} mt-2 ${large ? "h-14 text-xl font-bold" : "h-12"}`}
        />
      )}
      {footer ? <p className="mt-1 text-right text-xs text-muted">{footer}</p> : null}
      {error ? <FieldError>{error}</FieldError> : null}
    </div>
  );
}
