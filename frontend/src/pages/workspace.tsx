import { PatientCard } from "@/components/patient/PatientCard";
import { patients } from "@/data/patients";
import { Users } from "lucide-react"
import { motion } from "framer-motion"

import { SearchInput } from "@/components/ui/search-input"
import { SectionHeader } from "@/components/ui/section-header"
import { getGreeting } from "@/hooks/use-greeting"

export function WorkspacePage() {
  const greeting = getGreeting()

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <motion.header
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="space-y-6"
      >
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            {greeting}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            Welcome back. Select a patient to begin today&apos;s therapy session.
          </p>
        </div>

        <SearchInput />
      </motion.header>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <SectionHeader title="Recent Patients" />
          <div className="hidden items-center gap-2 rounded-xl border border-dashed border-border bg-card px-3 py-2 text-muted-foreground sm:flex">
            <Users className="size-4 shrink-0" strokeWidth={2} />
            <span className="text-xs font-medium">No patients connected</span>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {patients.map((patient) => (
            <PatientCard
              key={patient.id}
              patient={patient}
              onClick={() => console.log(patient.name)}
            />
          ))}
        </div>

        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-card/60 px-6 py-10 text-center sm:hidden">
          <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Users className="size-5" strokeWidth={2} />
          </div>
          <p className="text-sm font-medium text-foreground">No patients connected</p>
          <p className="max-w-xs text-sm text-muted-foreground">
            Patient records will appear here once integrated.
          </p>
        </div>
      </section>
    </div>
  )
}
