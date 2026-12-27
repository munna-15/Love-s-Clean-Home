"use client";
import Image from "next/image";
import { useState, type ButtonHTMLAttributes } from "react";
import { site } from "@/config/site.config";

const variants = { primary: "bg-primary border-primary", accent: "bg-accent border-accent", book: "bg-book border-book", ghost: "border-accent bg-overlay/35 backdrop-blur-sm" };
type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants; href?: string };
export function Button({ variant = "primary", href, children, className = "", ...rest }: BtnProps) {
  const cls = `shadow-soft inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border-2 px-7 py-3 font-bold tracking-wide text-white transition hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60 ${variants[variant]} ${className}`;
  return href ? <a href={href} className={cls}>{children}</a> : <button className={cls} {...rest}>{children}</button>;
}

/* A tinted fallback sits underneath, so a missing image never shows as broken. */
export function Photo({ src, alt, width, height, className = "", priority }: { src: string; alt: string; width: number; height: number; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-linear-to-br from-aqua to-primary ${className}`}>
      {failed ? <span role="img" aria-label={alt} className="absolute inset-0" /> : (
        <Image src={src} alt={alt} width={width} height={height} priority={priority} onError={() => setFailed(true)}
          ref={(el) => { if (el?.complete && el.naturalWidth === 0) setFailed(true); }} className="absolute inset-0 size-full object-cover" />
      )}
    </div>
  );
}

export function Bubbles({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <g className="fill-aqua"><circle cx="31" cy="35" r="15" /><circle cx="13" cy="17" r="7" /><circle cx="51" cy="14" r="8" opacity=".55" /><circle cx="9" cy="41" r="5" /><circle cx="55" cy="37" r="5" opacity=".7" /><circle cx="23" cy="57" r="3.5" /><circle cx="42" cy="55" r="5" opacity=".55" /><circle cx="30" cy="8" r="2" opacity=".6" /><circle cx="46" cy="30" r="2" opacity=".6" /></g>
      <path d="M21 32a10 10 0 0 1 8-9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity=".9" /><path d="M46 12a5 5 0 0 1 4-3" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white p-2 ring-2 ring-aqua"><Image src="/images/logo-mark.png" alt="" width={64} height={64} /></span>
      <span className="whitespace-nowrap text-[clamp(1.35rem,6vw,1.7rem)] font-bold leading-none" style={{ fontFamily: "var(--display)" }}>{site.name}</span>
    </span>
  );
}
