import type { ReactNode } from "react";
import { FaEnvelope, FaLocationDot, FaSprayCan } from "react-icons/fa6";
import { site, type SectionId } from "@/config/site.config";
import { Bubbles, Button, Logo, Photo } from "./ui";
import { ContactForm } from "./ContactForm";

const H2 = ({ children, className = "" }: { children: ReactNode; className?: string }) => <h2 className={`uppercase ${className}`}>{children}</h2>;

function Hero() {
  const h = site.hero;
  const btn = "inline-flex min-h-14 items-center justify-center gap-3 rounded-full border px-7 font-bold transition hover:-translate-y-0.5";
  return (
    <section className="relative isolate overflow-hidden bg-bg lg:flex lg:min-h-svh lg:text-white">
      <Photo {...h.image} priority className="mt-[5.75rem] aspect-[3/2] max-h-[40svh] w-full lg:!absolute lg:inset-0 lg:-z-30 lg:mt-0 lg:aspect-auto lg:max-h-none" />
      <div className="absolute inset-0 -z-20 hidden bg-overlay/5 lg:block" />
      <span aria-hidden className="absolute top-1/2 right-[44vw] -z-10 hidden aspect-square w-[max(62vw,125svh)] -translate-y-1/2 rounded-full bg-overlay/60 lg:block" />
      <div className="relative -mt-5 flex w-full flex-col justify-center rounded-t-[2rem] bg-bg px-6 pb-10 pt-8 text-center shadow-[0_-12px_32px_rgb(20_41_46/.18)] lg:mt-0 lg:rounded-none lg:bg-transparent lg:px-[3.6vw] lg:pb-12 lg:pt-28 lg:text-left lg:shadow-none">
        <div className="mx-auto max-w-xl lg:mx-0 lg:max-w-[40vw]">
          <p className="inline-block rounded-full bg-surface px-4 py-2 text-xs font-bold text-primary lg:bg-transparent lg:p-0 lg:text-base lg:text-aqua">{h.badge}</p>
          <h1 className="mt-4 text-balance leading-[1.02] text-primary text-[clamp(2.7rem,12vw,4.25rem)] lg:uppercase lg:text-white lg:text-[clamp(3rem,min(5vw,10svh),6rem)]">{h.title}</h1>
          <p className="mt-4 leading-relaxed text-muted lg:text-lg lg:text-white/90">{h.text}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a href={site.cta.href} className={`${btn} border-accent bg-accent text-white shadow-lg lg:bg-overlay/35`}><FaSprayCan aria-hidden />{h.button}</a>
            <a href="#services" className={`${btn} border-primary/30 text-primary lg:border-white/60 lg:text-white`}>Explore Services</a>
          </div>
          <ul className="mt-7 grid grid-cols-3 divide-x divide-line border-t border-line pt-5 text-xs font-bold leading-snug lg:flex lg:flex-wrap lg:gap-x-5 lg:divide-x-0 lg:border-0 lg:pt-0 lg:text-sm">{h.trust.map((t) => <li key={t} className="px-2 lg:px-0"><span aria-hidden className="block text-base text-accent lg:mr-1 lg:inline lg:text-sm lg:text-white">✓</span>{t}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function About() {
  const a = site.about;
  return (
    <section id="about" className="relative z-10 overflow-x-clip pb-24 pt-20 xl:pb-0">
      <div className="xl:relative xl:h-[66vw]">
        <Photo {...a.image} className="aspect-[4/3] xl:absolute xl:left-0 xl:top-[8.4vw] xl:aspect-auto xl:z-0 xl:h-[31vw] xl:w-[58vw]" />
        <div className="mx-4 mt-8 flex flex-col items-center rounded-[2.5rem] bg-primary px-6 py-12 text-center text-white sm:px-14 xl:absolute xl:z-10 xl:left-[46.7vw] xl:top-0 xl:mx-0 xl:mt-0 xl:size-[56vw] xl:justify-center xl:rounded-full xl:px-[9vw] xl:py-0">
          <Bubbles className="mb-4 size-16 xl:mb-[1vw] xl:size-[8vw]" />
          <H2 className="text-4xl xl:text-[3.2vw]">{a.title}</H2>
          <p className="mt-4 text-lg font-bold text-aqua xl:mt-[1.2vw] xl:text-[1.2vw]">{a.sub}</p>
          {a.paragraphs.map((p) => <p key={p} className="mt-4 leading-relaxed text-white/90 xl:mt-[1vw] xl:text-[1.05vw]">{p}</p>)}
        </div>
        <div className="mx-4 mt-5 rounded-[2rem] bg-accent p-8 text-center text-white shadow-soft sm:mx-auto sm:max-w-md xl:absolute xl:z-20 xl:left-[44.5vw] xl:top-[45.5vw] xl:mx-0 xl:mt-0 xl:grid xl:size-[21vw] xl:max-w-none xl:place-content-center xl:rounded-full xl:p-[2.5vw]">
          <p className="text-xl font-extrabold xl:text-[1.5vw]">{a.callout.title}</p>
          <p className="mt-3 leading-relaxed text-white/95 xl:mt-[.8vw] xl:text-[1.05vw]">{a.callout.text}</p>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const s = site.services;
  return (
    <section id="services" className="wrap py-24 text-center">
      <H2 className="text-primary">{s.title}</H2>
      <p className="mt-2 text-lg text-muted">{s.sub}</p>
      <ul className="mt-12 grid gap-6 text-left sm:grid-cols-2 xl:grid-cols-4">
        {s.tiles.map((t) => (
          <li key={t.label} className="overflow-hidden rounded-3xl bg-surface">
            <Photo {...t.image} className="aspect-[4/3]" />
            <div className="p-6"><h3 className="text-3xl text-primary">{t.label}</h3><p className="mt-2 text-muted">{t.text}</p></div>
          </li>
        ))}
      </ul>
      <Button href={site.cta.href} variant="book" className="mt-10 rounded-full">{s.button}</Button>
    </section>
  );
}

function Benefits() {
  const b = site.benefits;
  return (
    <section id="how" className="relative overflow-x-clip pb-32 pt-12 text-center xl:pt-[1.2vw]">
      <span aria-hidden className="absolute -left-12 -top-12 size-48 rounded-full bg-aqua/70 xl:left-[10.5vw] xl:-top-[7vw] xl:size-[21.6vw]" />
      <div className="wrap relative">
        <Bubbles className="mx-auto size-24 xl:size-[10vw]" />
        <H2 className="mx-auto mt-4 text-primary xl:mt-[1vw] xl:max-w-[58vw] xl:text-[3.6vw]">{b.title}</H2>
        <p className="mx-auto mt-5 max-w-2xl text-lg xl:mt-[1.2vw] xl:max-w-[58vw] xl:text-[1.15vw]">{b.text}</p>
        <ul className="mx-auto mt-12 max-w-4xl space-y-4 xl:mt-[3.4vw] xl:max-w-[59vw] xl:space-y-[1.9vw]">
          {b.items.map((i) => (
            <li key={i.title} className="flex items-center justify-center rounded-[2.5rem] bg-accent px-8 py-5 text-center text-white shadow-soft xl:min-h-[4.7vw] xl:px-[3vw]">
              <p className="leading-relaxed xl:text-[1.15vw]"><b>{i.title}.</b> {i.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Area() {
  const a = site.area;
  return (
    <section id="area" className="bg-surface py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <div>
          <H2 className="text-primary">{a.title}</H2>
          <p className="mt-4 text-lg text-muted">{a.text}</p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {site.areas.map((x) => <li key={x} className="rounded-full border border-line bg-bg px-5 py-2 font-bold">{x}, OH</li>)}
          </ul>
        </div>
        <iframe title={`Map of ${a.query}`} src={`https://www.google.com/maps?q=${encodeURIComponent(a.query)}&z=${a.zoom}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="shadow-soft block h-[26rem] w-full rounded-2xl border-0" />
      </div>
    </section>
  );
}

function Contact() {
  const c = site.contact, p = c.panel;
  const rows = [
    { Icon: FaEnvelope, label: p.email, value: site.email, href: `mailto:${site.email}` },
    { Icon: FaLocationDot, label: p.address, value: site.address, href: undefined },
  ];
  return (
    <section id="contact" className="wrap py-24">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-bg shadow-soft lg:grid-cols-[.85fr_1.15fr]">
        <div className="relative overflow-hidden bg-primary p-8 text-white sm:p-12">
          <span aria-hidden className="absolute -right-20 -bottom-20 size-72 rounded-full bg-aqua/15" />
          <span aria-hidden className="absolute -left-12 -top-12 size-44 rounded-full bg-aqua/15" />
          <div className="relative">
            <h3 className="text-2xl uppercase">{p.title}</h3>
            <p className="mt-3 text-white/80">{p.text}</p>
            <ul className="mt-9 space-y-6">
              {rows.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4">
                  <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/15 text-lg"><Icon /></span>
                  <div className="min-w-0"><p className="text-sm text-white/70">{label}</p>{href ? <a href={href} className="break-words text-lg font-bold hover:underline">{value}</a> : <p className="text-lg font-bold">{value}</p>}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="p-8 sm:p-12">
          <H2 className="text-3xl text-primary">{c.title}</H2>
          <p className="mb-8 mt-3 max-w-md text-lg text-muted">{c.text}</p>
          <ContactForm bare />
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="wrap py-24">
      <div className="mx-auto max-w-3xl">
        <H2 className="text-center text-primary">Common questions</H2>
        {site.faq.map(([q, a]) => <details key={q} className="mt-4 rounded-3xl bg-surface px-7 py-5"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 text-muted">{a}</p></details>)}
      </div>
    </section>
  );
}

export const sections: Record<SectionId, () => ReactNode> = { hero: Hero, about: About, services: Services, benefits: () => null, steps: Benefits, area: Area, faq: Faq, contact: Contact };
