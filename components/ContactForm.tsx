"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { submitContact, type ContactField, type ContactState } from "@/app/actions/contact";

const initial: ContactState = { ok: false };

export function ContactForm() {
  const t = useTranslations("contactForm");
  const [state, action, pending] = useActionState(submitContact, initial);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  return (
    <form action={action} className="mt-8 max-w-xl space-y-5" noValidate>
      <p className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="company">{t("company")}</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </p>
      <Field
        id="name"
        name="name"
        label={t("name")}
        value={name}
        onChange={setName}
        error={state.fieldErrors?.name ? t(state.fieldErrors.name) : undefined}
        autoComplete="name"
      />
      <Field
        id="email"
        name="email"
        type="email"
        label={t("email")}
        value={email}
        onChange={setEmail}
        error={state.fieldErrors?.email ? t(state.fieldErrors.email) : undefined}
        autoComplete="email"
      />
      <div>
        <label htmlFor="message" className="font-bold">
          {t("message")}
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={6}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          aria-invalid={state.fieldErrors?.message ? true : undefined}
          aria-describedby={state.fieldErrors?.message ? "message-error" : undefined}
          className="mt-2 w-full rounded-2xl border border-line bg-card px-3 py-3 outline-none focus:border-primary"
        />
        {state.fieldErrors?.message ? (
          <p id="message-error" className="mt-1 text-sm font-semibold text-primary">
            {t(state.fieldErrors.message)}
          </p>
        ) : null}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 font-bold text-on-primary hover:bg-primary-hover disabled:opacity-60"
      >
        {pending ? t("sending") : t("submit")}
      </button>
      {state.ok ? (
        <p role="status" className="rounded-2xl bg-stat px-4 py-3 text-stat-ink">
          {t("success")}
        </p>
      ) : null}
      {state.error ? (
        <p role="alert" className="rounded-2xl bg-container px-4 py-3 text-ink">
          {t(state.error)}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  id,
  name,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
}: {
  id: ContactField;
  name: ContactField;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-bold">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required
        maxLength={name === "email" ? 120 : 80}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-2 h-12 w-full rounded-2xl border border-line bg-card px-3 outline-none focus:border-primary"
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-primary">
          {error}
        </p>
      ) : null}
    </div>
  );
}
