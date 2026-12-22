import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Port of Falquor's ui/button.tsx. Same sizes, rounding and hover behaviour;
// the CTA (`default`) uses the Vlamaz yellow (--btn-cta) with warm dark-brown text (--btn-cta-text).
// The base has no font size: wrap labels in SmallText/MicroText/BaseText
// (ui/text.tsx) so the type scale stays centralised, as in Falquor.
const buttonVariants = cva(
  // Base: center content + normalize line-height + SVG alignment
  "inline-flex items-center justify-center cursor-pointer gap-2 whitespace-nowrap rounded-md font-medium leading-none transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:align-middle shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "rounded-2xl bg-[var(--background-primary)] text-[var(--btn-cta-text)] hover:brightness-110 hover:shadow-lg transition-all duration-200 ease-in-out px-6 font-semibold",
        gray: "rounded-2xl bg-muted border border-muted-foreground/5 text-muted-foreground hover:text-foreground transition-all duration-200 ease-in-out px-6 font-semibold",
        outline:
          "rounded-2xl border border-foreground/25 bg-transparent text-foreground hover:bg-accent hover:border-foreground/50 transition-all duration-200 ease-in-out px-6 font-semibold",
        ghost:
          "rounded-2xl bg-transparent text-foreground hover:bg-accent transition-all duration-200 ease-in-out",
        link: "text-primary underline-offset-4 hover:underline",
        "plain-link": "text-primary hover:text-primary/60",
      },
      size: {
        // Keep only fixed height + horizontal padding. No py-* here.
        default: "h-13 px-[20px] has-[>svg]:px-4",
        sm: "h-8 gap-1.5 px-3 has-[>svg]:px-2.5",
        md: "h-10 px-4 has-[>svg]:px-3",
        lg: "h-10 px-6 has-[>svg]:px-4",
        xl: "h-14 px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  fullWidth,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    fullWidth?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size }),
        fullWidth && "w-full",
        className,
      )}
      {...props}
    />
  );
}

export { Button, buttonVariants };
