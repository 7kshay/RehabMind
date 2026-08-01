import {
  ResourceDecorator as Resource,
  ExecutionContext,
} from "@nitrostack/core";

export class CoordinatorResources {
  @Resource({
    uri: "coordinator://status",
    name: "Coordinator Status",
    description: "Current status of the RehabMind AI Coordinator.",
    mimeType: "application/json",
  })
  async getStatus(uri: string, ctx: ExecutionContext) {
    ctx.logger.info("Returning coordinator status");

    return {
      contents: [
        {
          uri,
          mimeType: "application/json",
          text: JSON.stringify(
            {
              status: "Online",
              modules: [
                "Patient",
                "Knowledge",
                "Coordinator",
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