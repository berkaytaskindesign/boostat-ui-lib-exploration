import type { InputHTMLAttributes } from "react";
import { cx } from "../utils/cx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}

export function Input({ icon, className, ...props }: InputProps) {
  return (
    <div className="relative">
      {icon && (
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </span>
      )}
      <input
        className={cx(
          "w-full rounded-lg border border-gray-300 bg-white py-2 text-sm text-gray-900 shadow-xs placeholder:text-gray-500 focus:border-brand-300 focus:outline-none focus:ring-4 focus:ring-brand-100",
          icon ? "pl-10 pr-3" : "px-3",
          className,
        )}
        {...props}
      />
    </div>
  );
}
