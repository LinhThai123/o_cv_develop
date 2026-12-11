type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

export async function sendContactEmail(
  input: ContactMessage,
): Promise<{ ok: true } | { ok: false; error: "mail_not_configured" | "mail_failed" }> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;

  if (!key || !to || !from) {
    return { ok: false, error: "mail_not_configured" };
  }

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: input.email,
      subject: `Liên hệ từ ${input.name}`,
      text: `${input.name} <${input.email}>\n\n${input.message}`,
    }),
    });
  } catch {
    return { ok: false, error: "mail_failed" };
  }

  if (!response.ok) {
    return { ok: false, error: "mail_failed" };
  }

  return { ok: true };
}
