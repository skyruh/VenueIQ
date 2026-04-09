import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import HostDashboard from './pages/HostDashboard';
import StaffDashboard from './pages/StaffDashboard';
import ParticipantDashboard from './pages/ParticipantDashboard';
import { useAuth } from './context/AuthContext';

function App() {
  const { user, role, loading } = useAuth();

  // Dev Bypass for testing UI without Firebase credentials
  const searchParams = new URLSearchParams(window.location.search);
  const isBypassed = searchParams.get('bypass') === 'true';

  if (loading && !isBypassed) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
      </div>
    );
  }

  const checkAuth = (targetRole: string, component: React.ReactNode) => {
    if (isBypassed) return component;
    return user && role === targetRole ? component : <Navigate to="/login" />;
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={(!user || isBypassed) ? <Login /> : <Navigate to={`/${role}`} replace />} />

        {/* Protected Routes */}
        <Route path="/host" element={checkAuth('host', <HostDashboard />)} />
        <Route path="/staff" element={checkAuth('staff', <StaffDashboard />)} />
        <Route path="/participant" element={checkAuth('participant', <ParticipantDashboard />)} />

        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
