import { Link } from "react-router-dom";
import { Button } from "@heroui/react";
import { Icon } from "@shared/icon";
import {
  ArrowLeft01Icon,
  FlashIcon,
  Folder01Icon,
  Logout01Icon,
  Share01Icon,
  UserIcon,
} from "@shared/icons";

const navItems = [
  { label: "Projects", icon: Folder01Icon, to: "#" },
  { label: "Triggers", icon: FlashIcon, to: "#" },
  { label: "Shared", icon: Share01Icon, to: "/hero/" },
];

export function Sidebar() {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-gray-200 bg-white">
      <div className="px-6 py-5">
        <a href="/" className="text-xl font-bold text-gray-900 hover:text-gray-700">
          boostat
        </a>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const active = item.label === "Shared";
          return (
            <Link key={item.label} to={item.to} className="block">
              <Button
                variant={active ? "secondary" : "ghost"}
                className={`relative w-full justify-start gap-3 ${
                  active ? "bg-gray-50 font-medium text-gray-900" : "text-gray-600"
                }`}
              >
                {active && (
                  <span className="absolute right-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-l bg-blue-600" />
                )}
                <Icon icon={item.icon} size={16} />
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-gray-200 px-3 py-4 space-y-1">
        <Button variant="ghost" className="w-full justify-start gap-3 text-gray-600">
          <Icon icon={UserIcon} size={16} />
          Profile
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-3 text-red-600">
          <Icon icon={Logout01Icon} size={16} />
          Log Out
        </Button>
        <a href="/" className="mt-2 block">
          <Button
            variant="secondary"
            className="w-full justify-start gap-2 text-gray-700"
          >
            <Icon icon={ArrowLeft01Icon} size={16} />
            All demos
          </Button>
        </a>
      </div>
    </aside>
  );
}

export function DemoShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col bg-gray-50">{children}</div>
    </div>
  );
}

export function AppFooter() {
  return (
    <footer className="mt-auto flex items-center justify-between border-t border-gray-200 bg-white px-8 py-4 text-sm text-gray-500">
      <span>© 2026 All Rights Reserved.</span>
      <a href="#" className="hover:text-gray-700">
        Cookies
      </a>
    </footer>
  );
}
