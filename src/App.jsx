import { BrowserRouter, Routes, Route } from "react-router-dom";
import { VehicleProvider } from "./context/VehicleContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import VehicleList from "./pages/VehicleList";
import AddVehicle from "./pages/AddVehicle";
import EditVehicle from "./pages/EditVehicle";
import ServiceHistory from "./pages/ServiceHistory";
import FuelTracking from "./pages/FuelTracking";
import Maintenance from "./pages/Maintenance";
import Analytics from "./pages/Analytics";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <VehicleProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <div className="app-layout">
                  <Navbar />
                  <main className="main-content">
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/vehicles" element={<VehicleList />} />
                      <Route path="/add" element={<AddVehicle />} />
                      <Route path="/edit/:id" element={<EditVehicle />} />
                      <Route path="/service-history" element={<ServiceHistory />} />
                      <Route path="/fuel" element={<FuelTracking />} />
                      <Route path="/maintenance" element={<Maintenance />} />
                      <Route path="/analytics" element={<Analytics />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </main>
                </div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </VehicleProvider>
    </BrowserRouter>
  );
}
