"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ClipboardList, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { business, navigation } from "@/data/business";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import { cn } from "@/lib/utils";

const isCurrent = (href: string, pathname: string) =>
  href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href);

function BasketLink({ onClick }: { onClick?: () => void }) {
  const { slugs } = useQuoteBasket();
  const count = slugs.length;
  return (
    <Link
      href="/quote"
      onClick={onClick}
      aria-label={`Quote basket, ${count} ${count === 1 ? "vehicle" : "vehicles"}`}
      className="relative grid size-11 place-items-center text-white transition-colors hover:text-gold"
    >
      <ClipboardList aria-hidden className="size-5" strokeWidth={1.5} />
      {count > 0 && (
        <span aria-hidden className="absolute right-0.5 top-0.5 grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full bg-gold px-1 text-[0.6875rem] font-bold text-black">
          {count}
        </span>
      )}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "on-dark fixed inset-x-0 top-0 z-40 border-b bg-black text-white transition-colors duration-500",
          scrolled ? "border-gold/35" : "border-transparent",
        )}
      >
        <div className={cn("container-page flex items-center justify-between gap-4 transition-[height] duration-500 ease-lux", scrolled ? "h-16" : "h-20")}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {navigation.map(({ label, href }) => {
              const current = isCurrent(href, pathname);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={current ? "page" : undefined}
                  className="group relative flex min-h-11 items-center text-[0.9375rem] font-medium"
                >
                  {label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-0 bottom-1.5 h-px origin-left bg-gold transition-transform duration-300 ease-lux group-hover:scale-x-100",
                      current ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              );
            })}
            <div className="flex items-center gap-3">
              <BasketLink />
              <Button asChild variant="outline" size="sm"><Link href="/quote">Request a Quote</Link></Button>
            </div>
          </nav>

          <div className="flex items-center lg:hidden">
            <BasketLink />
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger aria-label="Open menu" className="-mr-2.5 grid size-11 place-items-center">
                <Menu aria-hidden className="size-6" strokeWidth={1.5} />
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Content
                  aria-describedby={undefined}
                  className="sheet on-dark fixed inset-0 z-50 flex flex-col overflow-y-auto bg-black text-white lg:hidden"
                >
                  <Dialog.Title className="sr-only">Menu</Dialog.Title>
                  <div className="container-page flex h-20 shrink-0 items-center justify-between">
                    <Logo onClick={close} />
                    <Dialog.Close aria-label="Close menu" className="-mr-2.5 grid size-11 place-items-center">
                      <X aria-hidden className="size-6" strokeWidth={1.5} />
                    </Dialog.Close>
                  </div>
                  <nav aria-label="Mobile" className="container-page flex flex-1 flex-col pb-10 pt-4">
                    {navigation.map(({ label, href }) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={close}
                        aria-current={isCurrent(href, pathname) ? "page" : undefined}
                        className="border-b border-white/15 py-5 font-serif text-4xl font-medium transition-colors hover:text-gold aria-[current]:text-gold"
                      >
                        {label}
                      </Link>
                    ))}
                    <div className="mt-auto grid gap-3 pt-10">
                      <Button asChild><Link href="/quote" onClick={close}>Request a Quote</Link></Button>
                      <Button asChild variant="outline">
                        <a href={business.phoneHref}><Phone aria-hidden className="size-4" />{business.phoneDisplay}</a>
                      </Button>
                    </div>
                  </nav>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </header>
      <div aria-hidden className="h-20 bg-black" />
    </>
  );
}
