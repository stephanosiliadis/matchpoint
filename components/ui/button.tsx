import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-atp-navy text-white hover:bg-atp-dark-blue focus-visible:ring-atp-light-blue",
        accent:
          "bg-tennis-ball text-atp-navy font-semibold hover:bg-tennis-ball-dark focus-visible:ring-atp-navy",
        destructive:
          "bg-loss text-white hover:bg-loss/90 focus-visible:ring-loss",
        outline:
          "border border-border bg-transparent hover:bg-off-white text-charcoal focus-visible:ring-atp-light-blue",
        secondary:
          "bg-atp-dark-blue text-white hover:bg-atp-navy focus-visible:ring-atp-light-blue",
        ghost: "hover:bg-off-white text-charcoal focus-visible:ring-atp-light-blue",
        link: "text-atp-light-blue underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-12 rounded-md px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
