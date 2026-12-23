"use client";

import { Check, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useQuoteBasket } from "@/hooks/use-quote-basket";

export function AddToQuote({ slug, name }: { slug: string; name: string }) {
  const { slugs, isFull, add, remove } = useQuoteBasket();
  const added = slugs.includes(slug);
  const blocked = isFull && !added;

  return (
    <div>
      <Button
        variant="outline"
        className="w-full"
        disabled={blocked}
        onClick={() => (added ? remove(slug) : add(slug))}
      >
        {added ? <Check aria-hidden className="size-4" /> : <Plus aria-hidden className="size-4" />}
        <span>
          {added ? "Added to Quote" : "Add to Quote"}
          <span className="sr-only">{added ? `, remove ${name}` : `, ${name}`}</span>
        </span>
      </Button>
      <p role="status" className="mt-3 min-h-6 text-sm text-white/80">
        {added && (
          <>In your quote basket. <Link href="/quote" className="font-semibold text-gold underline underline-offset-4">Review basket</Link></>
        )}
        {blocked && "Your basket is full. Remove a vehicle to add this one."}
      </p>
    </div>
  );
}
