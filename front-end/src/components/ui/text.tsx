import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textVariants = cva("whitespace-nowrap font-medium transition-colors", {
  variants: {
    font: {
      aenik: "font-family-[Aeonik_Pro_TRIAL]",
      beVietnam: "font-family-[Be_Vietnam_Pro]",
    },
    size: {
      h1: "text-[61px]",
      h2: "text-[22px]",
      t1: "text-[16px]",
      medium: "text-2xl",
      small: "text-sm",
      tiny: "text-xs",
    },
    color: {
      black: "text-[#1E1C15]",
      grey: "text-[#838383]",
      blue: "text-[#1E90FF]",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
  },
  defaultVariants: {
    font: "aenik",
    size: "medium",
    color: "black",
    align: "left",
  },
});

function Text({
  font,
  size,
  color,
  align,
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"p"> &
  VariantProps<typeof textVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "p";

  return (
    <Comp
      data-slot="text"
      className={cn(textVariants({ font, size, color, align,className }))}
      {...props}
    />
  );
}

export { Text, textVariants };
