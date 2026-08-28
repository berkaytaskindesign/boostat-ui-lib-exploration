import { Link } from "react-router-dom";
import { Icon } from "@shared/icon";
import {
  ArrowLeft01Icon,
  FlashIcon,
  Folder01Icon,
  Logout01Icon,
  Share01Icon,
  UserIcon,
} from "@shared/icons";
import { cx } from "../utils/cx";

const navItems = [
  { label: "Projects", icon: Folder01Icon, to: "#" },
  { label: "Triggers", icon: FlashIcon, to: "#" },
  { label: "Shared", icon: Share01Icon, to: "/untitled/" },
];

export function Sidebar() {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-gray-200 bg-white">
      <div className="px-6 py-5">
        <a href="/" className="text-xl font-bold text-gray-900 hover:text-gray-700">
          boostat
        </a>
      </div>

      <nav className="flex-1 px-3">
        {navItems.map((item) => {
          const active = item.label === "Shared";
          return (
            <Link
              key={item.label}
              to={item.to}
              className={cx(
                "relative mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-gray-50 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
              )}
            >
              {active && (
                <span className="absolute right-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-l bg-brand-600" />
              )}
              <Icon icon={item.icon} size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-gray-200 px-3 py-4">
        <a
          href="#"
          className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
        >
          <Icon icon={UserIcon} size={18} />
          Profile
        </a>
        <a
          href="#"
          className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-error-600 hover:bg-error-50"
        >
          <Icon icon={Logout01Icon} size={18} />
          Log Out
        </a>
        <a
          href="/"
          className="mt-2 flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          <Icon icon={ArrowLeft01Icon} size={16} />
          All demos
        </a>
      </div>
    </aside>
  );
}

export function DemoShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col">{children}</div>
    </div>
  );
}
