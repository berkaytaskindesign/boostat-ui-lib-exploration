import type { ReactNode } from "react";
import { cx } from "../utils/cx";

type BadgeColor = "gray" | "brand" | "success" | "error" | "warning" | "purple" | "blue";

interface BadgeProps {
  children: ReactNode;
  color?: BadgeColor;
  size?: "sm" | "md";
  className?: string;
}

const colors: Record<BadgeColor, string> = {
  gray: "bg-gray-100 text-gray-700 ring-gray-200",
  brand: "bg-brand-50 text-brand-700 ring-brand-200",
  success: "bg-success-50 text-success-700 ring-success-100",
  error: "bg-error-50 text-error-700 ring-error-100",
  warning: "bg-warning-50 text-warning-500 ring-warning-50",
  purple: "bg-purple-50 text-purple-700 ring-purple-100",
  blue: "bg-blue-50 text-blue-700 ring-blue-100",
};

export function Badge({
  children,
  color = "gray",
  size = "sm",
  className,
}: BadgeProps) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-md font-medium ring-1 ring-inset",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-sm",
        colors[color],
        className,
      )}
    >
      {children}
    </span>
  );
}
