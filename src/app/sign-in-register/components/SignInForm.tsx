'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Copy, Check, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface SignInFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

const DEMO_CREDENTIALS = [
  { role: 'Org Admin', email: 'admin@savannalodges.co.ke', password: 'Demo@NZ2026' },
  { role: 'Asset Manager', email: 'manager@savannalodges.co.ke', password: 'Demo@NZ2026' },
  { role: 'Front Desk', email: 'desk@savannalodges.co.ke', password: 'Demo@NZ2026' },
];

interface Props {
  onSwitchToRegister: () => void;
}

export default function SignInForm({ onSwitchToRegister }: Props) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SignInFormData>({
    defaultValues: { rememberMe: false },
  });

  const handleCopy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleUseDemoCredential = (email: string, password: string) => {
    setValue('email', email);
    setValue('password', password);
    toast.success('Demo credentials filled');
  };

  // Backend integration point: POST /api/auth/sign-in
  const onSubmit = async (data: SignInFormData) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));

    const validEmails = DEMO_CREDENTIALS.map((c) => c.email);
    if (validEmails.includes(data.email) && data.password === 'Demo@NZ2026') {
      toast.success('Welcome back! Redirecting to your workspace...');
      setTimeout(() => router.push('/workspace-hub'), 800);
    } else {
      toast.error('Invalid credentials — use the demo accounts below to sign in');
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h2 className="text-2xl font-bold text-[#111] tracking-tight">Welcome back</h2>
        <p className="mt-1 text-sm text-[#888]">Sign in to your NyumbaZatu workspace</p>
      </div>

      {/* Google auth */}
      <button
        type="button"
        className="w-full flex items-center justify-center gap-3 border border-[#eee] rounded-xl py-3 text-sm font-medium text-[#333] hover:bg-[#f5f5f5] transition-all duration-150 active:scale-[0.99]"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
          <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
          <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
          <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
        </svg>
        Continue with Google
      </button>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-[#eee]" />
        <span className="text-xs text-[#aaa] font-medium">or sign in with email</span>
        <div className="flex-1 h-px bg-[#eee]" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">
            Business Email
          </label>
          <input
            type="email"
            placeholder="you@yourcompany.co.ke"
            className={`w-full border rounded-xl px-4 py-3 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all duration-150 bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 ${
              errors.email ? 'border-red-400 bg-red-50/30' : 'border-[#eee] hover:border-[#ddd]'
            }`}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
            })}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-sm font-semibold text-[#333]">Password</label>
            <a href="#" className="text-xs text-[#888] hover:text-[#111] transition-colors">
              Forgot password?
            </a>
          </div>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              className={`w-full border rounded-xl px-4 py-3 pr-12 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all duration-150 bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 ${
                errors.password ? 'border-red-400 bg-red-50/30' : 'border-[#eee] hover:border-[#ddd]'
              }`}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Password must be at least 6 characters' },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#aaa] hover:text-[#555] transition-colors"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.password.message}</p>
          )}
        </div>

        {/* Remember me */}
        <div className="flex items-center gap-2.5">
          <input
            type="checkbox"
            id="rememberMe"
            className="w-4 h-4 rounded border-[#ddd] accent-[#111]"
            {...register('rememberMe')}
          />
          <label htmlFor="rememberMe" className="text-sm text-[#555] cursor-pointer">
            Keep me signed in for 30 days
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#111] text-white rounded-xl py-3.5 text-sm font-semibold hover:bg-[#333] active:scale-[0.99] transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          style={{ minHeight: '48px' }}
        >
          {isLoading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Signing in...</span>
            </>
          ) : (
            'Sign In to Workspace'
          )}
        </button>
      </form>

      <p className="text-center text-sm text-[#888]">
        Don&apos;t have an account?{' '}
        <button
          onClick={onSwitchToRegister}
          className="text-[#111] font-semibold hover:underline"
        >
          Create one free
        </button>
      </p>

      {/* Demo credentials */}
      <div className="border border-[#eee] rounded-2xl p-4 bg-[#fafafa]">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1.5 h-1.5 rounded-full bg-[#111]" />
          <span className="text-xs font-semibold text-[#555] uppercase tracking-wider">Demo Accounts</span>
        </div>
        <div className="space-y-2">
          {DEMO_CREDENTIALS.map((cred) => (
            <div
              key={`demo-${cred.role}`}
              className="flex items-center justify-between bg-white border border-[#eee] rounded-xl px-3 py-2.5 group"
            >
              <div className="min-w-0 flex-1">
                <div className="text-xs font-semibold text-[#333]">{cred.role}</div>
                <div className="text-xs text-[#888] font-mono truncate">{cred.email}</div>
              </div>
              <div className="flex items-center gap-1.5 ml-2 flex-shrink-0">
                <button
                  onClick={() => handleCopy(cred.email, `email-${cred.role}`)}
                  className="p-1.5 rounded-lg hover:bg-[#f5f5f5] text-[#aaa] hover:text-[#555] transition-colors"
                  title="Copy email"
                >
                  {copiedField === `email-${cred.role}` ? <Check size={13} className="text-green-600" /> : <Copy size={13} />}
                </button>
                <button
                  onClick={() => handleUseDemoCredential(cred.email, cred.password)}
                  className="text-xs font-semibold text-[#111] bg-[#eee] hover:bg-[#ddd] px-2.5 py-1 rounded-lg transition-colors"
                >
                  Use
                </button>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-xs text-[#aaa]">Password for all demo accounts: <span className="font-mono font-semibold text-[#666]">Demo@NZ2026</span></p>
      </div>
    </div>
  );
}