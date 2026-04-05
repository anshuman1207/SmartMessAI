import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { login, register } from '../lib/api';
import { IndiaMapBackground } from '../components/landing/IndiaMapBackground';

type Mode = 'login' | 'signup';

interface FormState {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const INITIAL_FORM: FormState = { name: '', email: '', password: '', confirmPassword: '' };

export default function AuthPage() {
  const [mode, setMode] = useState<Mode>('login');
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const update = (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm(prev => ({ ...prev, [field]: e.target.value }));
      setError('');
    };

  const switchMode = (next: Mode) => {
    setMode(next);
    setForm(INITIAL_FORM);
    setError('');
    setSuccess('');
    setShowPassword(false);
  };

  const validate = (): boolean => {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (mode === 'signup' && !form.name.trim()) {
      setError('Full name is required.'); return false;
    }
    if (!form.email.trim() || !emailRe.test(form.email)) {
      setError('Enter a valid email address.'); return false;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.'); return false;
    }
    if (mode === 'signup' && form.password !== form.confirmPassword) {
      setError('Passwords do not match.'); return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!validate()) return;
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
        router.push('/dashboard');
      } else {
        await register(form.name, form.email, form.password);
        setSuccess('Account created! Please sign in.');
        switchMode('login');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const isLogin = mode === 'login';

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-base-bg overflow-hidden font-sans">
      <IndiaMapBackground opacity="opacity-[0.15]" className="fixed inset-0" />
      
      <div className="relative z-10 flex flex-col items-center w-full max-w-md px-6">
        {/* Hero Logo & Tagline */}
        <div className="flex flex-col items-center gap-4 mb-10 text-center animate-fade-in-up">
          <div className="logo-hover cursor-pointer scale-110">
            <img 
              src="/assets/logo/smartmess-ai-logo.png" 
              alt="SmartMess AI Logo" 
              className="w-[200px] h-auto object-contain logo-blend-multiply"
            />
          </div>
          <p className="text-accent font-bold tracking-[0.25em] text-[10px] uppercase">
            AI-powered mess management
          </p>
        </div>

        {/* Login/Signup Card */}
        <div className="w-full bg-card-bg/80 backdrop-blur-3xl rounded-[2.5rem] p-10 border border-border-subtle/50 shadow-[0_32px_64px_rgba(0,0,0,0.08)] transition-all duration-500">
          {/* Tab switcher */}
          <div className="flex bg-base-bg/50 p-1.5 rounded-2xl mb-8 gap-1 border border-border-subtle/20">
            {(['login', 'signup'] as Mode[]).map(m => (
              <button
                key={m}
                type="button"
                onClick={() => switchMode(m)}
                className={`flex-1 py-3 px-4 text-[11px] font-bold rounded-xl transition-all duration-300 ${
                  mode === m 
                    ? 'bg-white text-base-text shadow-sm' 
                    : 'text-base-text/30 hover:text-base-text/50'
                }`}
              >
                {m === 'login' ? 'Sign in' : 'Create account'}
              </button>
            ))}
          </div>

          {/* Feedback banners */}
          {(error || success) && (
            <div className={`flex items-center gap-3 p-4 rounded-xl mb-6 text-[11px] font-bold border animate-in fade-in slide-in-from-top-2 ${
              error ? 'bg-red-500/5 border-red-500/20 text-red-600' : 'bg-green-500/5 border-green-500/20 text-green-600'
            }`}>
              <div className={`w-1.5 h-1.5 rounded-full ${error ? 'bg-red-500' : 'bg-green-500'} animate-pulse`} />
              {error || success}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            {!isLogin && (
              <div className="flex flex-col gap-2">
                <label className="text-[9px] font-black text-base-text/30 uppercase tracking-[0.2em] pl-1">Full Name</label>
                <input
                  type="text"
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={update('name')}
                  className="w-full bg-base-bg/40 border border-border-subtle/30 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-accent/40 focus:ring-8 focus:ring-accent/5 transition-all text-base-text"
                  required
                />
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-[9px] font-black text-base-text/30 uppercase tracking-[0.2em] pl-1">Email Address</label>
              <input
                type="email"
                placeholder="admin@smartmess.com"
                value={form.email}
                onChange={update('email')}
                className="w-full bg-base-bg/40 border border-border-subtle/30 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-accent/40 focus:ring-8 focus:ring-accent/5 transition-all text-base-text"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[9px] font-black text-base-text/30 uppercase tracking-[0.2em] pl-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={update('password')}
                  className="w-full bg-base-bg/40 border border-border-subtle/30 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-accent/40 focus:ring-8 focus:ring-accent/5 transition-all pr-14 text-base-text"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-base-text/20 hover:text-base-text/40 transition-colors"
                >
                  {showPassword ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full bg-accent text-white py-4.5 rounded-[1.25rem] font-black text-xs uppercase tracking-[0.2em] shadow-[0_12px_40px_rgba(212,123,74,0.35)] hover:shadow-[0_20px_60px_rgba(212,123,74,0.45)] hover:-translate-y-1 active:translate-y-0 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (isLogin ? 'Authenticating...' : 'Registering...') : (isLogin ? 'Sign in' : 'Join Now')}
            </button>
          </form>

          <p className="mt-10 text-center text-[10px] text-base-text/30 font-bold uppercase tracking-widest">
            {isLogin ? "New to SmartMess AI?" : "Already have an account?"}{' '}
            <button
              onClick={() => switchMode(isLogin ? 'signup' : 'login')}
              className="text-accent font-black hover:opacity-80 transition-opacity ml-1"
            >
              {isLogin ? "Create Account" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}