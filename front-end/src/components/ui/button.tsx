import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  " inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        smallLink:
          "text-black font-[Aeonik Pro TRIAL] text-[14px] hover:underline cursor-pointer ",
        donateNow:
          "text-white text-sm font-medium cursor-pointer font-[Aeonik Pro TRIAL] bg-gold hover:bg-gold/90 focus-visible:ring-gold/20 dark:focus-visible:ring-gold/40",
        makeADonation:
          "bg-gold text-white shadow-xs hover:bg-gold/90 focus-visible:ring-gold/20 dark:focus-visible:ring-gold/40 cursor-pointer",
        white:
          " px-[10px] bg-white text-secondary-foreground shadow-xs hover:bg-secondary/80 rounded-md text-sm cursor-pointer",
        default:
          "bg-white text-secondary-foreground shadow-xs hover:bg-secondary/80 rounded-md text-sm  cursor-pointer",
      },
      size: {
        small: "h-4",
        large: "h-8 w-27 ",
        large2: "h-8 w-[85px]",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "large",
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
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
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
