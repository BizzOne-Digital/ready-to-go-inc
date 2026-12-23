import { Suspense } from "react";
import { QuoteExperience } from "@/components/quote/quote-experience";
import { QuoteSkeleton } from "@/components/quote/quote-skeleton";
import { PageHero } from "@/components/shared/page-hero";
import { services } from "@/data/services";
import { toSummary, vehicles } from "@/data/vehicles";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Request a Chauffeur Service Quote | Ready To Go Inc.",
  description:
    "Share your itinerary and preferred vehicle to receive a custom quote for executive limousine service, airport transfers, or wedding transportation.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <>
      <PageHero title="Request a Quote" text="Tell us about your journey. We will reply with a custom quote, and nothing is charged until you approve it." />
      <div className="container-page py-12 md:py-20">
        <Suspense fallback={<QuoteSkeleton />}>
          <QuoteExperience vehicles={vehicles.map(toSummary)} services={services.map(({ slug, title }) => ({ slug, title }))} />
        </Suspense>
      </div>
    </>
  );
}
