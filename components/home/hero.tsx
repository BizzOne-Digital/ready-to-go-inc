import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { business } from "@/data/business";
import { images } from "@/data/images";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

export function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-black text-white">
      {/* Below the text on phones and tablets, full background on desktop */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-80 sm:h-[28rem] lg:inset-0 lg:h-auto">
        <Image
          src={images.heroHome}
          alt="Black executive sedan and luxury SUV outside a Manhattan hotel at dusk"
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 100vw, 152vw"
          className="object-cover object-[90%_center] lg:object-[72%_center]"
        />
        <div aria-hidden className="absolute inset-0 bg-linear-to-b from-black via-black/20 via-35% to-transparent lg:bg-linear-to-r lg:from-black/75 lg:via-black/35 lg:via-45% lg:to-transparent lg:to-70%" />
      </div>
      <div className="container-page flex flex-col pb-[19rem] pt-8 sm:pb-[26rem] sm:pt-12 lg:min-h-[min(calc(100svh-5rem),52rem)] lg:justify-center lg:py-20">
        <span aria-hidden className="rule-draw mb-7 block h-0.5 w-16 bg-gold" />
        <h1 className="display-1 max-w-[12em]" aria-label={business.headline}>
          {["Executive Limousine", "Service for High-End", "Clients"].map((line, i) => (
            <span key={line} aria-hidden className="hero-line"><span style={delay(0.08 + i * 0.1)}>{line}</span></span>
          ))}
        </h1>
        <p className="hero-rise mt-4 font-serif text-2xl italic text-white md:text-[1.75rem]" style={delay(0.35)}>{business.tagline}</p>
        <p className="hero-rise mt-4 max-w-[50ch] leading-relaxed text-white/85 md:text-lg" style={delay(0.42)}>
          Experience refined transportation where professionalism, reliability, and exceptional attention to detail define every journey.
        </p>
        <div className="hero-rise mt-7 flex flex-wrap gap-3 sm:gap-4" style={delay(0.5)}>
          <Button asChild className="px-4 sm:px-7"><Link href="/quote">Request a Quote</Link></Button>
          <Button asChild variant="outline" className="px-4 sm:px-7"><Link href="/fleet">Explore Our Fleet</Link></Button>
        </div>
      </div>
    </section>
  );
}
