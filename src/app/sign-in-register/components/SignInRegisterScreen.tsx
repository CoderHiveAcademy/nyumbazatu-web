'use client';

import React, { useState } from 'react';
import SignInForm from './SignInForm';
import RegisterForm from './RegisterForm';
import BrandPanel from './BrandPanel';

export default function SignInRegisterScreen() {
  const [activeTab, setActiveTab] = useState<'signin' | 'register'>('signin');

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* Left brand panel */}
      <BrandPanel />

      {/* Right form panel */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 lg:px-16 xl:px-24 bg-white overflow-y-auto">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-10 lg:hidden">
            <img
              src="/assets/images/logo-black-1776758717895.png"
              alt="NyumbaZatu logo mark"
              className="h-9 w-auto"
            />
            <span className="text-xl font-bold text-[#111] tracking-tight">NyumbaZatu</span>
          </div>

          {/* Tab switcher */}
          <div className="flex bg-[#f5f5f5] rounded-xl p-1 mb-8">
            <button
              onClick={() => setActiveTab('signin')}
              className={`flex-1 py-2.5 text-sm font-600 rounded-lg transition-all duration-200 ${
                activeTab === 'signin' ?'bg-white text-[#111] shadow-card font-semibold' :'text-[#888] hover:text-[#555]'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-2.5 text-sm rounded-lg transition-all duration-200 ${
                activeTab === 'register' ?'bg-white text-[#111] shadow-card font-semibold' :'text-[#888] hover:text-[#555]'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Forms */}
          <div className="animate-fade-in">
            {activeTab === 'signin' ? (
              <SignInForm onSwitchToRegister={() => setActiveTab('register')} />
            ) : (
              <RegisterForm onSwitchToSignIn={() => setActiveTab('signin')} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}