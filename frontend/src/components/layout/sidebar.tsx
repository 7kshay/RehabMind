import { useState } from "react"
import {
  Activity,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Settings2,
  Users,
} from "lucide-react"
import { motion } from "framer-motion"

import { NavItem } from "@/components/ui/nav-item"
import { cn } from "@/lib/utils"
import { motionPresets } from "@/lib/motion"

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Patients", icon: Users, active: false },
  { label: "Sessions", icon: CalendarDays, active: false },
  { label: "Settings", icon: Settings2, active: false },
] as const

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <motion.aside
      {...motionPresets.slideInLeft}
      className={cn(
        "flex h-full shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 ease-out",
        collapsed ? "w-[4.5rem]" : "w-64",
      )}
    >
      <div
        className={cn(
          "flex h-16 items-center border-b border-sidebar-border",
          collapsed ? "justify-center px-3" : "gap-3 px-5",
        )}
      >
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-soft">
          <Activity className="size-4" strokeWidth={2.25} />
        </div>
        {!collapsed ? (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-sidebar-foreground">
              RehabMind
            </p>
            <p className="truncate text-xs text-muted-foreground">
              Clinical Platform
            </p>
          </div>
        ) : null}
      </div>

      <nav
        className={cn("flex flex-1 flex-col gap-1", collapsed ? "p-2" : "p-4")}
        aria-label="Primary"
      >
        {navigation.map(({ label, icon, active }) => (
          <NavItem
            key={label}
            label={label}
            icon={icon}
            active={active}
            collapsed={collapsed}
          />
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "flex w-full items-center rounded-xl text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground",
            collapsed ? "justify-center py-2.5" : "gap-3 px-3 py-2.5",
          )}
        >
          {collapsed ? (
            <ChevronRight className="size-4" strokeWidth={2} />
          ) : (
            <>
              <ChevronLeft className="size-4 shrink-0" strokeWidth={2} />
              <span className="text-sm font-medium">Collapse</span>
            </>
          )}
        </button>
      </div>
    </motion.aside>
  )
}
