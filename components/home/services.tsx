import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y bg-ivory">
      <div className="container-page">
        <SectionHeading id="services-title" className="mb-10 md:mb-12">Tailored to Every Occasion</SectionHeading>
        <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <li key={service.slug}>
              <Reveal index={i} className="h-full">
                <Link href={`/quote?service=${service.slug}`} className="group flex h-full flex-col">
                  <div className="relative aspect-3/2 overflow-hidden bg-charcoal">
                    <Image
                      src={service.image.src}
                      alt={service.image.alt}
                      fill
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"
                      className="object-cover transition-transform duration-700 ease-lux group-hover:scale-105"
                    />
                  </div>
                  <h3 className="display-3 mt-5">{service.title}</h3>
                  <p className="mb-4 mt-2 leading-relaxed text-stone">{service.description}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 self-start border-b border-bronze pb-0.5 text-sm font-semibold">
                    Request a Quote
                    <ChevronRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
