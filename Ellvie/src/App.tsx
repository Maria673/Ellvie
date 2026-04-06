import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { MobileLayout } from './components/layout/MobileLayout';
import { Home } from './pages/Home';
import { Advice } from './pages/Advice';
import { Medical } from './pages/Medical';
import { Calendar } from './pages/Calendar';
import { Chat } from './pages/Chat';
import { Admin } from './pages/Admin';
import { AdminDashboard } from './pages/AdminDashboard';
import { HealthRecord } from './pages/HealthRecord';
import { Login } from './pages/Login';
import { AppProvider, useApp } from './context/AppContext';
import { ConfirmDialog } from './components/ui/ConfirmDialog';
import { AdminQuickAccess } from './components/AdminQuickAccess';

// Composant pour les routes protégées qui nécessitent une authentification
function ProtectedRoute({
  children
}: {
  children: React.ReactNode;
}) {
  const {
    isAuthenticated
  } = useApp();
  const location = useLocation();
  if (!isAuthenticated) {
    // Rediriger vers la page de connexion tout en conservant l'URL d'origine
    return <Navigate to="/login" state={{
      from: location.pathname
    }} replace />;
  }
  return <>{children}</>;
}

// Composant pour les routes qui nécessitent des droits d'admin
function AdminRoute({
  children
}: {
  children: React.ReactNode;
}) {
  const {
    isAuthenticated,
    isAdmin
  } = useApp();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{
      from: location.pathname
    }} replace />;
  }
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

// Composant pour les routes patient
function PatientRoute({
  children
}: {
  children: React.ReactNode;
}) {
  const {
    isAuthenticated,
    currentUser
  } = useApp();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{
      from: location.pathname
    }} replace />;
  }
  if (currentUser?.role !== 'patient') {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

// Composant pour les routes médecin
function DoctorRoute({
  children
}: {
  children: React.ReactNode;
}) {
  const {
    isAuthenticated,
    currentUser
  } = useApp();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{
      from: location.pathname
    }} replace />;
  }
  if (currentUser?.role !== 'doctor') {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

function AppContent() {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const {
    logout,
    currentUser
  } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  // Extrait la page active à partir de l'URL pour le menu de navigation
  const getActivePageFromPath = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    if (path === '/advice') return 'advice';
    if (path === '/medical') return 'medical';
    if (path === '/calendar') return 'calendar';
    if (path === '/chat') return 'chat';
    return 'home';
  };

  const handleLogoutConfirm = () => {
    logout();
    setShowLogoutConfirm(false);
    navigate('/login');
  };

  // Fonction pour ouvrir la boîte de dialogue de confirmation de déconnexion
  const handleLogoutRequest = () => {
    setShowLogoutConfirm(true);
  };

  // Redirection basée sur le rôle de l'utilisateur
  const getDefaultRoute = () => {
    if (!currentUser) return '/login';
    switch (currentUser.role) {
      case 'patient':
        return '/';
      case 'doctor':
        return '/doctor';
      case 'admin':
        return '/admin';
      default:
        return '/';
    }
  };

  return (
    <>
      <MobileLayout activePage={getActivePageFromPath()} onLogout={handleLogoutRequest}>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Routes pour les patients */}
          <Route path="/" element={<PatientRoute><Home /></PatientRoute>} />
          <Route path="/advice" element={<PatientRoute><Advice /></PatientRoute>} />
          <Route path="/medical" element={<PatientRoute><Medical /></PatientRoute>} />
          <Route path="/calendar" element={<PatientRoute><Calendar /></PatientRoute>} />
          <Route path="/chat" element={<PatientRoute><Chat /></PatientRoute>} />
          
          {/* Routes pour les médecins */}
          <Route path="/doctor" element={<DoctorRoute><Admin /></DoctorRoute>} />
          <Route path="/doctor/patient/:patientId" element={<DoctorRoute><Admin /></DoctorRoute>} />
          
          {/* Routes pour les administrateurs */}
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/health-record" element={<AdminRoute><HealthRecord /></AdminRoute>} />
          
          {/* Redirection par défaut basée sur le rôle */}
          <Route path="*" element={<Navigate to={getDefaultRoute()} replace />} />
        </Routes>
      </MobileLayout>
      
      {/* Bouton d'accès rapide à l'administration */}
      <AdminQuickAccess />
      
      {/* Boîte de dialogue de confirmation de déconnexion */}
      <ConfirmDialog 
        isOpen={showLogoutConfirm} 
        onClose={() => setShowLogoutConfirm(false)} 
        onConfirm={handleLogoutConfirm} 
        title="Déconnexion" 
        message="Êtes-vous sûr de vouloir vous déconnecter ?" 
        confirmText="Se déconnecter" 
        cancelText="Annuler" 
      />
    </>
  );
}

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AppProvider>
  );
}