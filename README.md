# O_CV: Portfolio / CV Nguyễn Văn Linh

Next.js 16 (App Router) + next-intl (vi/en) + Tailwind CSS 4. Form liên hệ lưu tin vào **Supabase** và gửi email qua **Resend**. Deploy trên **Vercel**.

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
| `SUPABASE_URL` | Có | Project URL của Supabase |
| `SUPABASE_SECRET_KEY` | Có | Secret key (chỉ dùng ở server) |

Thiếu Supabase thì form chỉ gửi email; thiếu cả hai thì form báo chưa cấu hình.

## Database

Chạy [`supabase/schema.sql`](supabase/schema.sql) trong Supabase SQL Editor để tạo bảng `contact_messages`.

## Cấu trúc

- `app/[locale]/`: các trang (vi/en)
- `app/actions/contact.ts`: server action của form liên hệ
- `content/`: nội dung tĩnh (CV, dự án, blog…)
- `messages/`: chuỗi giao diện i18n
- `lib/`: SEO, mail, Supabase client
- `proxy.ts`: middleware chuyển hướng ngôn ngữ của next-intl
