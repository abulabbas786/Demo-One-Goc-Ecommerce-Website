import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../store/AuthContext';

function validate(mode, fields) {
  const errors = {};
  if (mode === 'signup' && !fields.name.trim()) errors.name = 'Name is required.';
  if (!fields.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'A valid email is required.';
  }
  if (!fields.password || fields.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  if (mode === 'signup' && fields.password !== fields.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
}

export default function Auth() {
  const { login, signup, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  // Redirect if already logged in
  if (user) {
    navigate(from, { replace: true });
    return null;
  }

  const [mode, setMode] = useState('login');
  const [fields, setFields] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  function update(key, val) {
    setFields((f) => ({ ...f, [key]: val }));
    if (errors[key]) setErrors((e) => { const n = { ...e }; delete n[key]; return n; });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    const errs = validate(mode, fields);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    const result =
      mode === 'login'
        ? login(fields.email, fields.password)
        : signup(fields.name, fields.email, fields.password);
    setLoading(false);

    if (!result.success) {
      setServerError(result.error);
    } else {
      navigate(from, { replace: true });
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-slate-50">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="card p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="text-xl font-extrabold text-brand-700 font-serif">
              Rizvi Publish Co Ltd.
            </Link>
            <h1 className="mt-4 text-2xl font-bold text-gray-900">
              {mode === 'login' ? 'Welcome back' : 'Create an account'}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {mode === 'login'
                ? 'Sign in to your account to continue.'
                : 'Join us and start reading today.'}
            </p>
          </div>

          {/* Toggle tabs */}
          <div className="flex rounded-lg overflow-hidden border border-gray-200 mb-6">
            {['login', 'signup'].map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setErrors({}); setServerError(''); }}
                className={`flex-1 py-2.5 text-sm font-semibold transition-colors ${
                  mode === m
                    ? 'bg-brand-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {/* Server error */}
          {serverError && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-600 flex items-start gap-2">
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  value={fields.name}
                  onChange={(e) => update('name', e.target.value)}
                  className={`input ${errors.name ? 'border-red-400 ring-2 ring-red-100' : ''}`}
                  placeholder="Jane Doe"
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={fields.email}
                onChange={(e) => update('email', e.target.value)}
                className={`input ${errors.email ? 'border-red-400 ring-2 ring-red-100' : ''}`}
                placeholder="you@email.com"
              />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={fields.password}
                onChange={(e) => update('password', e.target.value)}
                className={`input ${errors.password ? 'border-red-400 ring-2 ring-red-100' : ''}`}
                placeholder="••••••••"
              />
              {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
            </div>

            {mode === 'signup' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="confirmPassword">Confirm Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  value={fields.confirmPassword}
                  onChange={(e) => update('confirmPassword', e.target.value)}
                  className={`input ${errors.confirmPassword ? 'border-red-400 ring-2 ring-red-100' : ''}`}
                  placeholder="••••••••"
                />
                {errors.confirmPassword && <p className="mt-1 text-xs text-red-500">{errors.confirmPassword}</p>}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-base mt-2"
            >
              {loading
                ? 'Please wait…'
                : mode === 'login'
                ? 'Sign In'
                : 'Create Account'}
            </button>
          </form>

          {mode === 'login' && (
            <p className="mt-5 text-center text-xs text-gray-400">
              Demo accounts: alice@example.com / password123
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
