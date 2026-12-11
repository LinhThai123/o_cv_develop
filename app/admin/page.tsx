import Link from "next/link";
import { DeletePostButton } from "@/components/admin/DeletePostButton";
import { CoverImage } from "@/components/CoverImage";
import { requireAdmin } from "@/lib/admin-auth";
import { getPostsCollection } from "@/lib/mongodb";

export default async function AdminPostsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  await requireAdmin();
  const { saved, deleted } = await searchParams;

  const collection = await getPostsCollection();
  const posts = collection
    ? await collection.find({}).sort({ date: -1, createdAt: -1 }).toArray()
    : [];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">Bài viết</h1>
          <p className="mt-1 text-muted">{posts.length} bài</p>
        </div>
        <Link
          href="/admin/new"
          className="inline-flex h-11 items-center rounded-full bg-primary px-5 font-bold text-on-primary hover:bg-primary-hover"
        >
          Viết bài mới
        </Link>
      </div>

      {!collection ? (
        <p className="mt-6 rounded-2xl bg-container px-4 py-3">Chưa cấu hình MONGODB_URI.</p>
      ) : null}
      {saved ? (
        <p role="status" className="mt-6 rounded-2xl bg-stat px-4 py-3 text-stat-ink">
          Đã lưu. Trang blog đã được cập nhật.
        </p>
      ) : null}
      {deleted ? (
        <p role="status" className="mt-6 rounded-2xl bg-stat px-4 py-3 text-stat-ink">
          Đã xoá bài viết.
        </p>
      ) : null}

      {posts.length === 0 ? (
        <p className="mt-10 text-muted">Chưa có bài viết nào.</p>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th className="px-4 py-3 font-bold">Tiêu đề</th>
                <th className="px-4 py-3 font-bold">Ngày</th>
                <th className="px-4 py-3 font-bold">Ngôn ngữ</th>
                <th className="px-4 py-3 font-bold">Trạng thái</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => {
                const id = post._id.toString();
                return (
                  <tr key={id} className="border-b border-line last:border-0">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {post.cover ? (
                          <CoverImage src={post.cover} sizes="80px" className="w-20 shrink-0 rounded-lg border border-line" />
                        ) : (
                          <div className="aspect-[16/9] w-20 shrink-0 rounded-lg border border-dashed border-line" aria-hidden />
                        )}
                        <div className="min-w-0">
                          <Link href={`/admin/${id}`} className="font-bold hover:text-primary">
                            {post.vi.title}
                          </Link>
                          <p className="text-xs text-muted">/{post.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">{post.date}</td>
                    <td className="px-4 py-3">{post.en ? "VI, EN" : "VI"}</td>
                    <td className="px-4 py-3">
                      {post.published ? (
                        <span className="rounded-full bg-stat px-3 py-1 text-xs font-bold text-stat-ink">Đã đăng</span>
                      ) : (
                        <span className="rounded-full bg-surface px-3 py-1 text-xs font-bold text-muted">Nháp</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-4 whitespace-nowrap">
                        {post.published ? (
                          <a
                            href={`/vi/blog/${post.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="font-bold text-muted hover:text-primary"
                          >
                            Xem
                          </a>
                        ) : null}
                        <Link href={`/admin/${id}`} className="font-bold text-primary">
                          Sửa
                        </Link>
                        <DeletePostButton id={id} title={post.vi.title} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
