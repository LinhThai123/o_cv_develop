"use server";

import { sendContactEmail } from "@/lib/mail";
import { getContactMessages } from "@/lib/mongodb";
import type { ObjectId } from "mongodb";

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

  // 1. Lưu vào MongoDB trước để tin không bị mất nếu gửi mail lỗi.
  let collection: Awaited<ReturnType<typeof getContactMessages>> = null;
  let savedId: ObjectId | null = null;

  try {
    collection = await getContactMessages();
    if (collection) {
      const since = new Date(Date.now() - RATE_WINDOW_MINUTES * 60_000);
      const recent = await collection.countDocuments({ email, createdAt: { $gte: since } });
      if (recent >= RATE_MAX_MESSAGES) {
        return { ok: false, error: "rate_limited" };
      }

      const result = await collection.insertOne({
        name,
        email,
        message,
        mailSent: false,
        createdAt: new Date(),
      });
      savedId = result.insertedId;
    }
  } catch (error) {
    console.error("[contact] MongoDB error:", error);
  }

  // 2. Gửi email thông báo.
  const sent = await sendContactEmail({ name, email, message });

  if (sent.ok && collection && savedId) {
    await collection
      .updateOne({ _id: savedId }, { $set: { mailSent: true } })
      .catch((error) => console.error("[contact] MongoDB update failed:", error));
  }

  // Đã lưu được vào DB thì coi như thành công, kể cả khi mail lỗi.
  if (sent.ok || savedId) {
    return { ok: true };
  }

  return { ok: false, error: sent.error };
}
