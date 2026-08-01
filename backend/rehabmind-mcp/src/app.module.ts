import { McpApp, Module, ConfigModule } from "@nitrostack/core";

import { CalculatorModule } from "./modules/calculator/calculator.module.js";
import { PatientModule } from "./modules/patient/patient.module.js";
import { KnowledgeModule } from "./modules/knowledge/knowledge.module.js";
import { CoordinatorModule } from "./modules/coordinator/coordinator.module.js";

import { SystemHealthCheck } from "./health/system.health.js";

@McpApp({
  module: AppModule,
  server: {
    name: "rehabmind-mcp",
    version: "1.0.0",
  },
  logging: {
    level: "info",
  },
})
@Module({
  name: "app",
  description: "RehabMind Clinical AI Coordinator",
  imports: [
    ConfigModule.forRoot(),
    CalculatorModule,
    PatientModule,
    KnowledgeModule,
    CoordinatorModule,
  ],
  providers: [
    SystemHealthCheck,
  ],
})
export class AppModule {}