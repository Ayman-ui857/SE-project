"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRole } from "@/types";
import { RoleSelector } from "@/components/ui/RoleSelector";

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

const navItems = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/patches", label: "Patches", icon: "🔧" },
  { href: "/logs", label: "Audit Logs", icon: "📋" },
];

/**
 * Navbar — top navigation bar with role switcher.
 */
export function Navbar({ currentRole, onRoleChange }: NavbarProps) {
  const pathname = usePathname();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center text-white text-sm font-bold shadow">
            SP
          </div>
          <span className="font-bold text-slate-800 text-base leading-tight hidden sm:block">
            SecurePatch<br />
            <span className="text-xs font-normal text-slate-500">Manager</span>
          </span>
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  active
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Role selector */}
        <RoleSelector currentRole={currentRole} onChange={onRoleChange} />
      </div>
    </header>
  );
}
