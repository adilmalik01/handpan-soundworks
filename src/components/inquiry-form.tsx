"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import { ui } from "@/content/ui";

export function InquiryForm({ locale, id }: { locale: Locale; id: string }) {
  const form = ui.form;
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const entry = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      company: String(data.get("company") || ""),
      model: String(data.get("model") || ""),
      message: String(data.get("message") || ""),
      at: new Date().toISOString(),
    };
    setPending(true);
    window.setTimeout(() => {
      const key = "hs-enquiries";
      const current = JSON.parse(localStorage.getItem(key) || "[]") as unknown[];
      localStorage.setItem(key, JSON.stringify([entry, ...current].slice(0, 20)));
      setPending(false);
      setSent(true);
    }, 450);
  }

  if (sent) {
    return (
      <p className="rounded-2xl border border-amber/40 bg-amber/10 px-5 py-6 text-[15px] leading-7 text-ink" role="status">
        {form.success[locale]}
      </p>
    );
  }

  const field =
    "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none transition focus:border-amber";

  return (
    <form id={id} onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-medium text-ink">
        {form.name[locale]}
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        {form.email[locale]}
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        {form.phone[locale]}
        <input name="phone" type="tel" required autoComplete="tel" className={field} />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        {form.company[locale]}
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink sm:col-span-2">
        {form.model[locale]}
        <select name="model" required className={field} defaultValue="">
          <option value="" disabled>
            {form.model[locale]}
          </option>
          {form.models.map((item) => (
            <option key={item.en} value={item.en}>
              {item[locale]}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink sm:col-span-2">
        {form.message[locale]}
        <textarea name="message" required rows={5} className={field} />
      </label>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center justify-center rounded-md bg-amber px-6 text-[15px] font-semibold text-white transition hover:bg-amber-deep disabled:opacity-60"
        >
          {pending ? form.sending[locale] : form.submit[locale]}
        </button>
      </div>
    </form>
  );
}
