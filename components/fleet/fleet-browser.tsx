"use client";

import { Search } from "lucide-react";
import { useDeferredValue, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { VehicleCategory, VehicleSummary } from "@/types";
import { categoryLabels } from "./category-labels";
import { VehicleCard } from "./vehicle-card";

const PAGE_SIZE = 6;
type Filter = VehicleCategory | "all";

export function FleetBrowser({ vehicles }: { vehicles: VehicleSummary[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const listRef = useRef<HTMLUListElement>(null);
  const search = useDeferredValue(query).trim().toLowerCase();

  const filters: Filter[] = [
    "all",
    ...(Object.keys(categoryLabels) as VehicleCategory[]).filter((c) => vehicles.some((v) => v.category === c)),
  ];
  const words = search.split(/\s+/).filter(Boolean);
  const results = vehicles.filter((v) => {
    if (filter !== "all" && v.category !== filter) return false;
    const haystack = `${v.name} ${categoryLabels[v.category]} ${v.summary}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
  const shown = results.slice(0, visible);

  const reset = () => {
    setQuery("");
    setFilter("all");
    setVisible(PAGE_SIZE);
  };

  const loadMore = () => {
    const firstNew = shown.length;
    setVisible((n) => n + PAGE_SIZE);
    // Keep keyboard users at the start of the newly added vehicles.
    requestAnimationFrame(() => {
      const item = listRef.current?.children[firstNew] as HTMLElement | undefined;
      item?.focus({ preventScroll: true });
    });
  };

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2.5">
          {filters.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => { setFilter(value); setVisible(PAGE_SIZE); }}
              className={cn(
                "min-h-11 rounded-[2px] border px-4 text-sm font-semibold transition-colors duration-300",
                filter === value ? "border-gold bg-gold text-black" : "border-white/40 text-white hover:border-gold hover:text-gold",
              )}
            >
              {value === "all" ? "All Vehicles" : categoryLabels[value]}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="fleet-search" className="sr-only">Search the fleet</label>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gold" />
          <input
            id="fleet-search"
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setVisible(PAGE_SIZE); }}
            placeholder="Search the fleet"
            className="h-12 w-full rounded-[2px] border border-white/40 bg-black pl-11 pr-4 text-base text-white placeholder:text-muted hover:border-gold"
          />
        </div>
      </div>

      <p role="status" className="py-6 text-sm text-muted">
        {results.length === 0 ? "No vehicles found" : `Showing ${shown.length} of ${results.length} vehicles`}
      </p>

      {results.length > 0 ? (
        <ul ref={listRef} className="grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((vehicle) => (
            <li key={vehicle.slug} tabIndex={-1} className="hero-rise outline-none"><VehicleCard vehicle={vehicle} /></li>
          ))}
        </ul>
      ) : (
        <div className="max-w-xl py-12">
          <h2 className="display-3">No vehicles match your search</h2>
          <p className="mt-3 leading-relaxed text-white/75">
            Try another category or a shorter search. You can also tell us what you need and we will recommend a vehicle.
          </p>
          <Button variant="outline" className="mt-7" onClick={reset}>Clear Search and Filters</Button>
        </div>
      )}

      {shown.length < results.length && (
        <div className="mt-14 flex justify-center"><Button variant="outline" onClick={loadMore}>Load More Vehicles</Button></div>
      )}
    </div>
  );
}
