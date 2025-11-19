import { useState } from 'react';
import AuthPage from './pages/AuthPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import LandingPage from './pages/LandingPage.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import './index.css';

const Shell = () => {
  const { user } = useAuth();
  const [page, setPage] = useState('landing');

  if (user) return <Dashboard />;
  if (page === 'landing') return <LandingPage onNavigate={setPage} />;
  if (page === 'login') return <AuthPage mode="login" onNavigate={setPage} />;
  if (page === 'register') return <AuthPage mode="register" onNavigate={setPage} />;
  return null;
};

const App = () => (
  <AuthProvider>
    <Shell />
  </AuthProvider>
);

export default App;
