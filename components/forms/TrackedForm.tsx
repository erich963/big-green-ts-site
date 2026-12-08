"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { sendLeadToCrm } from "@/lib/crm";

export type LeadFormType = "quote" | "event" | "contact" | "order";

type Props = {
  action: string;
  formType: LeadFormType;
  className?: string;
  children: ReactNode;
};

/**
 * The notification email subject with the visitor's name in front (e.g.
 * "Jane Smith - New Quote Request - Big Green T's"), since Formspree emails
 * all arrive from "Formspree". Null when the form has no subject field.
 */
function subjectWithName(form: HTMLFormElement): string | null {
  const data = new FormData(form);
  const text = (name: string) => {
    const v = data.get(name);
    return typeof v === "string" ? v.trim() : "";
  };
  const base = text("_subject");
  if (!base) return null;
  const name = [text("First Name"), text("Last Name")].filter(Boolean).join(" ").slice(0, 80);
  return name ? `${name} - ${base}` : base;
}

// Submits to Formspree in the background so the visitor stays on the site,
// then sends them to /thank-you. Pushes a `generate_lead` event to the
// dataLayer so GTM can fire GA4 and Google Ads conversions. Falls back to a
// normal form post if the background request fails. Each lead is also sent
// to the SmrtStack CRM (lib/crm.ts) without making the visitor wait.
export default function TrackedForm({ action, formType, className, children }: Props) {
  const router = useRouter();
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    setSending(true);
    const subject = subjectWithName(form);
    try {
      const data = new FormData(form);
      if (subject) data.set("_subject", subject);
      const res = await fetch(action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      const w = window as unknown as { dataLayer?: unknown[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: "generate_lead", form_type: formType });
      sendLeadToCrm(form, formType);
      router.push(`/thank-you?form=${formType}`);
    } catch {
      // Background post failed; the normal post below should still go through.
      sendLeadToCrm(form, formType);
      const subjectField = form.elements.namedItem("_subject") as HTMLInputElement | null;
      if (subject && subjectField) subjectField.value = subject;
      form.submit();
    }
  }

  return (
    <form action={action} method="POST" className={className} onSubmit={handleSubmit} aria-busy={sending}>
      {/* Honeypot: hidden from people, filled in by bots. Formspree and the CRM drop
          submissions that include it. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Leave this field empty
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      {children}
    </form>
  );
}
