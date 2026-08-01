import { BrowserRouter, Route, Routes } from "react-router-dom";

import { PatientProvider } from "@/context/PatientContext";
import { AppShell } from "@/components/layout";
import { WorkspacePage } from "@/pages/workspace";

function App() {
  return (
    <PatientProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<WorkspacePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </PatientProvider>
  );
}

export default App;