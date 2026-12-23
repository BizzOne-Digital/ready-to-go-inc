import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-[2px] border px-7 text-[0.9375rem] font-semibold transition-[background-color,border-color,color,transform] duration-300 ease-lux active:translate-y-px disabled:opacity-60",
  {
    variants: {
      variant: {
        gold: "border-gold bg-gold text-black hover:border-gold-light hover:bg-gold-light",
        outline: "border-gold/80 text-white hover:border-gold hover:bg-gold hover:text-black",
        dark: "border-black bg-black text-white hover:border-gold hover:bg-gold hover:text-black",
        outlineDark: "border-ink/70 text-ink hover:bg-ink hover:text-white",
      },
      size: { default: "", sm: "min-h-11 px-5 text-sm" },
    },
    defaultVariants: { variant: "gold", size: "default" },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
