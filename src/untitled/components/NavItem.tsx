import type { ComponentProps } from "react";
import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { Icon } from "@shared/icon";
import { cx } from "../utils/cx";

const styles = {
  root: "group/item relative flex max-h-9 w-full cursor-pointer items-center rounded-md bg-white outline-none transition duration-100 ease-linear select-none hover:bg-gray-50 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
  rootSelected: "bg-gray-50 hover:bg-gray-100",
};

interface NavItemProps {
  href: string;
  icon: ComponentProps<typeof HugeiconsIcon>["icon"];
  current?: boolean;
  children: string;
}

export function NavItem({ href, icon, current = false, children }: NavItemProps) {
  return (
    <Link
      to={href}
      className={cx("group/item p-2", styles.root, current && styles.rootSelected)}
      aria-current={current ? "page" : undefined}
    >
      <Icon
        icon={icon}
        size={20}
        className={cx(
          "mr-2 shrink-0 text-gray-400 transition-colors group-hover/item:text-gray-500",
          current && "text-gray-500",
        )}
      />
      <span
        className={cx(
          "flex-1 truncate text-sm font-semibold text-gray-700 transition-colors group-hover/item:text-gray-900",
          current && "text-gray-900",
        )}
      >
        {children}
      </span>
    </Link>
  );
}
