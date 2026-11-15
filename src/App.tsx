import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ROUTES } from '@/config/routes.config';
import RootLayout from '@/components/layout/RootLayout';
import LandingPage from '@/pages/LandingPage';
import OrientationPage from '@/pages/OrientationPage';
import GuidePage from '@/pages/GuidePage';
import AboutPage from '@/pages/AboutPage';
import NotFoundPage from '@/pages/NotFoundPage';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage';
import AdminTestsPage from '@/pages/admin/AdminTestsPage';
import AdminTestDetailPage from '@/pages/admin/AdminTestDetailPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path={ROUTES.HOME} element={<LandingPage />} />
          <Route path={ROUTES.ORIENTATION} element={<OrientationPage />} />
          <Route path={ROUTES.GUIDE} element={<GuidePage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
          <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
        </Route>

        <Route element={<AdminLayout />}>
          <Route path={ROUTES.ADMIN} element={<AdminDashboardPage />} />
          <Route path={ROUTES.ADMIN_TESTS} element={<AdminTestsPage />} />
          <Route path={ROUTES.ADMIN_TEST_DETAIL} element={<AdminTestDetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
