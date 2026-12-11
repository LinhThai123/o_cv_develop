import { ObjectId } from "mongodb";
import { notFound } from "next/navigation";
import { PostForm } from "@/components/admin/PostForm";
import { requireAdmin } from "@/lib/admin-auth";
import { getPostsCollection } from "@/lib/mongodb";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  if (!ObjectId.isValid(id)) notFound();

  const collection = await getPostsCollection();
  const post = await collection?.findOne({ _id: new ObjectId(id) });
  if (!post) notFound();

  const join = (body: string[] | undefined) => (body ?? []).join("\n\n");

  return (
    <div>
      <h1 className="text-3xl font-extrabold">Sửa bài viết</h1>
      <PostForm
        initial={{
          id,
          slug: post.slug,
          date: post.date,
          tags: post.tags.join(", "),
          published: post.published,
          viTitle: post.vi.title,
          viSummary: post.vi.summary,
          viBody: join(post.vi.body),
          enTitle: post.en?.title ?? "",
          enSummary: post.en?.summary ?? "",
          enBody: join(post.en?.body),
        }}
      />
    </div>
  );
}
