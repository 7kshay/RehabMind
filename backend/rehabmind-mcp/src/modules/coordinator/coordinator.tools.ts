import {
  ToolDecorator as Tool,
  ExecutionContext,
  z,
} from "@nitrostack/core";

import { patients } from "../../data/patients.js";
import { generateTherapyPlan } from "../../services/gemini.service.js";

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
    ctx.logger.info("Generating AI therapy plan", {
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

    try {
      const aiPlan = await generateTherapyPlan(patient);

      return {
        success: true,
        patient: patient.name,
        diagnosis: patient.diagnosis,
        therapyPlan: aiPlan,
      };
    } catch (error: any) {
      ctx.logger.error("Gemini Error", error);

      return {
        success: false,
        message: "Failed to generate AI therapy plan.",
      };
    }
  }
}