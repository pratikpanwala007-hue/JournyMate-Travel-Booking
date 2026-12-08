import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import RequireAdmin from './components/RequireAdmin';
import RequireUser from './components/RequireUser';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { AuthProvider } from './context/AuthContext';

import Home from './pages/user/Home';
import Journeys from './pages/user/Journeys';
import JourneyDetails from './pages/user/JourneyDetails';
import Temples from './pages/user/Temples';
import Destinations from './pages/user/Destinations';
import Booking from './pages/user/Booking';
import About from './pages/user/About';
import Contact from './pages/user/Contact';
import Gallery from './pages/user/Gallery';
import FAQ from './pages/user/FAQ';
import Login from './pages/user/Login';
import Register from './pages/user/Register';
import MyBookings from './pages/user/MyBookings';
import Wishlist from './pages/user/Wishlist';
import NotFound from './pages/NotFound';

import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageJourneys from './pages/admin/ManageJourneys';
import AdminBookings from './pages/admin/AdminBookings';

// Routes that should render full-width, with no sidebar/footer chrome.
const NO_SIDEBAR_ROUTES = ['/login', '/register', '/admin-login'];

// Two context providers wrap the whole app: one for "am I an admin"
// and one for "am I logged in as a regular user". Kept separate on
// purpose — mixing admin auth and user auth in one context is how
// bugs (and marks deductions) happen. 🐛

function AppLayout() {
  const location = useLocation();
  const hideSidebar = NO_SIDEBAR_ROUTES.includes(location.pathname);

  return (
    <div className="min-vh-100">
      {!hideSidebar && <Navigation />}

      <div
        className={
          hideSidebar
            ? 'app-main-full d-flex flex-column min-vh-100'
            : 'app-main d-flex flex-column min-vh-100'
        }
      >
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<RequireUser><Home /></RequireUser>} />
            <Route path="/journeys" element={<RequireUser><Journeys /></RequireUser>} />
            <Route path="/journeys/:id" element={<RequireUser><JourneyDetails /></RequireUser>} />
            <Route path="/temples" element={<RequireUser><Temples /></RequireUser>} />
            <Route path="/destinations" element={<RequireUser><Destinations /></RequireUser>} />
            <Route path="/gallery" element={<RequireUser><Gallery /></RequireUser>} />
            <Route path="/booking" element={<RequireUser><Booking /></RequireUser>} />
            <Route path="/faq" element={<RequireUser><FAQ /></RequireUser>} />
            <Route path="/contact" element={<RequireUser><Contact /></RequireUser>} />
            <Route path="/about" element={<RequireUser><About /></RequireUser>} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/wishlist"
              element={
                <RequireUser>
                  <Wishlist />
                </RequireUser>
              }
            />
            <Route
              path="/my-bookings"
              element={
                <RequireUser>
                  <MyBookings />
                </RequireUser>
              }
            />

            <Route path="/admin-login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <RequireAdmin>
                  <AdminDashboard />
                </RequireAdmin>
              }
            />
            <Route
              path="/admin/manage"
              element={
                <RequireAdmin>
                  <ManageJourneys />
                </RequireAdmin>
              }
            />
            <Route
              path="/admin/bookings"
              element={
                <RequireAdmin>
                  <AdminBookings />
                </RequireAdmin>
              }
            />

            {/* Catch-all: if you got here, you took a wrong turn */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {!hideSidebar && <Footer />}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AdminAuthProvider>
      <AuthProvider>
        <Router>
          <AppLayout />
        </Router>
      </AuthProvider>
    </AdminAuthProvider>
  );
}