import React, { useState } from 'react';
import { Lock, User, Sparkles, X, ShieldCheck, ArrowRight } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === 'admin' && password.trim() === 'admin') {
      setError('');
      onLoginSuccess();
    } else {
      setError('Invalid credentials. Use username: admin and password: admin.');
    }
  };

  const handleQuickFill = () => {
    setUsername('admin');
    setPassword('admin');
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-[#16133a] border border-indigo-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl text-indigo-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-indigo-400 hover:text-white rounded-full hover:bg-indigo-900/50 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 mb-3">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-white tracking-tight">
            Sign In to NorthStar
          </h2>
          <p className="text-xs text-indigo-300/80 mt-1">
            Access Aarav Mehta’s live profile, score analytics, and AI coach
          </p>
        </div>

        {/* Demo Credentials Alert Box */}
        <div className="mb-6 p-3.5 rounded-2xl bg-indigo-900/40 border border-indigo-700/50 flex items-start justify-between gap-3 text-xs">
          <div>
            <div className="font-semibold text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Demo Account Credentials
            </div>
            <div className="text-indigo-200 mt-1 space-y-0.5 font-mono text-[11px]">
              <div>Username: <span className="text-white font-bold">admin</span></div>
              <div>Password: <span className="text-white font-bold">admin</span></div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleQuickFill}
            className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-[11px] font-bold transition-colors shrink-0"
          >
            Auto Fill
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-indigo-200 mb-1.5">
              Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-indigo-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full pl-10 pr-4 py-2.5 bg-indigo-950/70 border border-indigo-800/80 rounded-xl text-xs text-white placeholder-indigo-500 focus:outline-none focus:border-amber-500 transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-indigo-200 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-indigo-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-indigo-950/70 border border-indigo-800/80 rounded-xl text-xs text-white placeholder-indigo-500 focus:outline-none focus:border-amber-500 transition-colors"
                required
              />
            </div>
          </div>

          {error && (
            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs text-center font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-indigo-950 font-bold text-xs shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all mt-2"
          >
            <span>Enter NorthStar Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
