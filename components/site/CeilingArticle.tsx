import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { BIZ } from "@/lib/business";
import { ContactCTA } from "@/components/site/ContactCTA";
import { LogoMark } from "@/components/site/Logo";
import { RichProse } from "@/components/site/RichProse";
import { ServiceMap } from "@/components/site/ServiceMap";
import { CEILING_CITIES } from "@/content/ceiling-cities";
import type { CeilingFaq, CeilingLink } from "@/content/ceiling-types";
import type { Photo } from "@/lib/photos";
import { breadcrumbJsonLd, ceilingServiceJsonLd, faqPageJsonLd } from "@/lib/schema";

export function CeilingArticle({
  h1,
  intro,
  body,
  faqs,
  crumbs,
  serviceName,
  serviceDescription,
  serviceUrl,
  areaName,
  hero,
  map,
  related,
  showCityLinks = false,
}: {
  h1: string;
  intro: string;
  body: string;
  faqs: CeilingFaq[];
  crumbs: { name: string; url: string }[];
  serviceName: string;
  serviceDescription: string;
  serviceUrl: string;
  areaName?: string;
  hero?: Photo;
  map?: { lat: number; lng: number; title: string; zoom?: number };
  related: CeilingLink[];
  showCityLinks?: boolean;
}) {
  const serviceLd = ceilingServiceJsonLd({
    name: serviceName,
    description: serviceDescription,
    url: serviceUrl,
    areaName,
  });
  const faqLd = faqPageJsonLd(faqs);
  const crumbLd = breadcrumbJsonLd(crumbs);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <section className="relative overflow-hidden border-b border-ink-800 bg-ink-950">
        {hero && (
          <>
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              priority
              sizes="100vw"
              className="absolute inset-0 z-0 object-cover opacity-50"
            />
            <div className="absolute inset-0 z-0 bg-gradient-to-t from-ink-950 via-ink-950/85 to-ink-950/45" />
          </>
        )}
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-brass-500/40 bg-ink-950/70 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brass-300 backdrop-blur">
              <LogoMark className="h-4 w-4" />
              BH Drywall Metro Detroit
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 backdrop-blur">
              <Clock className="h-3.5 w-3.5" /> Sun–Thu 9am–5pm · Fri 9am–12pm
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-950/60 px-3 py-1.5 text-xs font-semibold text-ink-200 backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-brass-400" /> {areaName ?? "Metro Detroit"}
            </span>
          </div>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            {h1}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-ink-200">{intro}</p>
          <p className="mt-3 max-w-3xl text-sm text-ink-300">
            Call {BIZ.phone} or send a note. A written scope comes before any ceiling work.
          </p>
          <div className="mt-7">
            <ContactCTA size="lg" />
          </div>
        </div>
      </section>

      <article className="border-b border-ink-800 py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <RichProse body={body} />
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-b border-ink-800 py-12">
          <div className="mx-auto max-w-3xl px-4 md:px-6">
            <h2 className="font-display text-2xl font-bold text-white">Related ceiling and drywall work</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-2xl border border-ink-800 bg-ink-900/50 px-4 py-3 text-sm font-semibold text-brass-300 hover:border-brass-500/40"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {showCityLinks && (
        <section className="border-b border-ink-800 py-12">
          <div className="mx-auto max-w-3xl px-4 md:px-6">
            <h2 className="font-display text-2xl font-bold text-white">Commercial ceilings by city</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {CEILING_CITIES.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/service-areas/${city.slug}/commercial-ceilings/`}
                    className="block rounded-2xl border border-ink-800 bg-ink-900/50 px-4 py-3 text-sm font-semibold text-ink-100 hover:border-brass-500/40 hover:text-brass-300"
                  >
                    Commercial ceilings in {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {map && (
        <section className="border-b border-ink-800 py-12">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <h2 className="font-display text-2xl font-bold text-white md:text-3xl">{map.title}</h2>
            <div className="mt-6">
              <ServiceMap lat={map.lat} lng={map.lng} zoom={map.zoom ?? 11} title={map.title} height={420} />
            </div>
          </div>
        </section>
      )}

      <section className="border-b border-ink-800 py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="font-display text-2xl font-bold text-white md:text-3xl">Commercial ceiling questions</h2>
          <div className="mt-6 space-y-3">
            {faqs.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-ink-800 bg-ink-900/40">
                <summary className="cursor-pointer list-none px-5 py-4 font-display text-base font-bold text-white md:px-6 md:text-lg">
                  <span className="flex items-center justify-between gap-4">
                    {item.q}
                    <span aria-hidden className="text-brass-400 transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="px-5 pb-5 text-ink-200 md:px-6">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-aurora py-16 text-center">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">Schedule a commercial ceiling walkthrough</h2>
          <p className="mt-3 text-ink-200">
            Call {BIZ.phone} or use the contact form. Sunday through Thursday, 9am to 5pm. Friday until noon.
          </p>
          <div className="mt-6 flex justify-center">
            <ContactCTA size="lg" />
          </div>
        </div>
      </section>
    </>
  );
}
