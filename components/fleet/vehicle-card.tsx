import { ChevronRight, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { VehicleSummary } from "@/types";
import { categoryLabels } from "./category-labels";
import { SampleBadge } from "./sample-badge";

interface VehicleCardProps {
  vehicle: VehicleSummary;
  /** Lead with the category name, as on the homepage. */
  showCategory?: boolean;
}

/** Designed for dark sections. */
export function VehicleCard({ vehicle, showCategory }: VehicleCardProps) {
  const label = categoryLabels[vehicle.category];
  const href = `/fleet/${vehicle.slug}`;
  return (
    <article className="group flex h-full flex-col">
      <Link href={href} tabIndex={-1} aria-hidden className="relative block aspect-8/5 overflow-hidden bg-black">
        {vehicle.isSample && <SampleBadge />}
        <Image
          src={vehicle.image.src}
          alt=""
          fill
          sizes="(min-width: 1280px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="object-cover transition-transform duration-700 ease-lux group-hover:scale-105"
        />
      </Link>
      <h3 className="display-3 mt-5">{showCategory ? label : vehicle.name}</h3>
      {!showCategory && <p className="mt-1 text-sm text-gold">{label}</p>}
      <p className="mt-2 leading-relaxed text-white/75">{vehicle.summary}</p>
      {vehicle.passengers && (
        <p className="mt-3 flex items-center gap-2 text-sm text-white/85">
          <Users aria-hidden className="size-4 text-gold" strokeWidth={1.5} />
          Up to {vehicle.passengers} passengers
        </p>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-1 pt-4 text-sm font-semibold">
        <Link href={href} aria-label={`View details: ${vehicle.name}`} className="flex min-h-11 items-center gap-1.5 text-white transition-colors hover:text-gold">
          View Details
          <ChevronRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
        <Link href={`/quote?vehicle=${vehicle.slug}`} aria-label={`Request a quote: ${vehicle.name}`} className="flex min-h-11 items-center text-gold">
          <span className="border-b border-gold/60 pb-0.5 transition-colors hover:border-gold-light hover:text-gold-light">Request a Quote</span>
        </Link>
      </div>
    </article>
  );
}
