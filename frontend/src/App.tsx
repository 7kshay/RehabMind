import { BrowserRouter, Route, Routes } from "react-router-dom"

import { AppShell } from "@/components/layout"
import { WorkspacePage } from "@/pages/workspace"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<WorkspacePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
