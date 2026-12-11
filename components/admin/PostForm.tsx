"use client";

import { useActionState, useState } from "react";
import { savePost, type PostField, type PostFormState } from "@/app/admin/actions";

type Values = {
  id?: string;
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

const empty: Values = {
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

const inputClass =
  "mt-2 w-full rounded-2xl border border-line bg-card px-3 outline-none focus:border-primary";

export function PostForm({ initial }: { initial: Partial<Values> }) {
  // State có kiểm soát: React 19 tự reset form sau khi submit, nên giữ giá trị ở đây để không mất bài khi có lỗi.
  const [values, setValues] = useState<Values>({ ...empty, ...initial });
  const [state, action, pending] = useActionState<PostFormState, FormData>(savePost, {});
  const errors = state.fieldErrors ?? {};

  const set = <K extends keyof Values>(key: K, value: Values[K]) =>
    setValues((current) => ({ ...current, [key]: value }));

  const field = (name: PostField, label: string, hint?: string, multiline?: number) => (
    <div>
      <label htmlFor={name} className="font-bold">
        {label}
      </label>
      {hint ? <p className="text-sm text-muted">{hint}</p> : null}
      {multiline ? (
        <textarea
          id={name}
          name={name}
          rows={multiline}
          value={values[name]}
          onChange={(event) => set(name, event.target.value)}
          aria-invalid={errors[name] ? true : undefined}
          className={`${inputClass} py-3 leading-7`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={name === "date" ? "date" : "text"}
          value={values[name]}
          onChange={(event) => set(name, event.target.value)}
          aria-invalid={errors[name] ? true : undefined}
          className={`${inputClass} h-12`}
        />
      )}
      {errors[name] ? <p className="mt-1 text-sm font-semibold text-primary">{errors[name]}</p> : null}
    </div>
  );

  return (
    <form action={action} className="mt-8 space-y-8">
      {values.id ? <input type="hidden" name="id" value={values.id} /> : null}

      <section className="grid gap-5 rounded-3xl border border-line bg-card p-6 md:grid-cols-3">
        {field("slug", "Slug (đường dẫn)", "Để trống sẽ tự tạo từ tiêu đề tiếng Việt.")}
        {field("date", "Ngày đăng")}
        <div>
          <label htmlFor="tags" className="font-bold">
            Thẻ
          </label>
          <p className="text-sm text-muted">Cách nhau bằng dấu phẩy.</p>
          <input
            id="tags"
            name="tags"
            value={values.tags}
            onChange={(event) => set("tags", event.target.value)}
            className={`${inputClass} h-12`}
          />
        </div>
        <label className="flex items-center gap-3 font-bold md:col-span-3">
          <input
            type="checkbox"
            name="published"
            checked={values.published}
            onChange={(event) => set("published", event.target.checked)}
            className="h-5 w-5 accent-primary"
          />
          Xuất bản (bỏ chọn để lưu nháp, bài nháp không hiện trên site)
        </label>
      </section>

      <section className="space-y-5 rounded-3xl border border-line bg-card p-6">
        <h2 className="text-xl font-extrabold">Tiếng Việt</h2>
        {field("viTitle", "Tiêu đề")}
        {field("viSummary", "Tóm tắt", "Hiện ở danh sách blog và mô tả SEO.", 2)}
        {field("viBody", "Nội dung", "Mỗi đoạn văn cách nhau bằng một dòng trống.", 16)}
      </section>

      <section className="space-y-5 rounded-3xl border border-line bg-card p-6">
        <h2 className="text-xl font-extrabold">English (không bắt buộc)</h2>
        <p className="text-sm text-muted">Để trống cả phần này thì bài chỉ hiện ở trang tiếng Việt.</p>
        {field("enTitle", "Title")}
        {field("enSummary", "Summary", undefined, 2)}
        {field("enBody", "Body", "Separate paragraphs with a blank line.", 16)}
      </section>

      {state.error ? (
        <p role="alert" className="rounded-2xl bg-container px-4 py-3">
          {state.error}
        </p>
      ) : null}
      {Object.keys(errors).length > 0 ? (
        <p role="alert" className="rounded-2xl bg-container px-4 py-3">
          Kiểm tra lại các trường được đánh dấu.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 font-bold text-on-primary hover:bg-primary-hover disabled:opacity-60"
      >
        {pending ? "Đang lưu…" : "Lưu bài viết"}
      </button>
    </form>
  );
}
