import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Leaf, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('admin@pozhil.org');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.login(email, password);
      if (res.token) {
        localStorage.setItem('pozhil_admin_token', res.token);
        localStorage.setItem('pozhil_admin_user', JSON.stringify(res.admin));
        navigate('/admin/dashboard');
      } else {
        setError(res.message || 'Login failed');
      }
    } catch (err) {
      setError('Connection error or invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#081c15] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-gray-100 space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#1b4332] text-[#74c69d] flex items-center justify-center mx-auto shadow-md">
            <Leaf className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold font-['Outfit'] text-[#081c15]">POZHIL Admin Portal</h2>
          <p className="text-xs text-gray-500">Authorized personnel authentication dashboard</p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Admin Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                placeholder="admin@pozhil.org"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-[#1b4332] text-[#74c69d] hover:bg-[#2d6a4f] hover:text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
          </button>
        </form>

        <div className="pt-2 text-center text-[11px] text-gray-400 border-t border-gray-100">
          Default Admin Email: <code className="bg-gray-100 text-gray-700 px-1 py-0.5 rounded">admin@pozhil.org</code> | Password: <code className="bg-gray-100 text-gray-700 px-1 py-0.5 rounded">admin123</code>
        </div>

      </div>
    </div>
  );
}
