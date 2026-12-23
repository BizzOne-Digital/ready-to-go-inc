"use client";

import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { Button } from "@/components/ui/button";

/** Hidden from people and assistive technology; bots tend to fill it in. */
export const Honeypot = ({ ref }: { ref: RefObject<HTMLInputElement | null> }) => (
  <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
    <label>Leave this empty<input ref={ref} type="text" name="rtg_reference_code" tabIndex={-1} autoComplete="off" /></label>
  </div>
);

export const FormError = ({ show, message }: { show: boolean; message: string }) => (
  <div role="alert">
    {show && (
      <p className="flex items-start gap-3 border border-danger bg-white p-4 text-danger">
        <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />{message}
      </p>
    )}
  </div>
);

export const SubmitButton = ({ pending, children }: { pending: boolean; children: ReactNode }) => (
  <Button type="submit" variant="dark" disabled={pending} className="w-full sm:w-auto sm:min-w-56">
    {pending && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
    {pending ? "Sending" : children}
  </Button>
);

export function FormSuccess({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center" });
  }, []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="hero-rise border-t-2 border-gold bg-white p-8 outline-none md:p-12">
      <CircleCheck aria-hidden className="size-9 text-bronze" strokeWidth={1.25} />
      <h2 className="display-2 mt-5">{title}</h2>
      <div className="mt-4 max-w-[56ch] leading-[1.75] text-stone">{children}</div>
    </div>
  );
}
