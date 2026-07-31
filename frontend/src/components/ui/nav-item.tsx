import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

interface NavItemProps {
  label: string
  icon: LucideIcon
  active?: boolean
  collapsed?: boolean
  onClick?: () => void
}

export function NavItem({
  label,
  icon: Icon,
  active = false,
  collapsed = false,
  onClick,
}: NavItemProps) {
  return (
    <button
      type="button"
      title={collapsed ? label : undefined}
      aria-current={active ? "page" : undefined}
      aria-label={label}
      onClick={onClick}
      className={cn(
        "flex w-full items-center rounded-xl text-sm font-medium transition-colors",
        collapsed ? "justify-center px-0 py-2.5" : "gap-3 px-3 py-2.5",
        active
          ? "bg-sidebar-accent text-sidebar-primary shadow-soft"
          : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground",
      )}
    >
      <Icon className="size-4 shrink-0" strokeWidth={2} />
      {!collapsed ? <span className="truncate">{label}</span> : null}
    </button>
  )
}
