import {
  ToolDecorator as Tool,
  ExecutionContext,
  z,
} from "@nitrostack/core";

import { patients } from "../../data/patients.js";

export class CoordinatorTools {
  @Tool({
    name: "generate_therapy_plan",
    description: "Generate a rehabilitation therapy plan for a patient.",
    inputSchema: z.object({
      patientId: z.string().describe("Patient ID (example: P001)"),
    }),
  })
  async generateTherapyPlan(
    input: { patientId: string },
    ctx: ExecutionContext
  ) {
    ctx.logger.info("Generating therapy plan", {
      patientId: input.patientId,
    });

    const patient = patients.find(
      (p) => p.id === input.patientId
    );

    if (!patient) {
      return {
        success: false,
        message: "Patient not found",
      };
    }

    return {
      success: true,
      therapyPlan: {
        patient: patient.name,
        diagnosis: patient.diagnosis,
        goals: patient.therapyGoals,
        precautions: patient.precautions,
        medications: patient.medications,
        therapistNotes: patient.therapistNotes,
      },
    };
  }
}