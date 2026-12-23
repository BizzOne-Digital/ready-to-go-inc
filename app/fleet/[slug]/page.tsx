import { Check, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryLabels } from "@/components/fleet/category-labels";
import { VehicleCard } from "@/components/fleet/vehicle-card";
import { VehicleGallery } from "@/components/fleet/vehicle-gallery";
import { AddToQuote } from "@/components/quote/add-to-quote";
import { JsonLd } from "@/components/shared/json-ld";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { getRelatedVehicles, getVehicle, toSummary, vehicles } from "@/data/vehicles";
import { pageMetadata, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => vehicles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const vehicle = getVehicle((await params).slug);
  if (!vehicle) return {};
  return pageMetadata({
    title: `${vehicle.name} with Chauffeur | Ready To Go Inc.`,
    description: `${vehicle.summary} Request a custom quote for chauffeured travel in New York and the Hamptons.`,
    path: `/fleet/${vehicle.slug}`,
    index: !vehicle.isSample,
  });
}

const PENDING = "Confirmed with your quote";

export default async function VehiclePage({ params }: Props) {
  const vehicle = getVehicle((await params).slug);
  if (!vehicle) notFound();

  const suitedTo = services.filter((s) => vehicle.services.includes(s.slug));
  const specs = [
    ["Category", categoryLabels[vehicle.category]],
    ["Passengers", vehicle.passengers ? `Up to ${vehicle.passengers}` : PENDING],
    ["Luggage", vehicle.luggage ? `Up to ${vehicle.luggage} pieces` : PENDING],
    ["Pricing", "Custom quote"],
  ];

  return (
    <>
      <div className="on-dark bg-charcoal text-white">
        <div className="container-page pb-16 pt-6 md:pb-24">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <li><Link href="/fleet" className="inline-flex min-h-11 items-center hover:text-gold">Fleet</Link></li>
              <li aria-hidden><ChevronRight className="size-3.5" /></li>
              <li aria-current="page" className="text-white">{vehicle.name}</li>
            </ol>
          </nav>
          <div className="mt-4 grid gap-10 lg:grid-cols-[7fr_4fr] lg:gap-14">
            <div className="min-w-0">
              <VehicleGallery images={vehicle.images} name={vehicle.name} isSample={vehicle.isSample} />
            </div>
            <div>
              <h1 className="display-2">{vehicle.name}</h1>
              <p className="mt-5 text-[1.0625rem] leading-[1.75] text-white/80">{vehicle.description}</p>
              <dl className="mt-8 border-t border-white/15">
                {specs.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-6 border-b border-white/15 py-3.5">
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 grid gap-3">
                <Button asChild><Link href={`/quote?vehicle=${vehicle.slug}`}>Request a Quote</Link></Button>
                <AddToQuote slug={vehicle.slug} name={vehicle.name} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-ivory py-16 md:py-20">
        <div className="container-page grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="display-3">Well suited to</h2>
            <ul className="mt-5 border-t border-ink/20">
              {suitedTo.map((service) => (
                <li key={service.slug} className="border-b border-ink/20">
                  <Link href={`/quote?vehicle=${vehicle.slug}&service=${service.slug}`} className="group flex min-h-14 items-center justify-between gap-4 font-semibold">
                    {service.title}
                    <ChevronRight aria-hidden className="size-4 text-bronze transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display-3">Amenities</h2>
            {vehicle.amenities?.length ? (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {vehicle.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-start gap-3"><Check aria-hidden className="mt-1 size-4 shrink-0 text-bronze" />{amenity}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 max-w-[52ch] leading-[1.75] text-stone">
                On-board amenities are confirmed with your quote. If something matters to you, such as child seating, refreshments, or
                space for equipment, add it to your request and we will tell you what is available.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="on-dark section-y bg-black text-white">
        <div className="container-page">
          <SectionHeading className="mb-10">Related vehicles</SectionHeading>
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
            {getRelatedVehicles(vehicle).map((v) => <li key={v.slug} className="sm:max-xl:last:hidden"><VehicleCard vehicle={toSummary(v)} /></li>)}
          </ul>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Fleet", item: `${siteUrl}/fleet` },
            { "@type": "ListItem", position: 2, name: vehicle.name, item: `${siteUrl}/fleet/${vehicle.slug}` },
          ],
        }}
      />
    </>
  );
}
