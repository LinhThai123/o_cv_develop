# O_CV: Portfolio / CV Nguyễn Văn Linh

Next.js 16 (App Router) + next-intl (vi/en) + Tailwind CSS 4. Form liên hệ lưu tin vào **MongoDB Atlas** và gửi email qua **Resend**. Deploy trên **Vercel**.

## Chạy local

```bash
npm install
cp .env.example .env.local   # điền các biến
npm run dev                  # http://localhost:3000
```

## Biến môi trường

| Biến | Bắt buộc | Mô tả |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Nên có | Domain production, dùng cho canonical/sitemap. Đổi xong phải build lại. |
| `RESEND_API_KEY` | Có | API key Resend |
| `CONTACT_TO` | Có | Email nhận tin liên hệ |
| `CONTACT_FROM` | Có | Người gửi, ví dụ `Portfolio <onboarding@resend.dev>` |
| `MONGODB_URI` | Có | Connection string MongoDB Atlas (Node.js driver) |
| `MONGODB_DB` | Không | Tên database, mặc định `devprofile` |
| `ADMIN_PASSWORD` | Có | Mật khẩu đăng nhập `/admin` |
| `BLOB_READ_WRITE_TOKEN` | Không | Token Vercel Blob để upload ảnh bìa; thiếu thì chỉ dán được URL ảnh |
| `ADMIN_SESSION_SECRET` | Có | Chuỗi ngẫu nhiên ≥ 32 ký tự để ký cookie phiên. Đổi giá trị này sẽ đăng xuất mọi phiên. |

Thiếu MongoDB thì form chỉ gửi email; thiếu cả hai thì form báo chưa cấu hình.

## Database

MongoDB Atlas, database `devprofile` (collection và index tự tạo khi dùng lần đầu):

- `posts`: bài blog (vi bắt buộc, en tuỳ chọn, nháp/xuất bản, ảnh bìa `cover`), slug unique.
- `contact_messages`: tin từ form liên hệ.
- `admin_login_failures`: đếm lần đăng nhập sai để chặn dò mật khẩu (5 lần / 15 phút / IP).
Trên Atlas phải mở **Network Access** cho `0.0.0.0/0`, vì Vercel không có IP cố định.

## Quản trị blog

Vào `/admin`, đăng nhập bằng `ADMIN_PASSWORD`. Tạo, sửa, xoá bài; bỏ chọn "Xuất bản" để lưu nháp. Ảnh bìa: upload thẳng lên Vercel Blob (route `/admin/upload` cấp token, tối đa 8MB) hoặc dán URL; ảnh cũ trên Blob được xoá khi đổi ảnh hoặc xoá bài. Nội dung: mỗi đoạn văn cách nhau một dòng trống.
Trang blog, CV và sitemap là trang tĩnh, được làm mới ngay khi lưu bài (`revalidatePath`) và tự làm mới mỗi giờ.

## Cấu trúc

- `app/[locale]/`: các trang (vi/en)
- `app/actions/contact.ts`: server action của form liên hệ
- `app/admin/`: trang quản trị (layout riêng, ngoài phần đa ngôn ngữ), `actions.ts` chứa login/savePost/deletePost
- `lib/posts.ts`: đọc bài đã xuất bản cho trang công khai; `lib/admin-auth.ts`: phiên đăng nhập admin
- `content/`: nội dung tĩnh (CV, dự án, dịch vụ, chính sách…); blog nằm trong MongoDB
- `messages/`: chuỗi giao diện i18n
- `lib/`: SEO, mail, MongoDB client
- `proxy.ts`: middleware chuyển hướng ngôn ngữ của next-intl
