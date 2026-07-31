import { CoordinatorPanel } from "@/components/layout/coordinator-panel"
import { MainWorkspace } from "@/components/layout/main-workspace"
import { Sidebar } from "@/components/layout/sidebar"

export function AppShell() {
  return (
    <div className="flex h-svh overflow-hidden bg-background">
      <Sidebar />
      <MainWorkspace />
      <CoordinatorPanel />
    </div>
  )
}
