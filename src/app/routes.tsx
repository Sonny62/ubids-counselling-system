import { createBrowserRouter, Navigate } from "react-router";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { StudentDashboard } from "./components/StudentDashboard";
import { BookingForm } from "./components/BookingForm";
import { BookingConfirmation } from "./components/BookingConfirmation";
import { NotificationPreview } from "./components/NotificationPreview";
import { CounsellorPortal } from "./components/CounsellorPortal";
import { AdminPortal } from "./components/AdminPortal";
import { ReferralPortal } from "./components/ReferralPortal";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import { Bookings } from "./components/Bookings";
import { Alerts } from "./components/Alerts";
import { Profile } from "./components/Profile";
import { Outlet, useNavigate } from "react-router";
import { useAuth } from "./contexts/AuthContext";

// Protected Route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

// Layout wrapper for components that expect onBack/onX props from the previous state-based routing
function Root() {
  return <Outlet />;
}

// Wrapper for Welcome Screen
function WelcomeWrapper() {
  const navigate = useNavigate();
  return <WelcomeScreen onGetStarted={() => navigate("/login")} />;
}

// Wrapper for Student Dashboard
function DashboardWrapper() {
  const navigate = useNavigate();
  return (
    <StudentDashboard
      onBookAppointment={() => navigate("/booking")}
      onViewCounsellorPortal={() => navigate("/counsellor")}
      onViewAdminPortal={() => navigate("/admin")}
      onViewReferralPortal={() => navigate("/referral")}
    />
  );
}

// Wrapper for Booking Form
function BookingWrapper() {
  const navigate = useNavigate();
  return (
    <BookingForm
      onBack={() => navigate("/dashboard")}
      onComplete={() => navigate("/confirmation")}
    />
  );
}

// Wrapper for Confirmation
function ConfirmationWrapper() {
  const navigate = useNavigate();
  return (
    <BookingConfirmation
      onBackToDashboard={() => navigate("/dashboard")}
      onViewNotifications={() => navigate("/alerts")}
    />
  );
}

// Wrapper for Notifications (old preview component)
function NotificationsWrapper() {
  const navigate = useNavigate();
  return <NotificationPreview onBack={() => navigate("/dashboard")} />;
}

// Wrapper for Counsellor Portal
function CounsellorWrapper() {
  const navigate = useNavigate();
  return <CounsellorPortal onBack={() => navigate("/")} />;
}

// Wrapper for Admin Portal
function AdminWrapper() {
  const navigate = useNavigate();
  return <AdminPortal onBack={() => navigate("/")} />;
}

// Wrapper for Referral Portal
function ReferralWrapper() {
  const navigate = useNavigate();
  return <ReferralPortal onBack={() => navigate("/")} />;
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: WelcomeWrapper },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <DashboardWrapper />
          </ProtectedRoute>
        )
      },
      {
        path: "booking",
        element: (
          <ProtectedRoute>
            <BookingWrapper />
          </ProtectedRoute>
        )
      },
      {
        path: "confirmation",
        element: (
          <ProtectedRoute>
            <ConfirmationWrapper />
          </ProtectedRoute>
        )
      },
      {
        path: "bookings",
        element: (
          <ProtectedRoute>
            <Bookings />
          </ProtectedRoute>
        )
      },
      {
        path: "alerts",
        element: (
          <ProtectedRoute>
            <Alerts />
          </ProtectedRoute>
        )
      },
      {
        path: "profile",
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        )
      },
      { path: "notifications", Component: NotificationsWrapper },
      { path: "counsellor", Component: CounsellorWrapper },
      { path: "admin", Component: AdminWrapper },
      { path: "referral", Component: ReferralWrapper },
    ],
  },
]);
