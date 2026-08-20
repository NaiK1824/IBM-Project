import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Toaster } from 'react-hot-toast';

import Navbar from './components/Navbar';
import ChatbotWidget from './components/ChatbotWidget';
import Footer from './components/Footer';

import Landing from './pages/Landing';
import Login from './pages/Login';
import WorkerDashboard from './pages/WorkerDashboard';
import WorkerProfile from './pages/WorkerProfile';
import WelfareEligibility from './pages/WelfareEligibility';
import WageFairness from './pages/WageFairness';
import GrievanceReport from './pages/GrievanceReport';
import GrievanceTracking from './pages/GrievanceTracking';
import AdminDashboard from './pages/AdminDashboard';
import WorkerMap from './pages/WorkerMap';
import HelpPage from './pages/HelpPage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  const { user } = useApp();
  return (
    <div className="app-shell">
      {user && <Navbar />}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/worker" element={<ProtectedRoute><WorkerDashboard /></ProtectedRoute>} />
          <Route path="/worker/profile" element={<ProtectedRoute><WorkerProfile /></ProtectedRoute>} />
          <Route path="/welfare" element={<ProtectedRoute><WelfareEligibility /></ProtectedRoute>} />
          <Route path="/wages" element={<ProtectedRoute><WageFairness /></ProtectedRoute>} />
          <Route path="/grievance" element={<ProtectedRoute><GrievanceReport /></ProtectedRoute>} />
          <Route path="/grievance/track" element={<ProtectedRoute><GrievanceTracking /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/map" element={<ProtectedRoute><WorkerMap /></ProtectedRoute>} />
          <Route path="/help" element={<ProtectedRoute><HelpPage /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {user && <ChatbotWidget />}
      {user && <Footer />}
      <Toaster position="top-right" toastOptions={{
        duration: 4000,
        style: { fontFamily: 'inherit', fontSize: '0.9rem' }
      }} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
