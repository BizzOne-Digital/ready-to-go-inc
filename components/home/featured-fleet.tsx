import Link from "next/link";
import { VehicleCard } from "@/components/fleet/vehicle-card";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { toSummary, vehicles } from "@/data/vehicles";

export function FeaturedFleet() {
  const featured = vehicles.filter((v) => v.featured).slice(0, 4);
  return (
    <section aria-labelledby="fleet-title" className="on-dark section-y bg-charcoal text-white">
      <div className="container-page">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <SectionHeading id="fleet-title">Our Fleet</SectionHeading>
          <Button asChild variant="outline" size="sm"><Link href="/fleet">View the Full Fleet</Link></Button>
        </div>
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
          {featured.map((vehicle, i) => (
            <li key={vehicle.slug}>
              <Reveal index={i} className="h-full"><VehicleCard vehicle={toSummary(vehicle)} showCategory /></Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
