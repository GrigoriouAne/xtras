import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import RegisterChoicePage from "./pages/RegisterChoicePage/RegisterChoicePage";
import BusinessRegisterPage from "./pages/BusinessRegisterPage/BusinessRegisterPage";
import WorkerRegisterPage from "./pages/WorkerRegisterPage/WorkerRegisterPage";
import BusinessDashboardPage from "./pages/BusinessDashboardPage/BusinessDashboardPage";
import CreateShiftPage from "./pages/CreateShiftPage/CreateShiftPage";
import WorkerDashboardPage from "./pages/WorkerDashboardPage/WorkerDashboardPage";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/register"
          element={<RegisterChoicePage />}
        />
        <Route path="/register/business" element={<BusinessRegisterPage />} />
        <Route path="/register/worker" element={<WorkerRegisterPage />} />
        <Route path="/business/dashboard" element={<BusinessDashboardPage />} />
        <Route path="/business/create-shift" element={<CreateShiftPage />} />
        <Route path="/worker/dashboard" element={<WorkerDashboardPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;