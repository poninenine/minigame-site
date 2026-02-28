import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const toneClasses = {
  teal: "badge-teal",
  red: "badge-red",
  sand: "badge-sand",
  black: "badge-black"
};

export type BadgeTone = keyof typeof toneClasses;

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone;
};

export function Badge({
  tone = "sand",
  className,
  ...props
}: BadgeProps) {
  return (
    <span className={cn("badge-base", toneClasses[tone], className)} {...props} />
  );
}
