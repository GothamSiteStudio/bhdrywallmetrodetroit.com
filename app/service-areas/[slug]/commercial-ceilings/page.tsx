import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CeilingArticle } from "@/components/site/CeilingArticle";
import { CEILING_CITIES, CEILING_CITIES_BY_SLUG } from "@/content/ceiling-cities";
import { AREAS_BY_SLUG } from "@/lib/areas";
import { BIZ } from "@/lib/business";
import { serviceHero } from "@/lib/photos";

export function generateStaticParams() {
  return CEILING_CITIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = CEILING_CITIES_BY_SLUG[slug];
  if (!page) return {};
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: `/service-areas/${page.slug}/commercial-ceilings` },
  };
}

export default async function CommercialCeilingsCityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = CEILING_CITIES_BY_SLUG[slug];
  const area = AREAS_BY_SLUG[slug];
  if (!page || !area) return notFound();

  const hero = serviceHero("commercial-ceilings");
  const others = CEILING_CITIES.filter((c) => c.slug !== page.slug);

  return (
    <CeilingArticle
      h1={page.h1}
      intro={page.intro}
      body={page.body}
      faqs={page.faqs}
      serviceName={`Commercial ceilings in ${page.name}, MI`}
      serviceDescription={page.description}
      serviceUrl={`${BIZ.url}/service-areas/${page.slug}/commercial-ceilings/`}
      areaName={`${page.name}, MI`}
      hero={hero}
      map={{ lat: area.lat, lng: area.lng, zoom: 12, title: `Commercial ceilings in ${page.name}, MI` }}
      crumbs={[
        { name: "Home", url: `${BIZ.url}/` },
        { name: "Service Areas", url: `${BIZ.url}/service-areas/` },
        { name: page.name, url: `${BIZ.url}/service-areas/${page.slug}/` },
        { name: "Commercial Ceilings", url: `${BIZ.url}/service-areas/${page.slug}/commercial-ceilings/` },
      ]}
      related={[
        { href: "/services/commercial-ceilings/", label: "Commercial ceiling installation" },
        { href: `/service-areas/${page.slug}/`, label: `Drywall contractor in ${page.name}` },
        { href: "/services/drop-ceiling-installation/", label: "Drop ceiling installation" },
        { href: "/services/acoustical-ceiling-tile-replacement/", label: "Acoustical ceiling tile replacement" },
        { href: "/services/commercial-drywall-ceilings/", label: "Commercial drywall ceilings" },
        { href: "/services/suspended-ceiling-grid/", label: "Suspended ceiling grid" },
        ...others.slice(0, 4).map((c) => ({
          href: `/service-areas/${c.slug}/commercial-ceilings/`,
          label: `Commercial ceilings in ${c.name}`,
        })),
      ]}
    />
  );
}
