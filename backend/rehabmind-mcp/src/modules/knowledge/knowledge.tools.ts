import {
  ToolDecorator as Tool,
  ExecutionContext,
  z,
} from "@nitrostack/core";

const knowledgeBase = {
  Stroke: {
    description:
      "Stroke rehabilitation focuses on restoring motor function, coordination, balance and independence.",
    exercises: [
      "Grip strengthening",
      "Shoulder mobility",
      "Fine motor activities",
      "Balance training",
    ],
    precautions: [
      "Avoid overexertion",
      "Monitor fatigue",
    ],
  },

  "Parkinson's Disease": {
    description:
      "Parkinson's rehabilitation aims to improve movement, gait, balance and daily activities.",
    exercises: [
      "Gait training",
      "Balance exercises",
      "Amplitude training",
      "Postural exercises",
    ],
    precautions: [
      "Prevent falls",
      "Allow rest breaks",
    ],
  },

  "Autism Spectrum Disorder": {
    description:
      "Therapy focuses on sensory integration, communication and improving daily functioning.",
    exercises: [
      "Sensory play",
      "Attention activities",
      "Motor coordination",
    ],
    precautions: [
      "Avoid sensory overload",
      "Maintain predictable routines",
    ],
  },
};

export class KnowledgeTools {
  @Tool({
    name: "get_condition_information",
    description: "Retrieve rehabilitation knowledge for a medical condition.",
    inputSchema: z.object({
      condition: z.string().describe("Medical condition"),
    }),
  })
  async getConditionInformation(
    input: { condition: string },
    ctx: ExecutionContext
  ) {
    ctx.logger.info("Searching knowledge base", {
      condition: input.condition,
    });

    const result =
      knowledgeBase[input.condition as keyof typeof knowledgeBase];

    if (!result) {
      return {
        success: false,
        message: "Condition not found.",
      };
    }

    return {
      success: true,
      condition: input.condition,
      ...result,
    };
  }
}