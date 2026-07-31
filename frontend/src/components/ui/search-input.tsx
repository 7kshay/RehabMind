import { Search } from "lucide-react"

import { cn } from "@/lib/utils"

interface SearchInputProps {
  placeholder?: string
  className?: string
}

export function SearchInput({
  placeholder = "Search patients…",
  className,
}: SearchInputProps) {
  return (
    <div className={cn("relative w-full max-w-md", className)}>
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        strokeWidth={2}
      />
      <input
        type="search"
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-11 w-full rounded-xl border border-input bg-card pr-4 pl-10 text-sm text-foreground shadow-soft placeholder:text-muted-foreground transition-shadow focus:border-ring focus:ring-2 focus:ring-ring/20 focus:outline-none"
      />
    </div>
  )
}
