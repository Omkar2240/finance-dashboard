"use client";

import { Role, RoleContextType } from "@/types/roles";
import { createContext, useContext, useState, type ReactNode } from "react";


// create the context with a default value
const RoleContext = createContext<RoleContextType | undefined>(undefined);

// provider component that wraps our app
export function RoleProvider({ children }: { children: ReactNode }) {

  const [role, setRole] = useState<Role>("viewer");  // default 

  const isAdmin = role === "admin";

  return (
    <RoleContext.Provider value={{ role, setRole, isAdmin }}>
      {children}
    </RoleContext.Provider>
  );
}

// Custom hook to use the role context
export function useRole() {
  const context = useContext(RoleContext);

  // If someone tries to use this hook outside the provider, shows an error
  if (context === undefined) {
    throw new Error("useRole must be used within a RoleProvider");
  }

  return context;
}
