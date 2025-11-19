import React from 'react';
import AuthForm from '../components/AuthForm.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const AuthPage = ({ mode = 'login', onNavigate }) => {
  const { login, register, authLoading } = useAuth();
  const [error, setError] = React.useState('');

  const handleSubmit = async (values) => {
    setError('');
    try {
      if (mode === 'login') {
        await login({ email: values.email, password: values.password });
      } else {
        await register(values);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-100 via-purple-100 to-sky-50 overflow-hidden">
      {/* SVG background */}
      <svg className="absolute top-0 left-0 w-full h-80 md:h-96 -z-10" viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill="url(#paint0_linear)" fillOpacity="1" d="M0,96L60,101.3C120,107,240,117,360,133.3C480,149,600,171,720,181.3C840,192,960,192,1080,186.7C1200,181,1320,171,1380,165.3L1440,160L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z" />
        <defs>
          <linearGradient id="paint0_linear" x1="0" y1="0" x2="1440" y2="320" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6366f1" />
            <stop offset="1" stopColor="#a5b4fc" />
          </linearGradient>
        </defs>
      </svg>
      <div className="z-10 w-full max-w-xl mx-auto bg-white/95 rounded-3xl shadow-2xl p-10 flex flex-col items-center border border-indigo-100">
        <h1 className="text-4xl font-extrabold text-indigo-700 mb-2 drop-shadow-lg tracking-tight text-center">{mode === 'login' ? 'Login to InstHIre' : 'Create your InstHIre Account'}</h1>
        <p className="text-base text-slate-700 mb-6 text-center max-w-md">
          {mode === 'login'
            ? 'Welcome back! Log in to your MSME hiring dashboard.'
            : 'Register your MSME and start hiring in seconds with role templates, voice search, and instant offers.'}
        </p>
        <div className="w-full">
          <AuthForm mode={mode} loading={authLoading} onSubmit={handleSubmit} error={error} />
        </div>
        <div className="flex flex-col md:flex-row gap-4 mt-6 w-full justify-between items-center">
          <button
            className="text-indigo-600 hover:underline text-sm"
            onClick={() => onNavigate('landing')}
          >
            ← Back to Home
          </button>
          <button
            type="button"
            className="text-sm text-indigo-600 hover:underline"
            onClick={() => onNavigate(mode === 'login' ? 'register' : 'login')}
          >
            {mode === 'login' ? 'Need an account?' : 'Already registered?'}
          </button>
        </div>
      </div>
      {/* SVG footer */}
      <svg className="absolute bottom-0 left-0 w-full h-40 md:h-64 -z-10" viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill="url(#paint1_linear)" fillOpacity="1" d="M0,224L60,197.3C120,171,240,117,360,117.3C480,117,600,171,720,197.3C840,224,960,224,1080,197.3C1200,171,1320,117,1380,90.7L1440,64L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z" />
        <defs>
          <linearGradient id="paint1_linear" x1="0" y1="0" x2="1440" y2="320" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a5b4fc" />
            <stop offset="1" stopColor="#6366f1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default AuthPage;


