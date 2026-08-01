import {
  PromptDecorator as Prompt,
  ExecutionContext,
} from "@nitrostack/core";

export class PatientPrompts {
  @Prompt({
    name: "patient_help",
    description: "Get help using the Patient module.",
    arguments: [],
  })
  async getHelp(_: unknown, ctx: ExecutionContext) {
    ctx.logger.info("Generating Patient module help prompt");

    return [
      {
        role: "user" as const,
        content: "How do I use the Patient module?",
      },
      {
        role: "assistant" as const,
        content: `The Patient module provides access to rehabilitation patient information.

Current capabilities:
• Verify that the Patient module is working.
• Access patient-related tools.
• Retrieve patient resources.

More patient management features will be added as RehabMind develops.`,
      },
    ];
  }
}