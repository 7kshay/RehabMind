import { Users } from "lucide-react";
import { motion } from "framer-motion";

import { usePatient } from "@/context/PatientContext";

import { PatientCard } from "@/components/patient/PatientCard";
import { patients } from "@/data/patients";

import { SearchInput } from "@/components/ui/search-input";
import { SectionHeader } from "@/components/ui/section-header";
import { getGreeting } from "@/hooks/use-greeting";

export function WorkspacePage() {
  const greeting = getGreeting();

  const { selectedPatient, setSelectedPatient } = usePatient();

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
            Welcome back. Select a patient to begin today's therapy session.
          </p>
        </div>

        <SearchInput />
      </motion.header>

      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <SectionHeader title="Recent Patients" />

          <div className="rounded-xl border border-border bg-card px-3 py-2 shadow-card">
            <span className="text-xs font-medium text-muted-foreground">
              {patients.length} Active Patients
            </span>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {patients.map((patient) => (
            <PatientCard
              key={patient.id}
              patient={patient}
              onClick={() => setSelectedPatient(patient)}
            />
          ))}
        </div>

        {selectedPatient && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-card"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-foreground">
                  {selectedPatient.name}
                </h2>

                <p className="mt-1 text-muted-foreground">
                  {selectedPatient.age} years • {selectedPatient.diagnosis}
                </p>
              </div>

              <div className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                {selectedPatient.progress}% Progress
              </div>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="mb-3 text-lg font-semibold">
                  Therapy Goals
                </h3>

                <ul className="space-y-2 text-muted-foreground">
                  {selectedPatient.therapyGoals.map((goal) => (
                    <li key={goal}>• {goal}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-3 text-lg font-semibold">
                  Therapist Notes
                </h3>

                <p className="text-muted-foreground">
                  {selectedPatient.therapistNotes}
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-3 text-lg font-semibold">
                  Medications
                </h3>

                <ul className="space-y-2 text-muted-foreground">
                  {selectedPatient.medications.length > 0 ? (
                    selectedPatient.medications.map((medication) => (
                      <li key={medication}>• {medication}</li>
                    ))
                  ) : (
                    <li>No medications recorded.</li>
                  )}
                </ul>
              </div>

              <div>
                <h3 className="mb-3 text-lg font-semibold">
                  Precautions
                </h3>

                <ul className="space-y-2 text-muted-foreground">
                  {selectedPatient.precautions.map((precaution) => (
                    <li key={precaution}>• {precaution}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ---------- AI Therapy Plan ---------- */}

            <div className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🧠</span>

                <div>
                  <h3 className="text-xl font-bold text-emerald-800">
                    AI Therapy Plan
                  </h3>

                  <p className="text-sm text-emerald-600">
                    Generated by RehabMind Clinical AI Coordinator
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-8 md:grid-cols-2">
                <div>
                  <h4 className="font-semibold text-gray-900">
                    Today's Objectives
                  </h4>

                  <ul className="mt-3 space-y-2 text-gray-700">
                    {selectedPatient.therapyGoals.map((goal) => (
                      <li key={goal}>✅ {goal}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    Recommended Exercises
                  </h4>

                  <ul className="mt-3 space-y-2 text-gray-700">
                    <li>🏋️ Grip Strength Training</li>
                    <li>🤲 Fine Motor Coordination</li>
                    <li>🧩 Functional Task Practice</li>
                    <li>🚶 Balance & Mobility Exercises</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    Session Duration
                  </h4>

                  <p className="mt-3 text-gray-700 font-medium">
                    45 Minutes
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    AI Safety Notes
                  </h4>

                  <ul className="mt-3 space-y-2 text-gray-700">
                    {selectedPatient.precautions.map((note) => (
                      <li key={note}>⚠️ {note}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* ---------- End AI Therapy Plan ---------- */}
          </motion.div>
        )}
      </section>
    </div>
  );
}