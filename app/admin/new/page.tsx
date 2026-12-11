import { PostForm } from "@/components/admin/PostForm";
import { requireAdmin } from "@/lib/admin-auth";
import { todayInVietnam } from "@/lib/slug";

export default async function NewPostPage() {
  await requireAdmin();

  return <PostForm
      mode="create"
      blobEnabled={Boolean(process.env.BLOB_READ_WRITE_TOKEN)}
      initial={{ date: todayInVietnam(), published: false }}
    />;
}
