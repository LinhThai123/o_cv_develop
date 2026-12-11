"use server";

import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  checkPassword,
  createSession,
  destroySession,
  isAdminConfigured,
  requireAdmin,
} from "@/lib/admin-auth";
import { getDb, getPostsCollection, type PostTranslation } from "@/lib/mongodb";

/* ---------------------------------- Đăng nhập ---------------------------------- */

export type LoginState = { error?: string };

const LOGIN_WINDOW_MINUTES = 15;
const LOGIN_MAX_FAILURES = 5;

async function clientIp(): Promise<string> {
  const list = (await headers()).get("x-forwarded-for") ?? "";
  return list.split(",")[0]?.trim() || "unknown";
}

export async function login(_previous: LoginState, formData: FormData): Promise<LoginState> {
  if (!isAdminConfigured()) {
    return { error: "Chưa cấu hình ADMIN_PASSWORD và ADMIN_SESSION_SECRET (tối thiểu 32 ký tự)." };
  }

  const ip = await clientIp();
  const since = new Date(Date.now() - LOGIN_WINDOW_MINUTES * 60_000);
  const attempts = (await getDb().catch(() => null))?.collection<{ ip: string; at: Date }>(
    "admin_login_failures",
  );

  if (attempts) {
    const failures = await attempts.countDocuments({ ip, at: { $gte: since } }).catch(() => 0);
    if (failures >= LOGIN_MAX_FAILURES) {
      return { error: `Sai mật khẩu quá nhiều lần. Thử lại sau ${LOGIN_WINDOW_MINUTES} phút.` };
    }
  }

  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) {
    await attempts?.insertOne({ ip, at: new Date() }).catch(() => undefined);
    return { error: "Mật khẩu không đúng." };
  }

  await attempts?.deleteMany({ ip }).catch(() => undefined);
  await createSession();
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}

/* ---------------------------------- Bài viết ---------------------------------- */

export type PostField =
  | "slug"
  | "date"
  | "viTitle"
  | "viSummary"
  | "viBody"
  | "enTitle"
  | "enSummary"
  | "enBody";

export type PostFormState = {
  error?: string;
  fieldErrors?: Partial<Record<PostField, string>>;
};

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Đoạn văn cách nhau bằng một dòng trống. */
function toParagraphs(text: string): string[] {
  return text
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function text(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "").trim();
}

/** Làm mới mọi trang công khai (blog, CV, sitemap) ngay sau khi dữ liệu bài viết đổi. */
function refreshPublicPages() {
  revalidatePath("/[locale]", "layout");
  revalidatePath("/sitemap.xml");
}

export async function savePost(_previous: PostFormState, formData: FormData): Promise<PostFormState> {
  await requireAdmin();

  const id = text(formData, "id");
  const viTitle = text(formData, "viTitle");
  const viSummary = text(formData, "viSummary");
  const viBody = text(formData, "viBody");
  const enTitle = text(formData, "enTitle");
  const enSummary = text(formData, "enSummary");
  const enBody = text(formData, "enBody");
  const slug = text(formData, "slug") || slugify(viTitle);
  const date = text(formData, "date");
  const tags = text(formData, "tags")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 10);
  const published = formData.get("published") === "on";

  const fieldErrors: NonNullable<PostFormState["fieldErrors"]> = {};
  if (!SLUG_PATTERN.test(slug) || slug.length > 80) {
    fieldErrors.slug = "Chỉ dùng chữ thường không dấu, số và dấu gạch ngang (tối đa 80 ký tự).";
  }
  if (!DATE_PATTERN.test(date) || Number.isNaN(Date.parse(date))) {
    fieldErrors.date = "Chọn ngày đăng.";
  }
  if (!viTitle || viTitle.length > 200) fieldErrors.viTitle = "Nhập tiêu đề (tối đa 200 ký tự).";
  if (!viSummary || viSummary.length > 500) fieldErrors.viSummary = "Nhập tóm tắt (tối đa 500 ký tự).";
  if (!viBody || viBody.length > 50_000) fieldErrors.viBody = "Nhập nội dung (tối đa 50.000 ký tự).";

  const hasEnglish = Boolean(enTitle || enSummary || enBody);
  if (hasEnglish) {
    if (!enTitle || enTitle.length > 200) fieldErrors.enTitle = "Nhập title (tối đa 200 ký tự), hoặc để trống cả phần tiếng Anh.";
    if (!enSummary || enSummary.length > 500) fieldErrors.enSummary = "Nhập summary (tối đa 500 ký tự).";
    if (!enBody || enBody.length > 50_000) fieldErrors.enBody = "Nhập nội dung (tối đa 50.000 ký tự).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors };
  }

  const vi: PostTranslation = { title: viTitle, summary: viSummary, body: toParagraphs(viBody) };
  const en: PostTranslation | null = hasEnglish
    ? { title: enTitle, summary: enSummary, body: toParagraphs(enBody) }
    : null;

  const posts = await getPostsCollection();
  if (!posts) return { error: "Chưa cấu hình MONGODB_URI." };

  const now = new Date();
  try {
    if (id) {
      if (!ObjectId.isValid(id)) return { error: "Bài viết không tồn tại." };
      const result = await posts.updateOne(
        { _id: new ObjectId(id) },
        { $set: { slug, date, tags, published, vi, en, updatedAt: now } },
      );
      if (result.matchedCount === 0) return { error: "Bài viết không tồn tại hoặc đã bị xoá." };
    } else {
      await posts.insertOne({ slug, date, tags, published, vi, en, createdAt: now, updatedAt: now });
    }
  } catch (error) {
    if ((error as { code?: number }).code === 11000) {
      return { fieldErrors: { slug: "Slug này đã được dùng cho bài khác." } };
    }
    console.error("[admin] savePost failed:", error);
    return { error: "Không lưu được bài viết. Thử lại sau." };
  }

  refreshPublicPages();
  redirect("/admin?saved=1");
}

export async function deletePost(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = text(formData, "id");
  const posts = await getPostsCollection();
  if (posts && ObjectId.isValid(id)) {
    await posts.deleteOne({ _id: new ObjectId(id) });
    refreshPublicPages();
  }

  redirect("/admin?deleted=1");
}
