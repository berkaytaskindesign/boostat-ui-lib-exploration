import { Icon } from "@shared/icon";
import {
  ArrowLeft01Icon,
  FlashIcon,
  Folder01Icon,
  Logout01Icon,
  Share01Icon,
  UserIcon,
} from "@shared/icons";
import { NavItem } from "./NavItem";

const navItems = [
  { id: "projects", label: "Projects", icon: Folder01Icon, to: "#" },
  { id: "triggers", label: "Triggers", icon: FlashIcon, to: "#" },
  { id: "shared", label: "Shared", icon: Share01Icon, to: "/untitled/" },
];

export function Sidebar() {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-gray-200 bg-white">
      <div className="border-b border-gray-200 px-6 py-5">
        <a href="/" className="text-xl font-bold text-gray-900 hover:text-gray-700">
          boostat
        </a>
      </div>

      <nav className="flex-1 px-3 pt-4">
        <ul className="flex flex-col gap-px">
          {navItems.map((item) => (
            <li key={item.id}>
              <NavItem
                href={item.to}
                icon={item.icon}
                current={item.id === "shared"}
              >
                {item.label}
              </NavItem>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-gray-200 px-3 py-4">
        <ul className="flex flex-col gap-px">
          <li>
            <NavItem href="#" icon={UserIcon}>
              Profile
            </NavItem>
          </li>
          <li>
            <a
              href="#"
              className="group/item relative flex max-h-9 w-full cursor-pointer items-center rounded-md p-2 transition duration-100 ease-linear select-none hover:bg-error-50"
            >
              <Icon icon={Logout01Icon} size={20} className="mr-2 shrink-0 text-error-600" />
              <span className="flex-1 text-sm font-semibold text-error-600">Log Out</span>
            </a>
          </li>
        </ul>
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
