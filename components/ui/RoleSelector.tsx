"use client";

import { UserRole } from "@/types";

interface RoleSelectorProps {
  currentRole: UserRole;
  onChange: (role: UserRole) => void;
}

const roles: { value: UserRole; label: string; icon: string; color: string }[] = [
  { value: "Admin", label: "Admin", icon: "🛡️", color: "text-purple-700 bg-purple-50 border-purple-300" },
  { value: "Operator", label: "Operator", icon: "⚙️", color: "text-blue-700 bg-blue-50 border-blue-300" },
  { value: "Viewer", label: "Viewer", icon: "👁️", color: "text-slate-700 bg-slate-50 border-slate-300" },
];

/**
 * RoleSelector — lets users switch between Admin / Operator / Viewer
 * for demo purposes (no real authentication).
 */
export function RoleSelector({ currentRole, onChange }: RoleSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Role:</span>
      <div className="flex gap-1">
        {roles.map((r) => (
          <button
            key={r.value}
            onClick={() => onChange(r.value)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
              currentRole === r.value
                ? r.color + " shadow-sm"
                : "text-slate-500 bg-white border-slate-200 hover:border-slate-300"
            }`}
          >
            <span>{r.icon}</span>
            {r.value}
          </button>
        ))}
      </div>
    </div>
  );
}
