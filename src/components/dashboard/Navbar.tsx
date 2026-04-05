"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRoleStore } from "@/store/useRoleStore";
import { ThemeToggle } from "@/components/theme-toggle";
import { useSidebarStore } from "@/store/useSidebarStore";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon } from "@hugeicons/core-free-icons";

export default function Navbar() {
  const { role, setRole } = useRoleStore();
  const { toggleOpen } = useSidebarStore();

  return (
    <header className="bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 py-3 sm:py-4">
      <div className="flex items-center justify-between gap-3">
        {/* Left side: hamburger (mobile) + page title */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Hamburger - mobile only */}
          <button
            onClick={toggleOpen}
            aria-label="Open navigation menu"
            className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors shrink-0"
          >
            <HugeiconsIcon icon={Menu01Icon} className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-gray-100 truncate">
              Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 hidden sm:block">
              Welcome back, Omkar!
            </p>
          </div>
        </div>

        {/* Right side - theme toggle, role switcher and avatar */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {/* Theme toggle button */}
          <ThemeToggle />

          {/* Role switcher dropdown */}
          <Select value={role} onValueChange={(value) => setRole(value as "admin" | "viewer")}>
            <SelectTrigger className="w-28 sm:w-35 text-xs sm:text-sm">
              <SelectValue placeholder="Select Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="viewer">Viewer</SelectItem>
            </SelectContent>
          </Select>

          {/* User avatar */}
          <Avatar className="w-8 h-8 sm:w-10 sm:h-10">
            <AvatarImage src="https://github.com/shadcn.png" alt="User" />
            <AvatarFallback>OP</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
