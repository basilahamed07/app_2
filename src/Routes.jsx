import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import DoctorPatientPanel from './pages/doctor-patient-panel';
import AppointmentBooking from './pages/appointment-booking';
import HospitalAdminAnalyticsDashboard from './pages/hospital-admin-analytics-dashboard';
import PatientDashboard from './pages/patient-dashboard';
import PatientLoginRegistration from './pages/patient-login-registration';
import LiveQueueTracking from './pages/live-queue-tracking';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AppointmentBooking />} />
        <Route path="/doctor-patient-panel" element={<DoctorPatientPanel />} />
        <Route path="/appointment-booking" element={<AppointmentBooking />} />
        <Route path="/hospital-admin-analytics-dashboard" element={<HospitalAdminAnalyticsDashboard />} />
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/patient-login-registration" element={<PatientLoginRegistration />} />
        <Route path="/live-queue-tracking" element={<LiveQueueTracking />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
