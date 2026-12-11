import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { isAdmin } from "@/lib/admin-auth";
import "../globals.css";

// Root layout riêng cho /admin: nằm ngoài [locale] nên không qua middleware đa ngôn ngữ.
const nunito = Nunito({
  subsets: ["latin", "vietnamese"],
  variable: "--font-nunito",
  display: "swap",
});

// Trang quản trị luôn render theo từng request, không bao giờ tạo sẵn hay cache.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Quản trị",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const signedIn = await isAdmin();

  return (
    <html lang="vi" className={`${nunito.variable} h-full`}>
      <body className="min-h-full bg-paper font-sans text-ink antialiased">
        <header className="border-b border-line bg-card">
          <div className="mx-auto flex min-h-16 w-full max-w-[1100px] items-center gap-4 overflow-x-auto px-4 whitespace-nowrap sm:gap-6 sm:px-6">
            <Link href="/admin" className="font-extrabold">
              Quản trị
            </Link>
            {signedIn ? (
              <>
                <Link href="/admin" className="text-sm font-bold text-primary">
                  Bài viết
                </Link>
                <Link href="/admin/new" className="text-sm font-bold text-primary">
                  Viết bài mới
                </Link>
              </>
            ) : null}
            <div className="ml-auto flex items-center gap-4 text-sm">
              <a href="/vi/blog" target="_blank" rel="noreferrer" className="hidden font-bold text-muted hover:text-primary sm:inline">
                Xem blog ↗
              </a>
              {signedIn ? (
                <form action={logout}>
                  <button type="submit" className="font-bold text-muted hover:text-primary">
                    Đăng xuất
                  </button>
                </form>
              ) : null}
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1100px] px-4 py-8 sm:px-6 sm:py-10">{children}</main>
      </body>
    </html>
  );
}
