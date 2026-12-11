import { PostForm } from "@/components/admin/PostForm";
import { requireAdmin } from "@/lib/admin-auth";

export default async function NewPostPage() {
  await requireAdmin();
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div>
      <h1 className="text-3xl font-extrabold">Viết bài mới</h1>
      <PostForm initial={{ date: today, published: false }} />
    </div>
  );
}
