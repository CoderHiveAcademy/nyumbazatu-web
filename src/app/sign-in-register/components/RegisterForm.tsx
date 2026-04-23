'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Loader2, Building2 } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface RegisterFormData {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  companyCode: string;
  agreeTerms: boolean;
}

interface Props {
  onSwitchToSignIn: () => void;
}

export default function RegisterForm({ onSwitchToSignIn }: Props) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [joinMode, setJoinMode] = useState<'create' | 'join'>('create');

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>();

  const passwordValue = watch('password');

  // Backend integration point: POST /api/auth/register
  const onSubmit = async (_data: RegisterFormData) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    toast.success('Account created! Setting up your workspace...');
    setTimeout(() => router.push('/onboarding-wizard'), 900);
    setIsLoading(false);
  };

  return (
    <div className="space-y-5 animate-slide-up">
      <div>
        <h2 className="text-2xl font-bold text-[#111] tracking-tight">Create your account</h2>
        <p className="mt-1 text-sm text-[#888]">Start managing your properties in minutes</p>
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
        Sign up with Google
      </button>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-[#eee]" />
        <span className="text-xs text-[#aaa] font-medium">or register with email</span>
        <div className="flex-1 h-px bg-[#eee]" />
      </div>

      {/* Intent toggle */}
      <div className="flex bg-[#f5f5f5] rounded-xl p-1">
        <button
          type="button"
          onClick={() => setJoinMode('create')}
          className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all duration-150 flex items-center justify-center gap-1.5 ${
            joinMode === 'create' ? 'bg-white text-[#111] shadow-card' : 'text-[#888]'
          }`}
        >
          <Building2 size={13} />
          Create New Company
        </button>
        <button
          type="button"
          onClick={() => setJoinMode('join')}
          className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all duration-150 ${
            joinMode === 'join' ? 'bg-white text-[#111] shadow-card' : 'text-[#888]'
          }`}
        >
          Join Existing Company
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Full name */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">Full Name</label>
          <input
            type="text"
            placeholder="Amara Wanjiku"
            className={`w-full border rounded-xl px-4 py-3 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all duration-150 bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 ${
              errors.fullName ? 'border-red-400' : 'border-[#eee] hover:border-[#ddd]'
            }`}
            {...register('fullName', { required: 'Full name is required' })}
          />
          {errors.fullName && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.fullName.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">Business Email</label>
          <input
            type="email"
            placeholder="you@yourcompany.co.ke"
            className={`w-full border rounded-xl px-4 py-3 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all duration-150 bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 ${
              errors.email ? 'border-red-400' : 'border-[#eee] hover:border-[#ddd]'
            }`}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
            })}
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.email.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">Phone Number</label>
          <div className="flex gap-2">
            <div className="border border-[#eee] rounded-xl px-3 py-3 text-sm text-[#555] bg-[#fafafa] flex items-center gap-1.5 flex-shrink-0">
              <span>🇰🇪</span>
              <span className="font-medium">+254</span>
            </div>
            <input
              type="tel"
              placeholder="712 345 678"
              className={`flex-1 border rounded-xl px-4 py-3 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all duration-150 bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 ${
                errors.phone ? 'border-red-400' : 'border-[#eee] hover:border-[#ddd]'
              }`}
              {...register('phone', { required: 'Phone number is required' })}
            />
          </div>
          {errors.phone && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.phone.message}</p>}
        </div>

        {/* Company code (join mode) */}
        {joinMode === 'join' && (
          <div className="animate-fade-in">
            <label className="block text-sm font-semibold text-[#333] mb-1.5">Company Invite Code</label>
            <p className="text-xs text-[#888] mb-2">Ask your company admin for the 8-character invite code</p>
            <input
              type="text"
              placeholder="e.g. SL-2026-XK"
              className="w-full border border-[#eee] hover:border-[#ddd] rounded-xl px-4 py-3 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all duration-150 bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 font-mono tracking-wider"
              {...register('companyCode')}
            />
          </div>
        )}

        {/* Password */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">Password</label>
          <p className="text-xs text-[#888] mb-2">Minimum 8 characters with at least one number</p>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              className={`w-full border rounded-xl px-4 py-3 pr-12 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all duration-150 bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 ${
                errors.password ? 'border-red-400' : 'border-[#eee] hover:border-[#ddd]'
              }`}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Password must be at least 8 characters' },
              })}
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#aaa] hover:text-[#555]">
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.password.message}</p>}
        </div>

        {/* Confirm password */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">Confirm Password</label>
          <div className="relative">
            <input
              type={showConfirm ? 'text' : 'password'}
              placeholder="Repeat your password"
              className={`w-full border rounded-xl px-4 py-3 pr-12 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all duration-150 bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 ${
                errors.confirmPassword ? 'border-red-400' : 'border-[#eee] hover:border-[#ddd]'
              }`}
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (v) => v === passwordValue || 'Passwords do not match',
              })}
            />
            <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#aaa] hover:text-[#555]">
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.confirmPassword && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.confirmPassword.message}</p>}
        </div>

        {/* Terms */}
        <div className="flex items-start gap-2.5">
          <input
            type="checkbox"
            id="agreeTerms"
            className="w-4 h-4 mt-0.5 rounded border-[#ddd] accent-[#111] flex-shrink-0"
            {...register('agreeTerms', { required: 'You must agree to the terms' })}
          />
          <label htmlFor="agreeTerms" className="text-xs text-[#555] leading-relaxed cursor-pointer">
            I agree to the{' '}
            <a href="#" className="text-[#111] font-semibold hover:underline">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-[#111] font-semibold hover:underline">Privacy Policy</a>
          </label>
        </div>
        {errors.agreeTerms && <p className="text-xs text-red-500 font-medium">{errors.agreeTerms.message}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#111] text-white rounded-xl py-3.5 text-sm font-semibold hover:bg-[#333] active:scale-[0.99] transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          style={{ minHeight: '48px' }}
        >
          {isLoading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Creating account...</span>
            </>
          ) : (
            joinMode === 'create' ? 'Create Account & Company' : 'Create Account & Join'
          )}
        </button>
      </form>

      <p className="text-center text-sm text-[#888]">
        Already have an account?{' '}
        <button onClick={onSwitchToSignIn} className="text-[#111] font-semibold hover:underline">
          Sign in
        </button>
      </p>
    </div>
  );
}