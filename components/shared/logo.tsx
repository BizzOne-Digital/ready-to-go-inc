import Link from "next/link";
import { business } from "@/data/business";

/** Temporary typographic logo. Replace the contents once the official logo is supplied. */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex min-h-11 items-center gap-3 text-gold sm:gap-4">
      <span className="font-serif text-[2.1rem] font-medium leading-none tracking-[-0.09em]">RTG</span>
      <span aria-hidden className="h-6 w-px bg-gold/50" />
      <span className="whitespace-nowrap font-serif text-[0.9rem] font-medium uppercase tracking-[0.12em] sm:text-[1.05rem]">
        {business.wordmark}
        <span className="sr-only"> home</span>
      </span>
    </Link>
  );
}
