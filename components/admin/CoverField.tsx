"use client";

import { upload } from "@vercel/blob/client";
import { useRef, useState } from "react";
import { CoverImage } from "@/components/CoverImage";
import { COVER_MAX_BYTES, COVER_TYPES, isValidCoverUrl } from "@/lib/cover";
import { slugify } from "@/lib/slug";

const MAX_MB = COVER_MAX_BYTES / 1024 / 1024;

export function CoverField({
  value,
  onChange,
  onUploadingChange,
  blobEnabled,
  error,
}: {
  value: string;
  onChange: (url: string) => void;
  onUploadingChange: (uploading: boolean) => void;
  blobEnabled: boolean;
  error?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const uploading = progress !== null;

  // Lỗi từ server chỉ áp dụng cho giá trị lúc submit: sửa URL là ẩn lỗi đi (điều chỉnh state trong render).
  const [lastError, setLastError] = useState(error);
  const [errorValue, setErrorValue] = useState(value);
  if (error !== lastError) {
    setLastError(error);
    setErrorValue(value);
  }
  const serverError = error && value === errorValue ? error : undefined;
  const shownError = message ?? serverError;
  const previewable = value && isValidCoverUrl(value);

  async function send(file: File) {
    setMessage(null);
    if (!COVER_TYPES.includes(file.type)) {
      setMessage("Chỉ nhận ảnh JPG, PNG, WebP, AVIF hoặc GIF.");
      return;
    }
    if (file.size > COVER_MAX_BYTES) {
      setMessage(`Ảnh nặng ${(file.size / 1024 / 1024).toFixed(1)}MB, tối đa ${MAX_MB}MB.`);
      return;
    }

    const dot = file.name.lastIndexOf(".");
    const base = slugify(dot > 0 ? file.name.slice(0, dot) : file.name) || "cover";
    const ext = dot > 0 ? file.name.slice(dot + 1).toLowerCase().replace(/[^a-z0-9]/g, "") : "jpg";

    setProgress(0);
    onUploadingChange(true);
    try {
      const blob = await upload(`covers/${base}.${ext}`, file, {
        access: "public",
        handleUploadUrl: "/admin/upload",
        onUploadProgress: ({ percentage }) => setProgress(percentage),
      });
      onChange(blob.url);
    } catch (uploadError) {
      setMessage(uploadError instanceof Error ? uploadError.message : "Không upload được ảnh.");
    } finally {
      setProgress(null);
      onUploadingChange(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <section className="space-y-3 rounded-3xl border border-line bg-card p-5">
      <h2 className="text-xs font-bold tracking-[0.14em] text-muted uppercase">Ảnh bìa</h2>
      <input type="hidden" name="cover" value={value} />

      {previewable ? (
        <div className="space-y-2">
          <CoverImage src={value} sizes="280px" className="rounded-2xl border border-line" />
          <div className="flex gap-4 text-sm font-bold">
            {blobEnabled ? (
              <button
                type="button"
                disabled={uploading}
                onClick={() => inputRef.current?.click()}
                className="text-primary disabled:opacity-60"
              >
                Đổi ảnh
              </button>
            ) : null}
            <button
              type="button"
              disabled={uploading}
              onClick={() => {
                setMessage(null);
                onChange("");
              }}
              className="text-muted hover:text-primary disabled:opacity-60"
            >
              Gỡ ảnh
            </button>
          </div>
        </div>
      ) : blobEnabled ? (
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            const file = event.dataTransfer.files[0];
            if (file) void send(file);
          }}
          className={`flex aspect-[16/9] w-full flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed px-4 text-center transition-colors disabled:opacity-60 ${
            dragging ? "border-primary bg-container" : "border-line bg-paper hover:border-primary"
          }`}
        >
          <span className="font-bold text-primary">Chọn ảnh hoặc kéo thả vào đây</span>
          <span className="text-xs text-muted">JPG, PNG, WebP · tối đa {MAX_MB}MB · nên dùng tỉ lệ 16:9</span>
        </button>
      ) : null}

      {uploading ? (
        <div>
          <div className="h-2 overflow-hidden rounded-full bg-surface">
            <div className="h-full bg-primary transition-[width]" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-1 text-xs text-muted">Đang upload… {Math.round(progress ?? 0)}%</p>
        </div>
      ) : null}

      {blobEnabled ? (
        <input
          ref={inputRef}
          type="file"
          accept={COVER_TYPES.join(",")}
          className="sr-only"
          tabIndex={-1}
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void send(file);
          }}
        />
      ) : null}

      <div>
        <label htmlFor="cover-url" className="text-xs font-bold text-muted">
          {blobEnabled ? "Hoặc dán URL ảnh" : "URL ảnh"}
        </label>
        <input
          id="cover-url"
          type="url"
          inputMode="url"
          value={value}
          disabled={uploading}
          onChange={(event) => {
            setMessage(null);
            onChange(event.target.value.trim());
          }}
          placeholder="https://…"
          aria-invalid={shownError ? true : undefined}
          className={`mt-1 h-10 w-full rounded-xl border bg-paper px-3 text-sm outline-none focus:border-primary focus:bg-card ${
            shownError ? "border-primary ring-1 ring-primary" : "border-line"
          }`}
        />
        {!blobEnabled ? (
          <p className="mt-1 text-xs text-muted">Kết nối Vercel Blob để upload ảnh trực tiếp từ máy.</p>
        ) : null}
      </div>

      {shownError ? <p className="text-sm font-semibold text-primary">{shownError}</p> : null}
    </section>
  );
}
