/**
 * App — Root component with React Router configuration.
 * Connects Login, Dashboard Layout, and Role Pages (Admin, Doctor, Receptionist).
 */

import { BrowserRouter, Routes, Route } from 'react-router';
import LoginPage from '../features/login/LoginPage';
import ProtectedRoute from '../components/shared/ProtectedRoute';
import DashboardLayout from '../layouts/DashboardLayout';

// Admin Pages
import AdminDashboardPage from '../features/admin/dashboard/DashboardPage';
import DoctorsPage from '../features/admin/doctors/DoctorsPage';
import SpecialityPage from '../features/admin/speciality/SpecialityPage';
import ReceptionistsPage from '../features/admin/receptionists/ReceptionistsPage';

// Doctor Pages
import DoctorAppointmentsPage from '../features/doctor/appointments/DoctorAppointmentsPage';
import AppointmentDetailsPage from '../features/doctor/appointmentdetailes/AppointmentDetailsPage';
import DoctorPatientsPage from '../features/doctor/patients/DoctorPatientsPage';
import DoctorProfilePage from '../features/doctor/profile/DoctorProfilePage';

// Receptionist Pages
import ReceptionAppointmentsPage from '../features/receptionist/appointments/ReceptionAppointmentsPage';
import ReceptionRegisterAndBookPage from '../features/receptionist/patients/ReceptionRegisterAndBookPage';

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
          <Route path="/admin/speciality" element={<SpecialityPage />} />
          <Route path="/admin/specialties" element={<SpecialityPage />} />
          <Route path="/admin/receptionists" element={<ReceptionistsPage />} />
          <Route path="/admin/appointments" element={<ReceptionAppointmentsPage />} />

          {/* Doctor Section */}
          <Route path="/doctor/appointments" element={<DoctorAppointmentsPage />} />
          <Route path="/doctor/appointments/:id" element={<AppointmentDetailsPage />} />
          <Route path="/doctor/patients" element={<DoctorPatientsPage />} />
          <Route path="/doctor/profile" element={<DoctorProfilePage />} />

          {/* Receptionist Section */}
          <Route path="/receptionist/appointments" element={<ReceptionAppointmentsPage />} />
          <Route path="/receptionist/register" element={<ReceptionRegisterAndBookPage />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}
