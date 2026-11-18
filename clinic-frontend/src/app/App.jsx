/**
 * App — Root component with React Router configuration.
 * Connects Login, Dashboard Layout, and Role Pages (Admin, Doctor, Receptionist).
 */

import { BrowserRouter, Routes, Route } from 'react-router';
import LoginPage from '../features/login/LoginPage';
import ProtectedRoute from '../components/shared/ProtectedRoute';
import DashboardLayout from '../layouts/DashboardLayout';

// Admin Pages
import AdminDashboardPage from '../features/admin/pages/DashboardPage';
import DoctorsPage from '../features/admin/pages/DoctorsPage';

// Doctor Pages
import DoctorAppointmentsPage from '../features/doctor/pages/DoctorAppointmentsPage';
import AppointmentDetailsPage from '../features/doctor/pages/AppointmentDetailsPage';

// Receptionist Pages
import ReceptionAppointmentsPage from '../features/receptionist/pages/ReceptionAppointmentsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route: Login (Unchanged) */}
        <Route path="/" element={<LoginPage />} />

        {/* Protected Dashboard Routes with Shared Layout */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* Admin Section */}
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/doctors" element={<DoctorsPage />} />

          {/* Doctor Section */}
          <Route path="/doctor/appointments" element={<DoctorAppointmentsPage />} />
          <Route path="/doctor/appointments/:id" element={<AppointmentDetailsPage />} />

          {/* Receptionist Section */}
          <Route path="/receptionist/appointments" element={<ReceptionAppointmentsPage />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}
