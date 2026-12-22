"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { JSX } from "react";

/**
 * Port of Falquor's ui/text.tsx — keep it in sync so the type scale can follow.
 *
 * Responsive type scale (Notion style, clamp-based)
 * - "title"    → page H1
 * - "subtitle" → section H2
 * - "sm"       → subtitles/labels (button labels)
 * - "base"     → body text / description
 * - "xs"       → microcopy
 * - "eyebrow"  → kicker above titles
 */
const textVariants = cva("", {
  variants: {
    variant: {
      "kiosk-base": "text-2xl tracking-wide text-[var(--secondary-foreground)]",
      "kiosk-label":
        "text-xl font-medium text-[var(--muted-foreground)] tracking-wide",
      "kiosk-sm":
        "text-xl font-normal text-[var(--muted-foreground)] tracking-wide",
      "kiosk-xs":
        "text-lg font-normal text-[var(--muted-foreground)] font-medium tracking-wide",
      title:
        "text-[clamp(24px,calc(2vw+18px),32px)] font-semibold leading-[1.25] tracking-tight",
      subtitle:
        "text-[clamp(20px,calc(1.5vw+14px),24px)] font-semibold leading-[1.35] tracking-tight",
      label:
        "text-[clamp(14px,calc(0.4vw+13px),15px)] font-medium leading-[1.45]",
      base: "text-[clamp(14px,calc(0.6vw+12px),16px)] leading-[1.55] tracking-wide text-[var(--secondary-foreground)]",
      sm: "text-[clamp(12.5px,calc(0.35vw+11.5px),13.5px)] font-normal leading-[1.5] text-[var(--muted-foreground)] tracking-wide",
      xs: "text-[12px] font-normal leading-[1.55] text-[var(--muted-foreground)] font-medium tracking-wide",
      eyebrow:
        "text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--muted-foreground)]",
    },
    color: {
      default: "", // adds no class => does not override the variant's colours
      inherit: "text-inherit", // take the colour of the parent (e.g. a button)
      black: "text-[#1a1a1a]",
      gray: "text-[#5f6366]",
      body: "text-[#5f6366]",
      muted: "text-[#6b7280]",
      primary: "text-[var(--btn-cta)]",
      red: "text-destructive",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
      justify: "text-justify",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
    uppercase: { true: "uppercase", false: "" },
    italic: { true: "italic", false: "" },
    truncate: { true: "truncate", false: "" },
  },
  defaultVariants: {
    variant: "base",
    color: "default",
    align: "left",
    uppercase: false,
    italic: false,
    truncate: false,
  },
});

export interface TextProps
  extends
    Omit<React.HTMLAttributes<HTMLElement>, "color">,
    VariantProps<typeof textVariants> {
  asChild?: boolean;
  useSpan?: boolean;
}

export function Text({
  asChild,
  variant,
  color,
  align,
  weight,
  uppercase,
  italic,
  truncate,
  useSpan = true,
  className,
  ...props
}: TextProps) {
  let DefaultTag: keyof JSX.IntrinsicElements = "p";
  if (variant === "title") DefaultTag = "h1";
  else if (variant === "subtitle") DefaultTag = "h2";
  else if (variant === "eyebrow") DefaultTag = "p";
  else if (
    (variant === "base" ||
      variant === "sm" ||
      variant === "xs" ||
      variant === "kiosk-base" ||
      variant === "kiosk-label" ||
      variant === "kiosk-sm" ||
      variant === "kiosk-xs") &&
    useSpan
  )
    DefaultTag = "span";
  else DefaultTag = "p";

  const Comp = asChild ? Slot : (DefaultTag as any);

  return (
    <Comp
      className={cn(
        textVariants({
          variant,
          color,
          align,
          weight,
          uppercase,
          italic,
          truncate,
        }),
        className,
      )}
      {...props}
    />
  );
}

/* Ergonomic sugar */
export const Title = ({ useSpan = true, ...p }: TextProps) => (
  <Text useSpan={useSpan} variant="title" {...p} />
);
export const Subtitle = ({ useSpan = true, ...p }: TextProps) => (
  <Text useSpan={useSpan} variant="subtitle" {...p} />
);
export const Eyebrow = ({ useSpan = true, ...p }: TextProps) => (
  <Text useSpan={useSpan} variant="eyebrow" {...p} />
);
export const BaseText = ({ useSpan = true, ...p }: TextProps) => (
  <Text variant="base" useSpan={useSpan} {...p} />
);
export const SmallText = ({ useSpan = true, ...p }: TextProps) => (
  <Text variant="sm" useSpan={useSpan} {...p} />
);
export const MicroText = ({ useSpan = true, ...p }: TextProps) => (
  <Text variant="xs" useSpan={useSpan} {...p} />
);
export const KioskBaseText = ({ useSpan = true, ...p }: TextProps) => (
  <Text variant="kiosk-base" useSpan={useSpan} {...p} />
);
export const KioskLabelText = ({ useSpan = true, ...p }: TextProps) => (
  <Text variant="kiosk-label" useSpan={useSpan} {...p} />
);
export const KioskSmallText = ({ useSpan = true, ...p }: TextProps) => (
  <Text variant="kiosk-sm" useSpan={useSpan} {...p} />
);
export const KioskMicroText = ({ useSpan = true, ...p }: TextProps) => (
  <Text variant="kiosk-xs" useSpan={useSpan} {...p} />
);

type ErrorTextProps = {
  message?: string;
  id?: string;
  className?: string;
  children?: React.ReactNode;
  useSpan?: boolean;
  isKiosk?: boolean;
};

/** Renders a red, small error line with good a11y defaults */
export function ErrorText({
  message,
  id,
  useSpan,
  className,
  children,
  isKiosk,
}: ErrorTextProps) {
  const content = message ?? children;
  if (!content) return null;
  if (isKiosk)
    return (
      <KioskMicroText
        useSpan={useSpan}
        id={id}
        color="red"
        className={cn("pl-3.5", className)}
        role="alert"
        aria-live="polite"
      >
        {content}
      </KioskMicroText>
    );
  return (
    <SmallText
      useSpan={useSpan}
      id={id}
      color="red"
      className={cn("pl-3.5 text-xs", className)}
      role="alert"
      aria-live="polite"
    >
      {content}
    </SmallText>
  );
}
