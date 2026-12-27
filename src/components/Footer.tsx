import { site } from "@/config/site.config";
import { Logo } from "./ui";

export function Footer() {
  return (
    <footer className="bg-primary pb-24 pt-14 text-center text-white">
      <div className="wrap flex flex-col items-center gap-4">
        <Logo />
        <p>{site.footer.tagline}</p>
        <p>{site.address} · <a href={`mailto:${site.email}`} className="underline">{site.email}</a></p>
        <nav className="flex flex-wrap justify-center gap-5 font-bold">{[...site.nav.left, ...site.nav.right].map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
        <p className="text-sm">© 2026 Love’s Clean Home. All rights reserved.</p>
      </div>
    </footer>
  );
}
