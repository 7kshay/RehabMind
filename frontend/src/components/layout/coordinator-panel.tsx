import { BookOpen, Bot, FileText, Globe } from "lucide-react";
import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { StatusCard } from "@/components/ui/status-card";
import { motionPresets } from "@/lib/motion";
import { usePatient } from "@/context/PatientContext";

const tools = [
  { title: "Patient Records Tool", icon: FileText, status: "Idle" as const },
  { title: "Medical Knowledge Tool", icon: BookOpen, status: "Waiting" as const },
  { title: "Internet Tool", icon: Globe, status: "Idle" as const },
  { title: "Coordinator", icon: Bot, status: "Waiting" as const },
];

export function CoordinatorPanel() {
  const { selectedPatient } = usePatient();

  return (
    <motion.aside
      {...motionPresets.slideInRight}
      className="hidden h-full w-80 shrink-0 flex-col border-l border-border bg-coordinator xl:flex"
      aria-label="Clinical Coordinator"
    >
      <div className="flex min-h-16 flex-col justify-center gap-3 border-b border-border px-6 py-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground">
              Clinical Coordinator
            </p>

            <p className="mt-0.5 text-xs text-muted-foreground">
              Agent tools & orchestration
            </p>
          </div>

          <Badge
            variant={selectedPatient ? "success" : "secondary"}
          >
            {selectedPatient ? "Patient Selected" : "Standing By"}
          </Badge>
        </div>

        {selectedPatient && (
          <div className="rounded-xl bg-primary/5 p-3">
            <p className="text-xs text-muted-foreground">
              Current Patient
            </p>

            <p className="mt-1 font-medium">
              {selectedPatient.name}
            </p>

            <p className="text-xs text-muted-foreground">
              {selectedPatient.diagnosis}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-auto p-5">
        {tools.map((tool, index) => (
          <StatusCard
            key={tool.title}
            {...tool}
            index={index}
          />
        ))}
      </div>
    </motion.aside>
  );
}