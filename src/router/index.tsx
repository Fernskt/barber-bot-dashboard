import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { AdminLayout } from '../layouts/admin-layout';
import { DashboardPage } from '../pages/dashboard-page';
import { AppointmentsPage } from '../pages/appointments-page';
import { StaffPage } from '../pages/staff-page';
import { ServicesPage } from '../pages/services-page';
import { BusinessConfigPage } from '../pages/business-config-page';
import { CustomersPage } from '../pages/customers-page';
import { LoginPage } from '../pages/login-page';
import { NotFoundPage } from '../pages/not-found-page';
import { useAuth } from '../context/auth-context';
import { Loader } from 'rsuite';

function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <Loader center size="lg" content="Cargando..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
}

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    path: '/',
    element: <ProtectedRoute />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'appointments', element: <AppointmentsPage /> },
      { path: 'customers', element: <CustomersPage /> },
      { path: 'staff', element: <StaffPage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'business-config', element: <BusinessConfigPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
]);
