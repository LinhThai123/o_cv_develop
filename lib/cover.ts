/** Dùng chung cho server và client: kiểm tra URL ảnh bìa. */

const BLOB_HOST_SUFFIX = ".public.blob.vercel-storage.com";

export function isBlobUrl(url: string): boolean {
  try {
    return new URL(url).hostname.endsWith(BLOB_HOST_SUFFIX);
  } catch {
    return false;
  }
}

/** Chỉ nhận URL https (hoặc http khi chạy local) dài tối đa 1000 ký tự. */
export function isValidCoverUrl(url: string): boolean {
  if (url.length > 1000) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export const COVER_MAX_BYTES = 8 * 1024 * 1024;
export const COVER_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];
