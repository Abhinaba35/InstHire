import { useState } from 'react';
import AuthPage from './pages/AuthPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import LandingPage from './pages/LandingPage.jsx';
import WorkerDashboard from './pages/WorkerDashboard.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import './index.css';

const Shell = () => {
  const { user } = useAuth();
  const [page, setPage] = useState('landing');

  if (user) {
    return user.role === 'worker' ? <WorkerDashboard /> : <Dashboard />;
  }
  if (page === 'landing') return <LandingPage onNavigate={setPage} />;
  if (page === 'login') return <AuthPage mode="login" onNavigate={setPage} />;
  if (page === 'register') return <AuthPage mode="register" onNavigate={setPage} />;
  if (page === 'worker-register')
    return <AuthPage mode="register" persona="worker" onNavigate={setPage} />;
  if (page === 'worker-login') return <AuthPage mode="login" persona="worker" onNavigate={setPage} />;
  return null;
};

const App = () => (
  <AuthProvider>
    <Shell />
  </AuthProvider>
);

export default App;
