import React, { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { LoadingScreen } from '../components/common/LoadingScreen';

const HomePage = lazy(() => import('../pages/Home/HomePage'));
const AboutPage = lazy(() => import('../pages/About/AboutPage'));
const DoctorsPage = lazy(() => import('../pages/Doctors/DoctorsPage'));
const DoctorDetailPage = lazy(() => import('../pages/Doctors/DoctorDetailPage'));
const DepartmentsPage = lazy(() => import('../pages/Departments/DepartmentsPage'));
const DepartmentDetailPage = lazy(() => import('../pages/Departments/DepartmentDetailPage'));
const ServicesPage = lazy(() => import('../pages/Services/ServicesPage'));
const ServiceDetailPage = lazy(() => import('../pages/Services/ServiceDetailPage'));
const AppointmentsPage = lazy(() => import('../pages/Appointments/AppointmentsPage'));
const PatientPortalPage = lazy(() => import('../pages/PatientPortal/PatientPortalPage'));
const ContactPage = lazy(() => import('../pages/Contact/ContactPage'));
const AdminDashboardPage = lazy(() => import('../pages/Admin/AdminDashboardPage'));
const NotFoundPage = lazy(() => import('../pages/NotFound/NotFoundPage'));

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/doctors/:slug" element={<DoctorDetailPage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/departments/:slug" element={<DepartmentDetailPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/portal" element={<PatientPortalPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
};
