import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAppDispatch } from './redux/store.js';
import { getProfile } from './redux/slices/authSlice.js';


import UserLayout from './components/layout/UserLayout.jsx';
import AdminLayout from './components/layout/AdminLayout.jsx';


import LoginPage from './pages/auth/LoginPage.jsx';
import RegisterPage from './pages/auth/RegisterPage.jsx';


const UserDashboard = lazy(() => import('./pages/user/UserDashboard.jsx'));
const VulnerabilityList = lazy(() => import('./pages/user/VulnerabilityList.jsx'));
const VulnerabilityDetail = lazy(() => import('./pages/user/VulnerabilityDetail.jsx'));
const GlobalSearch = lazy(() => import('./pages/user/GlobalSearch.jsx'));
const Profile = lazy(() => import('./pages/user/Profile.jsx'));
const SettingsPage = lazy(() => import('./pages/user/SettingsPage.jsx'));
const CVSSCalculator = lazy(() => import('./pages/user/CVSSCalculator.jsx'));
const Analytics = lazy(() => import('./pages/user/Analytics.jsx'));
const CVECompare = lazy(() => import('./pages/user/CVECompare.jsx'));


// const AdminDashboard = lazy(() => import('./pages/auth/admin/AdminDashboard.jsx'));
// const ManageVulnerabilities = lazy(() => import('./pages/auth/admin/ManageVulnerabilities.jsx'));
// const ManageUsers = lazy(() => import('./pages/auth/admin/ManageUsers.jsx'));


import NotFound from './pages/NotFound.jsx';


import ProtectedRoute from './routes/ProtectedRoute.jsx';
import AdminRoute from './routes/AdminRoute.jsx';

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const token = localStorage.getItem('nvd_token');
    if (token) {
      dispatch(getProfile());
    }
  }, [dispatch]);

  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" /></div>}>
      <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        element={
          <ProtectedRoute>
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<UserDashboard />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/search" element={<GlobalSearch />} />
        <Route path="/vulnerabilities" element={<VulnerabilityList />} />
        <Route path="/vulnerabilities/:id" element={<VulnerabilityDetail />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/cvss-calculator" element={<CVSSCalculator />} />
        <Route path="/compare" element={<CVECompare />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
      {/* <Route
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/vulnerabilities" element={<ManageVulnerabilities />} />
        <Route path="/admin/users" element={<ManageUsers />} />
      </Route> */}
      <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default App;
\n\n// TODO: Implement core logic for App.jsx\n
