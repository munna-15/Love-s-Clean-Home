"use client";
import { useState, type FormEvent } from "react";
import { site } from "@/config/site.config";
import { validate } from "@/config/validate";
import { Button } from "./ui";

const field = "mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink transition focus:border-primary";
const label = "block text-sm font-bold";
export function ContactForm({ bare = false }: { bare?: boolean }) {
  const c = site.contact;
  const [state, setState] = useState<"idle" | "sending" | "success" | "error" | "invalid">("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, data = Object.fromEntries(new FormData(form));
    if (!validate(data)) return setState("invalid");
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      form.reset();
      setState("success");
    } catch { setState("error"); }
  }
  return (
    <form onSubmit={submit} noValidate className={`grid gap-5 sm:grid-cols-2 ${bare ? "" : "shadow-soft rounded-3xl bg-surface p-6 md:p-10"}`}>
      <label className={label}>Full Name<input name="name" autoComplete="name" required className={field} /></label>
      <label className={label}>Email Address<input name="email" type="email" autoComplete="email" required className={field} /></label>
      <label className={label}>Phone Number<input name="phone" type="tel" autoComplete="tel" className={field} /></label>
      {([["city", "City", site.areas.map((x) => `${x}, OH`)], ["service", "Service Needed", c.services], ["size", "Property Size", c.sizes]] as const).map(([n, t, o]) => (
        <label key={n} className={label}>{t}<select name={n} className={field}>{o.map((x) => <option key={x}>{x}</option>)}</select></label>
      ))}
      <label className={`${label} sm:col-span-2`}>Notes<textarea name="message" rows={4} className={field} /></label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <Button type="submit" variant="accent" disabled={state === "sending"} className="sm:col-span-2">{state === "sending" ? c.sending : c.submit}</Button>
      <p role="status" className="text-sm font-bold sm:col-span-2">{state === "success" ? c.success : state === "error" ? c.error : state === "invalid" ? c.invalid : ""}</p>
    </form>
  );
}
