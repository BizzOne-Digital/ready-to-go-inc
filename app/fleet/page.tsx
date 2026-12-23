import { FleetBrowser } from "@/components/fleet/fleet-browser";
import { PageHero } from "@/components/shared/page-hero";
import { QuoteCta } from "@/components/shared/quote-cta";
import { images } from "@/data/images";
import { toSummary, vehicles } from "@/data/vehicles";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Luxury Chauffeur Fleet: Sedans, SUVs, Vans | Ready To Go Inc.",
  description:
    "Explore executive sedans, luxury SUVs, premium Sprinter vans, and limousines. Select your vehicles and request a custom chauffeur quote.",
  path: "/fleet",
});

export default function FleetPage() {
  const hasSamples = vehicles.some((v) => v.isSample);
  return (
    <>
      <PageHero title="The Fleet" text="Choose the vehicles that suit your journey, then request one custom quote for all of them." image={images.heroFleet} />
      <section aria-labelledby="vehicles-title" className="on-dark bg-charcoal py-12 text-white md:py-16">
        <div className="container-page">
          <h2 id="vehicles-title" className="sr-only">Vehicles</h2>
          {hasSamples && (
            <p className="mb-8 max-w-[75ch] border-l-2 border-gold pl-4 leading-relaxed text-white/85">
              Vehicles marked as samples illustrate each category. The exact vehicle for your journey is confirmed with your quote.
            </p>
          )}
          <FleetBrowser vehicles={vehicles.map(toSummary)} />
        </div>
      </section>
      <QuoteCta />
    </>
  );
}
