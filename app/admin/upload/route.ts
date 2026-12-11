import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { COVER_MAX_BYTES, COVER_TYPES } from "@/lib/cover";

// Trình duyệt gọi route này để xin token ngắn hạn, rồi upload ảnh thẳng lên Vercel Blob
// (không đi qua server nên không bị giới hạn 1MB của server action / 4.5MB của Vercel).
// Nằm dưới /admin để cookie phiên đăng nhập (path=/admin) được gửi kèm.
export async function POST(request: Request): Promise<NextResponse> {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Phiên đăng nhập đã hết hạn. Đăng nhập lại." }, { status: 401 });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: "Chưa kết nối Vercel Blob (thiếu BLOB_READ_WRITE_TOKEN)." }, { status: 503 });
  }

  const body = (await request.json()) as HandleUploadBody;

  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!(await isAdmin())) throw new Error("Phiên đăng nhập đã hết hạn. Đăng nhập lại.");
        if (!pathname.startsWith("covers/")) throw new Error("Đường dẫn upload không hợp lệ.");
        return {
          allowedContentTypes: COVER_TYPES,
          maximumSizeInBytes: COVER_MAX_BYTES,
          addRandomSuffix: true,
        };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không upload được ảnh." },
      { status: 400 },
    );
  }
}
