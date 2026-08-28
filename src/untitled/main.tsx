import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PromptsPage from "./pages/PromptsPage";
import ProjectAnalysisPage from "./pages/ProjectAnalysisPage";
import "./styles/theme.css";

function App() {
  return (
    <BrowserRouter basename="/untitled">
      <Routes>
        <Route path="/" element={<PromptsPage />} />
        <Route path="/analysis" element={<ProjectAnalysisPage />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
