"use client";

import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import * as React from "react";

import { cn } from "@/lib/utils";

const DropdownMenu = DropdownMenuPrimitive.Root;
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

// shadcn-style content (same shape as FALQUOR's), using vlamaz colour tokens.
// `dropdown-pop` (globals.css) provides the fade/zoom/slide open + close animation.
const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "dropdown-pop z-[9500] min-w-[8rem] space-y-1 overflow-x-hidden overflow-y-auto rounded-2xl border border-[var(--background-2)] bg-[var(--background)] p-2 shadow-lg",
        "max-h-(--radix-dropdown-menu-content-available-height)",
        className,
      )}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
));
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;

const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex h-10 cursor-pointer select-none items-center gap-2 rounded-2xl px-3.5 py-1.5 text-sm font-medium text-[var(--foreground-3)] outline-none transition-colors",
      "data-[highlighted]:bg-[var(--background-2)] data-[highlighted]:text-[var(--foreground)]",
      "data-[active=true]:bg-[var(--background-2)] data-[active=true]:text-[var(--foreground)]",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className,
    )}
    {...props}
  />
));
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;

export {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
};
