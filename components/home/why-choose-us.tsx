import { CarFront, ListChecks, Route, ShieldCheck, UserRoundCheck, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { values } from "@/data/business";

const icons: Record<(typeof values)[number]["icon"], LucideIcon> = {
  chauffeur: UserRoundCheck,
  vehicle: CarFront,
  route: Route,
  detail: ListChecks,
  discretion: ShieldCheck,
};

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="on-dark section-y bg-black text-white">
      <div className="container-page grid gap-12 lg:grid-cols-[4fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="why-title">Why clients choose us</SectionHeading>
          <p className="mt-6 max-w-[40ch] text-[1.0625rem] leading-[1.75] text-muted">
            High standards, applied to the parts of the journey you notice and the parts you never have to.
          </p>
        </div>
        <ul className="border-t border-white/15">
          {values.map(({ icon, title, text }, i) => {
            const Icon = icons[icon];
            return (
              <li key={title} className="border-b border-white/15">
                <Reveal index={i} className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 py-7 md:grid-cols-[auto_1fr_1.2fr] md:items-center md:gap-x-7">
                  <Icon aria-hidden className="size-7 text-gold" strokeWidth={1.25} />
                  <h3 className="display-3">{title}</h3>
                  <p className="col-start-2 leading-relaxed text-white/75 md:col-start-3">{text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
