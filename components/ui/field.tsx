import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-[2px] border border-edge bg-white px-4 text-base text-ink placeholder:text-stone transition-colors duration-200 hover:border-ink focus-visible:border-ink focus-visible:outline-offset-0 aria-invalid:border-danger";

export const Input = ({ className, ...props }: ComponentProps<"input">) => (
  <input className={cn(control, "h-12 min-w-0 appearance-none", className)} {...props} />
);

export const Textarea = ({ className, ...props }: ComponentProps<"textarea">) => (
  <textarea className={cn(control, "min-h-32 resize-y py-3 leading-relaxed", className)} {...props} />
);

export const Select = ({ className, ...props }: ComponentProps<"select">) => (
  <select
    className={cn(
      control,
      "h-12 min-w-0 appearance-none bg-[url('/chevron.svg')] bg-[length:1rem] bg-[position:right_1rem_center] bg-no-repeat pr-11",
      className,
    )}
    {...props}
  />
);

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: (aria: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
}

export function Field({ id, label, error, hint, optional, className, children }: FieldProps) {
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}
        {optional && <span className="font-normal text-stone"> (optional)</span>}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": describedBy })}
      {hint && <p id={`${id}-hint`} className="mt-2 text-sm text-stone">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-2 text-sm font-medium text-danger">{error}</p>}
    </div>
  );
}
