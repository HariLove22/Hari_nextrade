'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { Lock, Mail, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import ThemeToggle from '@/components/ThemeToggle';
import { useAuthRehydrated } from '@/hooks/useAuthRehydrated';

const BRAND_GRADIENT = 'linear-gradient(135deg,#2563EB,#7C3AED,#EC4899,#F59E0B)';

export default function LoginPage() {
  const router = useRouter();
  const { login, checkAuth } = useAuthStore();
  const authRehydrated = useAuthRehydrated();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authRehydrated) return;
    if (checkAuth()) router.replace('/dashboard');
  }, [authRehydrated, checkAuth, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      toast.success('Welcome back!');
      router.push('/dashboard');
    } catch (err: any) {
      const msg = err?.message || 'Login failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!authRehydrated) {
    return (
      <div className="relative min-h-screen bg-[#070A14] flex items-center justify-center p-4">
        <Loader2 size={24} className="animate-spin text-white/40" />
      </div>
    );
  }

  const inputCls =
    'w-full pl-9 pr-3 py-2.5 text-sm rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 outline-none transition focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/25';

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-[#070A14]">
      {/* Background image — same as the trader login/sign-up */}
      <img
        src="/auth-bg.png"
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Overlay — keeps the image clearly visible while text stays readable */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(6,8,18,0.5) 0%, rgba(6,8,18,0.66) 100%)' }}
      />
      {/* Brand aura glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full blur-[130px] bg-[radial-gradient(closest-side,rgba(124,58,237,0.32),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-1/4 w-[480px] h-[480px] rounded-full blur-[130px] bg-[radial-gradient(closest-side,rgba(37,99,235,0.26),transparent_70%)]"
      />

      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      <div className="relative z-10 w-full max-w-sm">
        {/* Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <img
              src="/nextrade-horizontal.svg"
              alt="NexTrade"
              className="h-11 w-auto object-contain"
            />
          </div>
          <h1 className="text-2xl font-bold text-white">
            NexTrade{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: BRAND_GRADIENT }}
            >
              Admin
            </span>
          </h1>
          <p className="text-[11px] text-white/50 mt-1.5 uppercase tracking-[0.22em]">
            Broker Administration Panel
          </p>
        </div>

        {/* Login Card */}
        <form
          onSubmit={handleSubmit}
          className="relative overflow-hidden rounded-2xl p-6 space-y-4 border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-[0_24px_70px_-15px_rgba(0,0,0,0.75)]"
        >
          {/* gradient top edge */}
          <div
            aria-hidden
            className="absolute top-0 inset-x-0 h-px"
            style={{ background: 'linear-gradient(90deg,transparent,#7C3AED,#EC4899,transparent)' }}
          />

          <div className="space-y-1.5">
            <label className="text-xs text-white/70 font-medium">Email</label>
            <div className="relative">
              <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@nextrade.com"
                required
                className={inputCls}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-white/70 font-medium">Password</label>
            <div className="relative">
              <Lock
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
              />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                autoComplete="current-password"
                className={`${inputCls} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-white/40 hover:text-white hover:bg-white/10 transition"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-md px-3 py-2">
              <AlertCircle size={14} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 text-sm font-semibold rounded-lg text-white transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_6px_22px_rgba(124,58,237,0.4)]"
            style={{ background: BRAND_GRADIENT }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 size={14} className="animate-spin" />
                Signing in...
              </span>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <p className="text-center text-[11px] text-white/40 mt-6">
          NexTrade Admin v1.0 &middot; Secure Access Only
        </p>
      </div>
    </div>
  );
}
