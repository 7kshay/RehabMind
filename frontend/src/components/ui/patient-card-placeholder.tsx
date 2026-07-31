import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

interface PatientCardPlaceholderProps {
  index?: number
  className?: string
}

export function PatientCardPlaceholder({
  index = 0,
  className,
}: PatientCardPlaceholderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: index * 0.07, ease: "easeOut" }}
      className={cn(
        "group flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-card transition-shadow hover:shadow-soft",
        className,
      )}
    >
      <div className="flex items-start gap-4">
        <div className="size-12 shrink-0 rounded-full bg-muted" />
        <div className="flex flex-1 flex-col gap-2.5 pt-1">
          <div className="h-3.5 w-2/5 rounded-full bg-muted" />
          <div className="h-2.5 w-3/5 rounded-full bg-muted/70" />
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-2.5 w-full rounded-full bg-muted/50" />
        <div className="h-2.5 w-4/5 rounded-full bg-muted/40" />
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
        <div className="h-2.5 w-24 rounded-full bg-muted/60" />
        <div className="size-8 rounded-lg bg-muted/50" />
      </div>
    </motion.div>
  )
}
