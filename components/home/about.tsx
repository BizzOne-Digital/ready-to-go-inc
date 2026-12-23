import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { images } from "@/data/images";

export function About() {
  return (
    <section aria-labelledby="about-title" className="bg-ivory">
      <div className="container-page grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <Reveal>
          <SectionHeading id="about-title">Travel, Elevated.</SectionHeading>
          <p className="mt-6 max-w-[56ch] text-[1.0625rem] leading-[1.75] text-stone">
            At Ready To Go Inc., we believe exceptional transportation extends beyond the journey itself. Our approach is built on
            professionalism, reliability, and uncompromising standards. Every experience is thoughtfully managed to reflect the
            expectations of our discerning clientele.
          </p>
        </Reveal>
        <Reveal index={1} className="relative aspect-3/2 overflow-hidden">
          <Image
            src={images.aboutChauffeur}
            alt="Chauffeur in a black suit opening a sedan door for a business executive"
            fill
            sizes="(min-width: 1024px) 56vw, 92vw"
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}
