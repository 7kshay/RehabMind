import { Module } from "@nitrostack/core";

import { KnowledgeTools } from "./knowledge.tools.js";
import { KnowledgeResources } from "./knowledge.resources.js";
import { KnowledgePrompts } from "./knowledge.prompts.js";

@Module({
  name: "knowledge",
  description: "Medical rehabilitation knowledge base",
  controllers: [
    KnowledgeTools,
    KnowledgeResources,
    KnowledgePrompts,
  ],
})
export class KnowledgeModule {}