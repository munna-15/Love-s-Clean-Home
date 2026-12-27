"use client";
import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { site } from "@/config/site.config";
import { Button, Logo } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden"; close.current?.focus(); window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [open]);
  const top = (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); window.scrollTo({ top: 0 }); };
  const all = [...site.nav.left, ...site.nav.right];
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-30 px-3 pt-3">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 rounded-full bg-white/95 pl-3 pr-3 text-primary shadow-soft backdrop-blur">
          <a href="#top" onClick={top} aria-label={site.name}><Logo /></a>
          <nav aria-label="Main" className="hidden gap-7 xl:flex">{all.filter((n) => n.href !== "#top" && n.href !== "#contact").concat({ label: "Get a Quote", href: "#contact" }).map((n) => <a key={n.href} href={n.href} className="font-bold text-ink transition-colors hover:text-accent">{n.label}</a>)}</nav>
          <div className="hidden shrink-0 xl:block"><Button href={site.cta.href} variant="book" className="rounded-full">{site.cta.quote}</Button></div>
          <button aria-label="Open menu" aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(true)} className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-2xl text-white xl:hidden"><FiMenu aria-hidden /></button>
        </div>
      </header>
      <div id="drawer" role="dialog" aria-modal="true" aria-label="Menu" inert={!open} className={`fixed inset-0 z-50 xl:hidden ${open ? "" : "pointer-events-none"}`}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-overlay/60 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
        <div className={`absolute inset-y-0 right-0 flex w-[min(22rem,86vw)] flex-col bg-primary p-6 text-white transition-transform duration-300 motion-reduce:transition-none ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between"><Logo /><button ref={close} aria-label="Close menu" onClick={() => setOpen(false)} className="grid size-12 place-items-center rounded-xl border-2 border-white/40 text-2xl"><FiX aria-hidden /></button></div>
          <nav aria-label="Mobile" className="mt-8 grow">{all.map((n) => <a key={n.href} href={n.href} onClick={n.href === "#top" ? top : () => setOpen(false)} className="block border-b border-white/15 py-4 text-xl font-bold">{n.label}</a>)}</nav>
          <Button href={site.cta.href} variant="book" onClick={() => setOpen(false)} className="w-full">{site.cta.quote}</Button>
        </div>
      </div>
    </>
  );
}
