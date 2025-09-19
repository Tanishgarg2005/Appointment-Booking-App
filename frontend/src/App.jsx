import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';

// Import Layouts
import MainLayout from './layouts/MainLayout.jsx';
import ProviderLayout from './layouts/ProviderLayout.jsx';

// Import Public Pages
import HomePage from './pages/HomePage.jsx';
import ExplorePage from './pages/ExplorePage.jsx';
import ForProvidersPage from './pages/ForProvidersPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import ProviderDetailPage from './pages/ProviderDetailPage.jsx';
import MyBookingsPage from './pages/MyBookingsPage.jsx';

// Import Provider Pages
import ProviderDashboardPage from './pages/ProviderDashboardPage.jsx';
import CreateProfilePage from './pages/CreateProfilePage.jsx';
import ProviderAppointmentsPage from './pages/ProviderAppointmentsPage.jsx';
import ProviderServicesPage from './pages/ProviderServicesPage.jsx';
import ProviderAvailabilityPage from './pages/ProviderAvailabilityPage.jsx';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Group 1: Public Routes (Header/Footer) */}
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="explore" element={<ExplorePage />} />
            <Route path="for-providers" element={<ForProvidersPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="signup" element={<SignUpPage />} />
            <Route path="provider/:id" element={<ProviderDetailPage />} />
            <Route path="my-bookings" element={<MyBookingsPage />} />
          </Route>

          {/* Group 2: Provider Routes (Provider Sidebar) */}
          <Route path="/provider" element={<ProviderLayout />}>
            <Route path="dashboard" element={<ProviderDashboardPage />} />
            <Route path="appointments" element={<ProviderAppointmentsPage />} />
            <Route path="availability" element={<ProviderAvailabilityPage />} />
            <Route path="services" element={<ProviderServicesPage />} />
            <Route path="profile" element={<CreateProfilePage />} />
          </Route>

          {/* Admin routes have been removed */}

        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

