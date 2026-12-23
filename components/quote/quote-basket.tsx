"use client";

import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { categoryLabels } from "@/components/fleet/category-labels";
import { Button } from "@/components/ui/button";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import type { VehicleSummary } from "@/types";

export function QuoteBasket({ vehicles }: { vehicles: VehicleSummary[] }) {
  const { slugs, remove } = useQuoteBasket();
  const selected = slugs.flatMap((slug) => vehicles.find((v) => v.slug === slug) ?? []);

  return (
    <section aria-labelledby="basket-title" className="on-dark bg-charcoal p-6 text-white md:p-8">
      <h2 id="basket-title" className="display-3">Quote basket</h2>
      <p role="status" className="mt-2 text-sm text-muted">
        {selected.length === 0 ? "No vehicles selected" : `${selected.length} ${selected.length === 1 ? "vehicle" : "vehicles"} selected`}
      </p>
      {selected.length > 0 ? (
        <ul className="mt-5 border-t border-white/15">
          {selected.map((v) => (
            <li key={v.slug} className="grid grid-cols-[6rem_1fr_auto] items-center gap-4 border-b border-white/15 py-4">
              <div className="relative aspect-8/5 overflow-hidden bg-black"><Image src={v.image.src} alt="" fill sizes="6rem" className="object-cover" /></div>
              <div className="min-w-0">
                <Link href={`/fleet/${v.slug}`} className="font-semibold leading-snug transition-colors hover:text-gold">{v.name}</Link>
                <p className="mt-0.5 text-sm text-muted">
                  {categoryLabels[v.category]}{v.passengers ? `, up to ${v.passengers} passengers` : ""}
                </p>
              </div>
              <button type="button" onClick={() => remove(v.slug)} aria-label={`Remove ${v.name}`} className="-mr-3 grid size-11 place-items-center text-white/80 transition-colors hover:text-gold">
                <X aria-hidden className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 border-t border-white/15 pt-5 leading-relaxed text-white/80">
          Add vehicles from the fleet to include them in one quote, or complete the form and we will recommend one.
        </p>
      )}
      <div className="mt-6 grid gap-3">
        {selected.length > 0 && <Button asChild className="lg:hidden"><a href="#request">Proceed to Quote Request</a></Button>}
        <Button asChild variant="outline"><Link href="/fleet">{selected.length > 0 ? "Continue Browsing" : "Browse the Fleet"}</Link></Button>
      </div>
    </section>
  );
}
