"use client";

import { deletePost } from "@/app/admin/actions";

export function DeletePostButton({ id, title }: { id: string; title: string }) {
  return (
    <form
      action={deletePost}
      onSubmit={(event) => {
        if (!window.confirm(`Xoá bài "${title}"? Không thể hoàn tác.`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="font-bold text-muted hover:text-primary">
        Xoá
      </button>
    </form>
  );
}
