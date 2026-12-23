import { About } from "@/components/home/about";
import { FeaturedFleet } from "@/components/home/featured-fleet";
import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { QuoteCta } from "@/components/shared/quote-cta";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Executive Limousine Service in New York | Ready To Go Inc.",
  description:
    "Luxury chauffeur service for corporate roadshows, airport transfers, nights out, and Hamptons weddings. Request a custom quote from Ready To Go Inc.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedFleet />
      <Services />
      <WhyChooseUs />
      <QuoteCta />
    </>
  );
}
