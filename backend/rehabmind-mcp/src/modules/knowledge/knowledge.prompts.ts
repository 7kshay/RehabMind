import {
  PromptDecorator as Prompt,
  ExecutionContext,
} from "@nitrostack/core";

export class KnowledgePrompts {
  @Prompt({
    name: "therapy_guidance",
    description: "Provides rehabilitation guidance for supported conditions.",
    arguments: [
      {
        name: "condition",
        description: "Medical condition",
        required: false,
      },
    ],
  })
  async therapyGuidance(
    args: any,
    ctx: ExecutionContext
  ) {
    ctx.logger.info("Generating therapy guidance prompt");

    const condition = args.condition ?? "Stroke";

    return [
      {
        role: "user" as const,
        content: `Provide rehabilitation guidance for ${condition}.`,
      },
      {
        role: "assistant" as const,
        content:
          "Focus on rehabilitation goals, recommended exercises, precautions and expected outcomes.",
      },
    ];
  }
}