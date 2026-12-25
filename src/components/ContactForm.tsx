"use client";

import { Check, Copy } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { business } from "@/config/business";
import { categories, products } from "@/data/products";
import { whatsappUrl } from "@/lib/enquiry";
import {
  enquiryLines,
  maxLength,
  validateEnquiry,
  type EnquiryErrors,
  type FieldName,
} from "@/lib/enquiry-form";

export function ContactForm() {
  const requested = useSearchParams().get("product");
  const initial = products.find((p) => p.id === requested)?.name ?? "";
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{
    emailed: boolean;
    text: string;
    whatsapp: string | null;
  }>();
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: FieldName) => String(data.get(k) ?? "").trim();
    const values = {
      name: get("name"),
      phone: get("phone"),
      email: get("email"),
      product: get("product"),
      message: get("message"),
    };
    const found = validateEnquiry(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setResult(undefined);
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    setSending(true);
    setResult(undefined);
    setCopyState("idle");
    const emailed = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, website: data.get("website") }),
      signal: AbortSignal.timeout(30_000),
    }).then(
      (response) => response.ok,
      () => false,
    );
    const text = [
      `Hello, I visited the ${business.name} website.`,
      ...enquiryLines(values),
    ].join("\n");
    setSending(false);
    setResult({ emailed, text, whatsapp: whatsappUrl(text) });
    if (emailed) form.reset();
  }

  const props = (name: FieldName) => ({
    id: name,
    name,
    className: "field",
    maxLength: name === "product" ? undefined : maxLength[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const label = (name: FieldName, text: string) => (
    <label htmlFor={name} className="mb-1.5 block font-medium">
      {text}
    </label>
  );
  const error = (name: FieldName) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1.5 text-[0.95rem] text-[#a3231b]">
        {errors[name]}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        {label("name", "Your name")}
        <input {...props("name")} autoComplete="name" required />
        {error("name")}
      </div>
      <div>
        {label("phone", "Phone number")}
        <input {...props("phone")} type="tel" autoComplete="tel" required />
        {error("phone")}
      </div>
      <div>
        {label("email", "Email (optional)")}
        <input {...props("email")} type="email" autoComplete="email" />
        {error("email")}
      </div>
      <div>
        {label("product", "Product of interest")}
        <select key={initial} {...props("product")} defaultValue={initial} required>
          <option value="">Choose a product</option>
          {categories.map((c) => (
            <optgroup key={c} label={c}>
              {[
                ...new Set(
                  products.filter((p) => p.category === c).map((p) => p.name),
                ),
              ].map((name) => (
                <option key={name}>{name}</option>
              ))}
            </optgroup>
          ))}
          <option>Something else</option>
        </select>
        {error("product")}
      </div>
      <div className="sm:col-span-2">
        {label("message", "Message")}
        <textarea {...props("message")} rows={5} required />
        {error("message")}
      </div>
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="btn btn-solid w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        >
          {sending ? "Sending…" : "Send enquiry"}
        </button>
      </div>

      <div role="status" className="sm:col-span-2">
        {result?.emailed && (
          <div className="rounded bg-mist p-5">
            <p className="font-semibold">
              Thank you. Your enquiry has been sent to us by email.
            </p>
            {result.whatsapp && (
              <p className="mt-2 text-slate">
                In a hurry? You can also{" "}
                <a
                  href={result.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-teal underline underline-offset-4"
                >
                  send it on WhatsApp
                </a>
                .
              </p>
            )}
          </div>
        )}
        {result && !result.emailed && (
          <div className="rounded border border-[#a3231b] p-5">
            <p className="font-semibold">Your enquiry was not sent.</p>
            <p className="mt-2 text-slate">
              Nothing you typed is lost. Send it on WhatsApp instead, or copy it
              {business.email && ` and email ${business.email}`}.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {result.whatsapp && (
                <a
                  href={result.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-solid"
                >
                  Send on WhatsApp
                </a>
              )}
              <button
                type="button"
                className="btn btn-line"
                onClick={() =>
                  navigator.clipboard.writeText(result.text).then(
                    () => setCopyState("copied"),
                    () => setCopyState("failed"),
                  )
                }
              >
                {copyState === "copied" ? (
                  <Check className="size-5" aria-hidden />
                ) : (
                  <Copy className="size-5" aria-hidden />
                )}
                {copyState === "copied" ? "Copied" : "Copy enquiry"}
              </button>
            </div>
            {copyState === "failed" && (
              <p className="mt-3">Copying was blocked by your browser.</p>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
