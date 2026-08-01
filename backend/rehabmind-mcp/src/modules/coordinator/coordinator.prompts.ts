import {
  PromptDecorator as Prompt,
  ExecutionContext,
} from "@nitrostack/core";

export class CoordinatorPrompts {
  @Prompt({
    name: "therapy_plan_prompt",
    description: "Generate a rehabilitation therapy plan.",
    arguments: [
      {
        name: "patientId",
        description: "Patient ID",
        required: true,
      },
    ],
  })
  async therapyPlanPrompt(
    args: any,
    ctx: ExecutionContext
  ) {
    ctx.logger.info("Generating coordinator prompt");

    return [
      {
        role: "user" as const,
        content: `Generate a therapy plan for patient ${args.patientId}.`,
      },
      {
        role: "assistant" as const,
        content:
          "Review the patient's diagnosis, therapy goals, precautions, medications and therapist notes. Produce a structured rehabilitation plan.",
      },
    ];
  }
}