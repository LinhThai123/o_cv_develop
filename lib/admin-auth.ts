import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Server-only. Phiên đăng nhập admin = cookie httpOnly "<hết hạn>.<chữ ký HMAC>".
// Không lưu phiên trong DB: đổi ADMIN_SESSION_SECRET là đăng xuất mọi phiên.

const COOKIE = "admin_session";
const MAX_AGE_SECONDS = 7 * 24 * 60 * 60;

function getSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET;
  return secret && secret.length >= 32 ? secret : null;
}

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && getSecret());
}

/**
 * Mô tả vì sao cấu hình admin chưa dùng được, để hiện trên trang đăng nhập.
 * Chỉ nêu tên biến và độ dài, không bao giờ để lộ giá trị.
 */
export function adminConfigProblem(): string | null {
  const problems: string[] = [];
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!password) problems.push("thiếu biến ADMIN_PASSWORD");
  if (!secret) {
    problems.push("thiếu biến ADMIN_SESSION_SECRET");
  } else if (secret.length < 32) {
    problems.push(`ADMIN_SESSION_SECRET chỉ có ${secret.length} ký tự (cần ≥ 32)`);
  }
  for (const [name, value] of [
    ["ADMIN_PASSWORD", password],
    ["ADMIN_SESSION_SECRET", secret],
  ] as const) {
    if (value && (value !== value.trim() || /^["']|["']$/.test(value))) {
      problems.push(`${name} có khoảng trắng hoặc dấu nháy ở đầu/cuối`);
    }
  }

  if (problems.length === 0) return null;

  const env = process.env.VERCEL_ENV ? ` Môi trường Vercel hiện tại: ${process.env.VERCEL_ENV}.` : "";
  return `Cấu hình admin chưa đúng: ${problems.join("; ")}.${env}`;
}

function sign(value: string, secret: string): string {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  // So sánh trên HMAC để độ dài luôn bằng nhau và thời gian so sánh không lộ thông tin.
  const key = "compare";
  const ha = createHmac("sha256", key).update(a).digest();
  const hb = createHmac("sha256", key).update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function checkPassword(input: string): boolean {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || !getSecret()) return false;
  return safeEqual(input, password);
}

export async function createSession(): Promise<void> {
  const secret = getSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not configured");

  const expires = Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS;
  const value = `${expires}.${sign(String(expires), secret)}`;

  (await cookies()).set(COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function destroySession(): Promise<void> {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isAdmin(): Promise<boolean> {
  // Đọc cookie trước mọi kiểm tra khác: việc này luôn đánh dấu trang là động,
  // để trang admin không bị tạo sẵn và cache trên CDN khi build thiếu biến môi trường.
  const value = (await cookies()).get(COOKIE)?.value;

  const secret = getSecret();
  if (!secret || !process.env.ADMIN_PASSWORD) return false;

  if (!value) return false;

  const [expires, signature] = value.split(".");
  if (!expires || !signature) return false;
  if (!safeEqual(signature, sign(expires, secret))) return false;

  return Number(expires) > Math.floor(Date.now() / 1000);
}

/** Gọi ở đầu mọi trang và server action của admin. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }
}
