import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import DevPhysicalSurveyPage from "./app/dev-physical-survey/page";

function App() {
  return (
    <BrowserRouter>
      <Toaster />
      <Routes>
        <Route path="/" element={<Navigate to="/dev-physical-survey" replace />} />
        <Route path="/dev-physical-survey" element={<DevPhysicalSurveyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;