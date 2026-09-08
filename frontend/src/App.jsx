import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import VehiclesPage from "./pages/VehiclesPage";
import FuelRecordsPage from "./pages/FuelRecordsPage";
import TripsPage from "./pages/TripsPage";
import BudgetsPage from "./pages/BudgetsPage";
import AdminPage from "./pages/AdminPage";
import "./styles/app.css";

const App = () => (
  <AuthProvider>
    <BrowserRouter future={{ v7_relativeSplatPath: true }}>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/vehicles" element={<ProtectedRoute><VehiclesPage /></ProtectedRoute>} />
          <Route path="/fuel" element={<ProtectedRoute><FuelRecordsPage /></ProtectedRoute>} />
          <Route path="/trips" element={<ProtectedRoute><TripsPage /></ProtectedRoute>} />
          <Route path="/budgets" element={<ProtectedRoute><BudgetsPage /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>© 2026 Smart Fuel Optimization System</span>
          <span>Efficient routes • Smart budgeting • Cleaner fuel decisions</span>
        </div>
      </footer>
    </BrowserRouter>
  </AuthProvider>
);

export default App;
