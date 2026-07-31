import { motion } from "framer-motion";
import { User } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { Patient } from "@/types/patient";

interface PatientCardProps {
  patient: Patient;
  onClick?: () => void;
}

export function PatientCard({
  patient,
  onClick,
}: PatientCardProps) {
  return (
    <motion.button
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="flex w-full flex-col gap-5 rounded-2xl border border-border bg-card p-6 text-left shadow-card transition-shadow hover:shadow-soft"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <User className="h-5 w-5 text-primary" />
          </div>

          <div>
            <h3 className="font-semibold text-foreground">
              {patient.name}
            </h3>

            <p className="text-sm text-muted-foreground">
              {patient.age} years
            </p>
          </div>
        </div>

        <Badge>{patient.diagnosis}</Badge>
      </div>

      <div>
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-muted-foreground">Progress</span>

          <span className="font-medium">
            {patient.progress}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{
              width: `${patient.progress}%`,
            }}
          />
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          Last Session
        </p>

        <p className="mt-1 text-sm font-medium">
          {patient.lastSession}
        </p>
      </div>
    </motion.button>
  );
}