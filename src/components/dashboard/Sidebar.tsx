"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useCallback, useEffect } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  DashboardSquare01Icon,
  CreditCardIcon,
  BulbIcon,
  MoneyBag01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { useSidebarStore } from "@/store/useSidebarStore";
import { cn } from "@/lib/utils";

const SIDEBAR_EXPANDED_W = 256;
const SIDEBAR_COLLAPSED_W = 64;
const MIN_W = 180;
const MAX_W = 320;

const navItems = [
  { name: "Dashboard", href: "/", icon: DashboardSquare01Icon },
  { name: "Transactions", href: "/transactions", icon: CreditCardIcon }
];

export default function Sidebar() {
  const pathname = usePathname();
  const { isOpen, setOpen, isCollapsed, toggleCollapsed } = useSidebarStore();

  // Draggable width state (desktop only)
  const sidebarRef = useRef<HTMLElement>(null);
  const dragWidthRef = useRef(SIDEBAR_EXPANDED_W);
  const isDragging = useRef(false);

  const startDrag = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    isDragging.current = true;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    const onMouseMove = (ev: MouseEvent) => {
      if (!isDragging.current || !sidebarRef.current) return;
      const newW = Math.min(MAX_W, Math.max(MIN_W, ev.clientX));
      dragWidthRef.current = newW;
      sidebarRef.current.style.width = `${newW}px`;
    };

    const onMouseUp = () => {
      isDragging.current = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  }, []);

  // Reset drag width when collapsed state changes
  useEffect(() => {
    if (sidebarRef.current) {
      sidebarRef.current.style.width = "";
      dragWidthRef.current = SIDEBAR_EXPANDED_W;
    }
  }, [isCollapsed]);

  // Close mobile drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);

  const sidebarContent = (isMobile: boolean) => (
    <>
      {/* Logo + Collapse Toggle */}
      <div className={cn(
        "flex items-center mb-8 transition-all duration-300",
        isCollapsed && !isMobile ? "justify-center" : "justify-between"
      )}>
        <div className={cn(
          "flex items-center gap-2 overflow-hidden transition-all duration-300",
          isCollapsed && !isMobile ? "w-0 opacity-0" : "w-auto opacity-100"
        )}>
          <HugeiconsIcon icon={MoneyBag01Icon} className="w-6 h-6 text-green-600 dark:text-green-400 shrink-0" />
          <span className="text-xl font-bold text-gray-800 dark:text-gray-100 whitespace-nowrap">
            FinanceApp
          </span>
        </div>

        {/* Show just the icon when collapsed */}
        {(isCollapsed && !isMobile) && (
          <HugeiconsIcon
            icon={MoneyBag01Icon}
            className="w-6 h-6 text-green-600 dark:text-green-400 mx-auto"
          />
        )}

        {/* Collapse button (desktop only) */}
        {!isMobile && (
          <button
            onClick={toggleCollapsed}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={cn(
              "p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors shrink-0",
              isCollapsed && "mx-auto"
            )}
          >
            <HugeiconsIcon
              icon={isCollapsed ? ArrowRight01Icon : ArrowLeft01Icon}
              className="w-4 h-4"
            />
          </button>
        )}
      </div>

      {/* Navigation links */}
      <nav className="space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              title={isCollapsed && !isMobile ? item.name : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all duration-200",
                isCollapsed && !isMobile ? "justify-center px-0" : "",
                isActive
                  ? "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-800 dark:hover:text-gray-100"
              )}
            >
              <HugeiconsIcon icon={item.icon} className="w-5 h-5 shrink-0" />
              <span className={cn(
                "transition-all duration-300 whitespace-nowrap overflow-hidden",
                isCollapsed && !isMobile ? "w-0 opacity-0" : "w-auto opacity-100"
              )}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );

  return (
    <>
      {/* ── MOBILE BACKDROP ── */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── MOBILE SLIDE-OVER DRAWER ── */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-full bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800",
          "p-4 transition-transform duration-300 ease-in-out md:hidden",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
        style={{ width: `${SIDEBAR_EXPANDED_W}px` }}
        aria-label="Mobile navigation"
      >
        {sidebarContent(true)}
      </aside>

      {/* ── DESKTOP SIDEBAR ── */}
      <aside
        ref={sidebarRef}
        className={cn(
          "relative hidden md:flex flex-col",
          "bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800",
          "min-h-screen p-4 transition-[width] duration-300 ease-in-out shrink-0",
          isCollapsed ? `w-[${SIDEBAR_COLLAPSED_W}px]` : `w-[${SIDEBAR_EXPANDED_W}px]`
        )}
        style={{ width: isCollapsed ? `${SIDEBAR_COLLAPSED_W}px` : `${SIDEBAR_EXPANDED_W}px` }}
        aria-label="Desktop navigation"
      >
        {sidebarContent(false)}

        {/* ── DRAG HANDLE ── */}
        {!isCollapsed && (
          <div
            onMouseDown={startDrag}
            className={cn(
              "absolute top-0 right-0 h-full w-1.5 cursor-col-resize z-10",
              "hover:bg-green-400/40 active:bg-green-500/60 transition-colors group"
            )}
            aria-hidden="true"
          >
            {/* visual indicator dots */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity pr-0.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="w-1 h-1 rounded-full bg-green-500" />
              ))}
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
