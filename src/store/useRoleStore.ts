import { create } from "zustand";

type Role = "admin" | "viewer";

interface RoleStore {
  role: Role;
  setRole: (role: Role) => void;
  isAdmin: boolean;
}

export const useRoleStore = create<RoleStore>((set, get) => ({
  role: "admin",
  isAdmin: true,
  setRole: (role) =>
    set({
      role,
      isAdmin: role === "admin",
    }),
}));
