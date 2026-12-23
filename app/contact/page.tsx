import { Mail, Phone, UserRound } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { business } from "@/data/business";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Our Chauffeur Team | Ready To Go Inc.",
  description:
    "Call, email, or message Ready To Go Inc. about corporate transportation, airport transfers, and luxury chauffeur service in New York and the Hamptons.",
  path: "/contact",
});

const details = [
  { icon: UserRound, label: "Contact", value: business.contactPerson },
  { icon: Phone, label: "Phone", value: business.phoneDisplay, href: business.phoneHref },
  { icon: Mail, label: "Email", value: business.email, href: `mailto:${business.email}` },
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" text="Speak with us directly about an upcoming journey, a standing arrangement, or a special occasion." image={images.heroContact} imagePosition="object-[88%_top]" />
      <div className="container-page grid gap-14 py-14 md:py-20 lg:grid-cols-[4fr_7fr] lg:gap-20">
        <section aria-labelledby="details-title">
          <SectionHeading id="details-title">Speak with us</SectionHeading>
          <ul className="mt-8 border-t border-ink/20">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-5 border-b border-ink/20 py-5">
                <Icon aria-hidden className="size-6 shrink-0 text-bronze" strokeWidth={1.25} />
                <div className="min-w-0">
                  <p className="text-sm text-stone">{label}</p>
                  {href ? (
                    <a href={href} className="inline-block py-1 font-semibold underline decoration-bronze underline-offset-4 [overflow-wrap:anywhere] hover:decoration-2">{value}</a>
                  ) : (
                    <p className="py-1 font-semibold">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="on-dark mt-10 bg-charcoal p-7 text-white">
            <h3 className="display-3">Planning a journey?</h3>
            <p className="mb-6 mt-3 leading-relaxed text-white/80">Send your itinerary through the quote form so we can price it accurately.</p>
            <Button asChild><Link href="/quote">Request a Quote</Link></Button>
          </div>
        </section>
        <section aria-labelledby="form-title" className="min-w-0">
          <SectionHeading id="form-title" className="mb-8">Send a message</SectionHeading>
          <ContactForm />
        </section>
      </div>
    </>
  );
}
