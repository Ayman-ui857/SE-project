"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { UserRole } from "@/types";
import { Navbar } from "@/components/layout/Navbar";

interface AppContextType {
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  currentUser: string;
}

const AppContext = createContext<AppContextType>({
  currentRole: "Viewer",
  setRole: () => {},
  currentUser: "Alice (Admin)",
});

export function useApp() {
  return useContext(AppContext);
}

// Maps roles to display names for the demo
const roleUsers: Record<UserRole, string> = {
  Admin: "Alice (Admin)",
  Operator: "Bob (Operator)",
  Viewer: "Charlie (Viewer)",
};

/**
 * AppProvider — wraps the entire app, providing role state and the Navbar.
 */
export function AppProvider({ children }: { children: ReactNode }) {
  const [currentRole, setCurrentRole] = useState<UserRole>("Viewer");

  const setRole = (role: UserRole) => setCurrentRole(role);
  const currentUser = roleUsers[currentRole];

  return (
    <AppContext.Provider value={{ currentRole, setRole, currentUser }}>
      <Navbar currentRole={currentRole} onRoleChange={setRole} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">{children}</main>
    </AppContext.Provider>
  );
}
