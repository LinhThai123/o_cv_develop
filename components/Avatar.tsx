import Image from "next/image";
import avatar from "@/content/avatar.jpg";

/**
 * Ảnh đại diện tròn. Ảnh gốc là ảnh dọc, nên canh khung lệch lên trên
 * (object-position 10%) để giữ trọn khuôn mặt và vai.
 */
export function Avatar({
  size,
  alt = "",
  preload,
  className = "",
}: {
  /** Kích thước hiển thị lớn nhất (px), dùng để Next chọn ảnh vừa đủ nét. */
  size: number;
  alt?: string;
  preload?: boolean;
  className?: string;
}) {
  return (
    <span className={`relative block overflow-hidden rounded-full bg-container ${className}`}>
      <Image
        src={avatar}
        alt={alt}
        fill
        sizes={`${size}px`}
        placeholder="blur"
        preload={preload}
        className="object-cover object-[50%_10%]"
      />
    </span>
  );
}
