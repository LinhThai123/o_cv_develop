import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { isAdmin } from "@/lib/admin-auth";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-3xl font-extrabold">Đăng nhập</h1>
      <p className="mt-2 text-muted">Khu vực quản trị bài viết.</p>
      <LoginForm />
    </div>
  );
}
