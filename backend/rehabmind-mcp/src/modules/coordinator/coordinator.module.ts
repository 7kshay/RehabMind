import { Module } from "@nitrostack/core";

import { CoordinatorTools } from "./coordinator.tools.js";
import { CoordinatorResources } from "./coordinator.resources.js";
import { CoordinatorPrompts } from "./coordinator.prompts.js";

@Module({
  name: "coordinator",
  description: "Clinical AI Coordinator",
  controllers: [
    CoordinatorTools,
    CoordinatorResources,
    CoordinatorPrompts,
  ],
})
export class CoordinatorModule {}