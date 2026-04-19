import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ApplicationProvider } from "./context/ApplicationContext";
import Navbar from "./components/Navbar";

// Page Imports
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import AddApplication from "./pages/AddApplication";
import EditApplication from "./pages/EditApplication";
import Analytics from "./pages/Analytics";
import JobDiscovery from "./pages/JobDiscovery";

export default function App() {
  return (
    <ApplicationProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
          <Navbar />
          <main className="pt-20 pb-10">
            <Routes>
              {/* Default Redirect to Dashboard */}
              <Route path="/" element={<Navigate to="/dashboard" />} />
              
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/applications" element={<Applications />} />
              
              {/* This path MUST match the Navbar Link exactly */}
              <Route path="/add-job" element={<AddApplication />} />
              
              <Route path="/edit-job/:id" element={<EditApplication />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/discovery" element={<JobDiscovery />} />
              
              {/* Catch-all: If the path is wrong, go to dashboard */}
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ApplicationProvider>
  );
}