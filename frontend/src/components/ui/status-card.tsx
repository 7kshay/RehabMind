import type { LucideIcon } from "lucide-react"
import { motion } from "framer-motion"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface StatusCardProps {
  title: string
  icon: LucideIcon
  status: "Idle" | "Waiting"
  index?: number
  className?: string
}

export function StatusCard({
  title,
  icon: Icon,
  status,
  index = 0,
  className,
}: StatusCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.06, ease: "easeOut" }}
      className={cn(
        "flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-soft",
        className,
      )}
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
        <Icon className="size-4" strokeWidth={2} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">{title}</p>
        <Badge variant={status === "Idle" ? "idle" : "secondary"} className="mt-1.5">
          {status}
        </Badge>
      </div>
    </motion.div>
  )
}
