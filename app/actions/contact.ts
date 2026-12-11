"use server";

import { sendContactEmail } from "@/lib/mail";
import { getSupabase } from "@/lib/supabase";

export type ContactField = "name" | "email" | "message";
export type FieldCode = "required" | "email_invalid" | "message_short";
export type FormCode = "mail_not_configured" | "mail_failed" | "rate_limited";

export type ContactState = {
  ok: boolean;
  error?: FormCode;
  fieldErrors?: Partial<Record<ContactField, FieldCode>>;
};

const RATE_WINDOW_MINUTES = 10;
const RATE_MAX_MESSAGES = 3;

export async function submitContact(
  // useActionState truyền state trước vào tham số đầu; action này không cần dùng nó.
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const honeypot = String(formData.get("company") ?? "").trim();

  const fieldErrors: NonNullable<ContactState["fieldErrors"]> = {};

  if (!name || name.length > 80) fieldErrors.name = "required";
  if (!email) fieldErrors.email = "required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    fieldErrors.email = "email_invalid";
  }
  if (!message) fieldErrors.message = "required";
  else if (message.length < 10 || message.length > 4000) {
    fieldErrors.message = "message_short";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  if (honeypot) {
    return { ok: true };
  }

  // 1. Lưu vào Supabase trước để tin không bị mất nếu gửi mail lỗi.
  const db = getSupabase();
  let savedId: number | null = null;

  if (db) {
    const since = new Date(Date.now() - RATE_WINDOW_MINUTES * 60_000).toISOString();
    const { count } = await db
      .from("contact_messages")
      .select("id", { count: "exact", head: true })
      .eq("email", email)
      .gte("created_at", since);

    if ((count ?? 0) >= RATE_MAX_MESSAGES) {
      return { ok: false, error: "rate_limited" };
    }

    const { data, error } = await db
      .from("contact_messages")
      .insert({ name, email, message })
      .select("id")
      .single();

    if (error) {
      console.error("[contact] Supabase insert failed:", error.message);
    } else {
      savedId = data.id;
    }
  }

  // 2. Gửi email thông báo.
  const sent = await sendContactEmail({ name, email, message });

  if (sent.ok && db && savedId !== null) {
    await db.from("contact_messages").update({ mail_sent: true }).eq("id", savedId);
  }

  // Đã lưu được vào DB thì coi như thành công, kể cả khi mail lỗi.
  if (sent.ok || savedId !== null) {
    return { ok: true };
  }

  return { ok: false, error: sent.error };
}
