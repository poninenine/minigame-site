import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type PanelProps = HTMLAttributes<HTMLElement> & {
  as?: "section" | "article" | "div";
};

export function Panel({
  as: Tag = "section",
  className,
  ...props
}: PanelProps) {
  return <Tag className={cn("panel-base", className)} {...props} />;
}
