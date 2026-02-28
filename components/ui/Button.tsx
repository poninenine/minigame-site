import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const variantClasses = {
  solid: "btn-solid",
  outline: "btn-outline"
};

export type ButtonVariant = keyof typeof variantClasses;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function buttonClass(
  variant: ButtonVariant = "solid",
  className?: string
): string {
  return cn("btn-base", variantClasses[variant], className);
}

export function Button({
  variant = "solid",
  className,
  ...props
}: ButtonProps) {
  return <button className={buttonClass(variant, className)} {...props} />;
}
