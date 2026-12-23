import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const GoldRule = ({ className }: { className?: string }) => (
  <span aria-hidden className={cn("block h-0.5 w-14 bg-gold", className)} />
);

export function SectionHeading({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <div className={className}>
      <GoldRule className="mb-6" />
      <h2 id={id} className="display-2">{children}</h2>
    </div>
  );
}
