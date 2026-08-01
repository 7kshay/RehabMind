import {
  ResourceDecorator as Resource,
  ExecutionContext,
} from "@nitrostack/core";

export class PatientResources {
  @Resource({
    uri: "patient://info",
    name: "Patient Information",
    description: "Basic information about the Patient module.",
    mimeType: "application/json",
  })
  async getPatientInfo(uri: string, ctx: ExecutionContext) {
    ctx.logger.info("Providing Patient module resource");

    return {
      contents: [
        {
          uri,
          mimeType: "application/json",
          text: JSON.stringify(
            {
              module: "Patient",
              status: "Active",
              description: "RehabMind Patient Module",
            },
            null,
            2
          ),
        },
      ],
    };
  }
}