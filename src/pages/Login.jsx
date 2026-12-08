import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/login', { email, password });
login(data, data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    }
  };

  const fillDemo = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('Password@123');
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center px-4 py-10">
      <div className="bg-white/95 rounded-3xl max-w-md w-full p-8 border border-sky-100 shadow-xl">
        <h1 className="text-2xl font-extrabold text-slate-900">Welcome Back</h1>
        <p className="text-xs text-slate-500 mt-1">Sign in to access your role-based Sahulat workspace.</p>

        {/* Quick Demo Role Buttons */}
        <div className="mt-4 p-3 rounded-2xl bg-sky-50 border border-sky-100">
          <p className="text-[11px] font-bold text-sky-800 mb-2">Quick Demo Autofill:</p>
          <div className="grid grid-cols-3 gap-2">
            <button type="button" onClick={() => fillDemo('customer@sahulat.pk')} className="bg-white text-sky-700 border border-sky-200 py-1.5 rounded-lg text-xs font-semibold hover:bg-sky-500 hover:text-white transition cursor-pointer">
              Customer
            </button>
            <button type="button" onClick={() => fillDemo('provider@sahulat.pk')} className="bg-white text-sky-700 border border-sky-200 py-1.5 rounded-lg text-xs font-semibold hover:bg-sky-500 hover:text-white transition cursor-pointer">
              Provider
            </button>
            <button type="button" onClick={() => fillDemo('admin@sahulat.pk')} className="bg-white text-sky-700 border border-sky-200 py-1.5 rounded-lg text-xs font-semibold hover:bg-sky-500 hover:text-white transition cursor-pointer">
              Admin
            </button>
          </div>
        </div>

        {error && <div className="mt-4 p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold">{error}</div>}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-600 text-white py-3 rounded-full text-sm font-semibold shadow-md shadow-sky-500/25 transition cursor-pointer"
          >
            Sign In →
          </button>
        </form>

        <p className="text-xs text-center text-slate-500 mt-5">
          New to Sahulat?{' '}
          <Link to="/register" className="text-sky-600 font-bold hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
