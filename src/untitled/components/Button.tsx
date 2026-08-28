import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";

type Variant = "primary" | "secondary" | "tertiary";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  iconLeading?: ReactNode;
  iconTrailing?: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white shadow-xs hover:bg-brand-700 border border-brand-600",
  secondary:
    "bg-white text-gray-700 shadow-xs hover:bg-gray-50 border border-gray-300",
  tertiary: "bg-transparent text-gray-600 hover:bg-gray-100 border border-transparent",
};

const sizes: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm gap-1.5",
  md: "px-3.5 py-2.5 text-sm gap-2",
  lg: "px-4 py-2.5 text-base gap-2",
};

export function Button({
  variant = "primary",
  size = "md",
  iconLeading,
  iconTrailing,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cx(
        "inline-flex items-center justify-center rounded-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {iconLeading}
      {children}
      {iconTrailing}
    </button>
  );
}
