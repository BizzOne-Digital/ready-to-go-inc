import Image from "next/image";
import Link from "next/link";
import { GoldRule } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { images } from "@/data/images";

export function QuoteCta() {
  return (
    <section aria-labelledby="cta-title" className="on-dark relative isolate overflow-hidden bg-charcoal text-white">
      <Image src={images.ctaSkyline} alt="" fill sizes="100vw" className="-z-20 object-cover object-right" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/60 md:bg-transparent md:bg-linear-to-r md:from-black/70 md:via-black/35 md:to-transparent" />
      <div className="container-page flex flex-col items-start gap-8 py-16 md:py-24 lg:flex-row lg:items-end lg:gap-16">
        <div>
          <GoldRule className="mb-6" />
          <h2 id="cta-title" className="display-2 max-w-[22ch]">Your Journey Deserves the Exceptional.</h2>
        </div>
        <Button asChild><Link href="/quote">Request a Quote</Link></Button>
      </div>
    </section>
  );
}
