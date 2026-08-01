import {
  ToolDecorator as Tool,
  ExecutionContext,
  z,
} from "@nitrostack/core";

import { patients } from "../../data/patients.js";

export class PatientTools {
  @Tool({
    name: "get_patient_details",
    description: "Retrieve complete information about a patient using their patient ID.",
    inputSchema: z.object({
      patientId: z.string().describe("Patient ID (example: P001)"),
    }),
  })
  async getPatientDetails(
    input: { patientId: string },
    ctx: ExecutionContext
  ) {
    ctx.logger.info("Fetching patient", {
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
      patient,
    };
  }

  @Tool({
    name: "list_patients",
    description: "List all available rehabilitation patients.",
    inputSchema: z.object({}),
  })
  async listPatients(
    input: {},
    ctx: ExecutionContext
  ) {
    ctx.logger.info("Listing patients");

    return {
      success: true,
      count: patients.length,
      patients: patients.map((patient) => ({
        id: patient.id,
        name: patient.name,
        diagnosis: patient.diagnosis,
      })),
    };
  }
}