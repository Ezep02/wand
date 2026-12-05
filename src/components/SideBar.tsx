import { useLocation, Link } from "react-router";
import { cn } from "../lib/utils";
import { RiHome6Line } from "react-icons/ri";
import { IconType } from "react-icons/lib";
import { FaRegPenToSquare } from "react-icons/fa6";
import { FaRegFolderOpen } from "react-icons/fa";

type NavItem = {
  label: string;
  href: string;
  icon: IconType;
  badge?: number;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/", icon: RiHome6Line },
  { label: "Biblioteca", href: "/explorer", icon: FaRegFolderOpen },
  { label: "Nueva Nota", href: "/editor", icon: FaRegPenToSquare },
];

type SidebarProps = {
  orgName: string;
};

export function Sidebar({ }: SidebarProps) {
  const { pathname } = useLocation();

  return (
    <aside className="flex h-screen w-20 shrink-0 flex-col items-center justify-center bg-[#090909] border-r border-gray-200/4">
      <nav className="flex w-full flex-col gap-1">
        {NAV_ITEMS.map(({ label, href, icon: Icon, badge }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              to={href}
              title={label}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative grid h-12 w-full place-items-center transition-colors",
                isActive
                  ? "bg-linear-to-r from-zinc-100/6 to-transparent text-gray-200"
                  : "text-zinc-400 hover:text-zinc-700"
              )}
            >
              {/* Barra indicadora */}
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-0.5 rounded-r-full bg-zinc-900" />
              )}

              <span className="relative">
                <Icon className="text-xl" />
                {badge !== undefined && (
                  <span className="absolute -right-2 -top-2 grid min-w-4 place-items-center rounded-full bg-zinc-900 px-1 text-sm font-medium text-white">
                    {badge}
                  </span>
                )}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
