import Image from "next/image";
import { isBlobUrl } from "@/lib/cover";

/** Ảnh bìa tỉ lệ 16:9. Ảnh trên Vercel Blob được tối ưu; URL ngoài hiển thị nguyên bản. */
export function CoverImage({
  src,
  sizes,
  preload,
  className = "",
}: {
  src: string;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative aspect-[16/9] overflow-hidden bg-surface ${className}`}>
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        preload={preload}
        unoptimized={!isBlobUrl(src)}
        className="object-cover"
      />
    </div>
  );
}
