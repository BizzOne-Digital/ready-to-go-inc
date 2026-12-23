"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { FormSuccess } from "@/components/forms/form-parts";
import { QuoteForm } from "@/components/forms/quote-form";
import { Button } from "@/components/ui/button";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import type { VehicleSummary } from "@/types";
import { QuoteBasket } from "./quote-basket";
import { QuoteSkeleton } from "./quote-skeleton";

interface Props {
  vehicles: VehicleSummary[];
  services: { slug: string; title: string }[];
}

const noop = () => () => {};

export function QuoteExperience({ vehicles, services }: Props) {
  const params = useSearchParams();
  const { slugs, clear } = useQuoteBasket();
  const [sent, setSent] = useState(false);
  // The saved basket is only known in the browser, and the form starts from it.
  const ready = useSyncExternalStore(noop, () => true, () => false);

  if (!ready) return <QuoteSkeleton />;

  if (sent) {
    return (
      <FormSuccess title="Your request is with us">
        <p>Thank you. We will review your journey and reply with a custom quote. Nothing is charged until you approve it.</p>
        <Button asChild variant="outlineDark" className="mt-7"><Link href="/">Return to Home</Link></Button>
      </FormSuccess>
    );
  }

  const isVehicle = (slug: string | null | undefined) => vehicles.some((v) => v.slug === slug);
  const requested = params.get("vehicle");
  const service = params.get("service");
  const initialVehicle = (isVehicle(requested) ? requested : slugs.find(isVehicle)) ?? "";
  const initialService = services.some((s) => s.slug === service) ? service! : "";

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_24rem] lg:items-start lg:gap-16">
      <div className="lg:sticky lg:top-24 lg:order-2"><QuoteBasket vehicles={vehicles} /></div>
      <div id="request" className="min-w-0">
        <QuoteForm
          // Following a link with another vehicle or service starts a matching form.
          key={`${requested}|${service}`}
          vehicles={vehicles}
          services={services}
          initialVehicle={initialVehicle}
          initialService={initialService}
          onSent={() => { clear(); setSent(true); }}
        />
      </div>
    </div>
  );
}
