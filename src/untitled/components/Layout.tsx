import type { ReactNode } from "react";
import { Icon } from "@shared/icon";
import { Notification03Icon } from "@shared/icons";
import { cx } from "../utils/cx";

interface BreadcrumbsProps {
  items: { label: string; href?: string }[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500">
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-2">
          {i > 0 && <span className="text-gray-300">/</span>}
          {item.href ? (
            <a href={item.href} className="hover:text-gray-700">
              {item.label}
            </a>
          ) : (
            <span className={i === items.length - 1 ? "text-gray-700" : ""}>
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function Avatar({
  initials,
  className,
}: {
  initials: string;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-sm font-semibold text-white",
        className,
      )}
    >
      {initials}
    </div>
  );
}

export function Checkbox({
  checked,
  onChange,
  indeterminate,
}: {
  checked: boolean;
  onChange: () => void;
  indeterminate?: boolean;
}) {
  return (
    <input
      type="checkbox"
      checked={checked}
      ref={(el) => {
        if (el) el.indeterminate = !!indeterminate;
      }}
      onChange={onChange}
      className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
    />
  );
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}) {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="rounded-md px-2 py-1 hover:bg-gray-100 disabled:opacity-40"
      >
        ‹
      </button>
      <span>
        Page {page} of {totalPages}
      </span>
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="rounded-md px-2 py-1 hover:bg-gray-100 disabled:opacity-40"
      >
        ›
      </button>
    </div>
  );
}

export function AppFooter() {
  return (
    <footer className="mt-auto flex items-center justify-between border-t border-gray-200 px-8 py-4 text-sm text-gray-500">
      <span>© 2026 All Rights Reserved.</span>
      <a href="#" className="hover:text-gray-700">
        Cookies
      </a>
    </footer>
  );
}

export function PageHeader({
  breadcrumbs,
  title,
  actions,
  search,
  avatar,
}: {
  breadcrumbs: { label: string; href?: string }[];
  title: string;
  actions?: ReactNode;
  search?: ReactNode;
  avatar?: ReactNode;
}) {
  return (
    <header className="border-b border-gray-200 bg-white px-8 py-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="mt-2 text-2xl font-semibold text-gray-900">{title}</h1>
        </div>
        <div className="flex items-center gap-3">
          {search}
          <button
            type="button"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Notifications"
          >
            <Icon icon={Notification03Icon} size={20} />
          </button>
          {avatar}
        </div>
      </div>
      {actions && <div className="flex justify-end gap-3">{actions}</div>}
    </header>
  );
}
