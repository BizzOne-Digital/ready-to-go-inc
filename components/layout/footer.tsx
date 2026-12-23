import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { business, navigation } from "@/data/business";
import { services } from "@/data/services";

const linkClass = "inline-flex min-h-9 items-center text-white/80 transition-colors hover:text-gold";

export function Footer() {
  return (
    <footer className="on-dark border-t border-gold/40 bg-black text-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.7fr_0.7fr_1fr_1.2fr] lg:gap-14">
        <div>
          <Logo />
          <p className="mt-4 max-w-[38ch] leading-relaxed text-muted">{business.description}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 text-xl">Explore</h2>
          <ul>
            {[...navigation.filter((n) => n.label !== "Services"), { label: "Request a Quote", href: "/quote" }].map(({ label, href }) => (
              <li key={href}><Link href={href} className={linkClass}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Services">
          <h2 className="mb-3 text-xl">Services</h2>
          <ul>
            {services.map(({ slug, title }) => (
              <li key={slug}><Link href={`/quote?service=${slug}`} className={linkClass}>{title}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-xl">Contact</h2>
          <ul>
            <li><a href={business.phoneHref} className={linkClass}>{business.phoneDisplay}</a></li>
            <li><a href={`mailto:${business.email}`} className={`${linkClass} break-all`}>{business.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="container-page">
        <p className="border-t border-white/15 py-6 text-sm text-muted">
          &copy; {new Date().getFullYear()} {business.name} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
