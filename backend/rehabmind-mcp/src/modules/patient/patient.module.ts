import { Module } from "@nitrostack/core";

import { PatientTools } from "./patient.tools.js";
import { PatientResources } from "./patient.resources.js";
import { PatientPrompts } from "./patient.prompts.js";

@Module({
  name: "patient",
  description: "Patient records and rehabilitation data",
  controllers: [
    PatientTools,
    PatientResources,
    PatientPrompts,
  ],
})
export class PatientModule {}