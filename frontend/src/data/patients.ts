import type { Patient } from "../types/patient";

export const patients: Patient[] = [
  {
    id: "P001",
    name: "John Matthews",
    age: 58,
    gender: "Male",
    diagnosis: "Stroke",
    progress: 72,
    lastSession: "2 days ago",
    therapyGoals: [
      "Improve grip strength",
      "Increase shoulder mobility",
      "Improve fine motor skills"
    ],
    medications: [
      "Aspirin",
      "Atorvastatin"
    ],
    precautions: [
      "Avoid shoulder overextension"
    ],
    therapistNotes:
      "Patient has shown improved bilateral coordination. Continue upper limb rehabilitation."
  },

  {
    id: "P002",
    name: "Emily Carter",
    age: 43,
    gender: "Female",
    diagnosis: "Parkinson's Disease",
    progress: 61,
    lastSession: "Yesterday",
    therapyGoals: [
      "Improve balance",
      "Reduce tremor impact"
    ],
    medications: [
      "Levodopa"
    ],
    precautions: [
      "Monitor fatigue"
    ],
    therapistNotes:
      "Patient responds well to repetitive task training."
  },

  {
    id: "P003",
    name: "Aarav Sharma",
    age: 10,
    gender: "Male",
    diagnosis: "Autism Spectrum Disorder",
    progress: 80,
    lastSession: "Today",
    therapyGoals: [
      "Sensory integration",
      "Improve attention span"
    ],
    medications: [],
    precautions: [
      "Avoid overstimulation"
    ],
    therapistNotes:
      "Excellent engagement with sensory activities."
  }
];