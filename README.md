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

Thiếu MongoDB thì form chỉ gửi email; thiếu cả hai thì form báo chưa cấu hình.

## Database

MongoDB Atlas, database `devprofile`, collection `contact_messages` (tự tạo khi có tin đầu tiên, index `{ email, createdAt }` được tạo tự động).
Trên Atlas phải mở **Network Access** cho `0.0.0.0/0`, vì Vercel không có IP cố định.

## Cấu trúc

- `app/[locale]/`: các trang (vi/en)
- `app/actions/contact.ts`: server action của form liên hệ
- `content/`: nội dung tĩnh (CV, dự án, blog…)
- `messages/`: chuỗi giao diện i18n
- `lib/`: SEO, mail, MongoDB client
- `proxy.ts`: middleware chuyển hướng ngôn ngữ của next-intl
