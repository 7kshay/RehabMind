import {
  ResourceDecorator as Resource,
  ExecutionContext,
} from "@nitrostack/core";

export class KnowledgeResources {
  @Resource({
    uri: "knowledge://conditions",
    name: "Supported Medical Conditions",
    description: "List of supported rehabilitation conditions.",
    mimeType: "application/json",
  })
  async getConditions(uri: string, ctx: ExecutionContext) {
    ctx.logger.info("Returning supported conditions");

    return {
      contents: [
        {
          uri,
          mimeType: "application/json",
          text: JSON.stringify(
            {
              conditions: [
                "Stroke",
                "Parkinson's Disease",
                "Autism Spectrum Disorder",
              ],
            },
            null,
            2
          ),
        },
      ],
    };
  }
}