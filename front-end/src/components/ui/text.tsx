import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textVariants = cva(
  {
    /*"whitespace-nowrap"*/
  },
  {
    variants: {
      font: {
        aenik: "font-family-[Aeonik_Pro_TRIAL]",
        beVietnam: "font-beVietnam",
        test: "font-family-[Courier_New,_Courier,_monospace]"
      },
      size: {
        h1: "text-[61px]",
        h2: "text-[22px]",
        numbers: "text-[44px]",
        t1: "text-[16px]",
        t2: "text-[14px]",
        buttons: "text-[12px]",
      },
      color: {
        black: "text-[#1E1C15]",
        grey: "text-[#838383]",
        lightGrey: "text-[#CCCCCC]",
        blue: "text-[#1E90FF]",
        white: "text-[#FFFFFF]",
        gold: "text-[#F5BE39]",
        goldGradient:
          "bg-gradient-to-l from-[#C2860A] to-[#F8D07C] bg-clip-text text-transparent", // gradient gold
      },
      align: {
        left: "text-left",
        center: "text-center",
        right: "text-right",
      },
    },
    defaultVariants: {
      font: "aenik",
      size: "h1",
      color: "black",
      align: "left",
    },
  }
);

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
      className={cn(textVariants({ font, size, color, align, className }))}
      {...props}
    />
  );
}

export { Text, textVariants };
