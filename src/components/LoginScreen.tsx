/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Droplet, Lock, Mail, CheckCircle, ArrowLeftRight, ArrowLeft } from 'lucide-react';
import { UserRole, User } from '../types';
// @ts-ignore
import bnpbWaterDeliveryImg from '../assets/images/bnpb_water_delivery_1781845353755.jpg';

interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
  onBack?: () => void;
}

export default function LoginScreen({ onLoginSuccess, onBack }: LoginScreenProps) {
  const [role, setRole] = useState<UserRole>('ADMIN_BNPB');
  const [email, setEmail] = useState('admin@bnpb.go.id');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [registeredFeedback, setRegisteredFeedback] = useState(false);

  // Auto-fill credentials depending on chosen role to speed up evaluations
  useEffect(() => {
    switch (role) {
      case 'ADMIN_BNPB':
        setEmail('admin@bnpb.go.id');
        setPassword('admin2026');
        break;
      case 'SUPIR_TANGKI':
        setEmail('agus.santoso@simpati.go.id');
        setPassword('supir2026');
        break;
      case 'OTORITAS_SETEMPAT':
        setEmail('lurah.pasarminggu@simpati.go.id');
        setPassword('otoritas2026');
        break;
    }
    setErrorMessage('');
  }, [role]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage('Email dan password tidak boleh kosong.');
      return;
    }

    let displayName = 'User SIMPATI';
    let partnerId = undefined;
    
    if (role === 'ADMIN_BNPB') {
      displayName = 'Drs. Heri Sulistyo (Admin BNPB)';
    } else if (role === 'SUPIR_TANGKI') {
      displayName = 'Agus Santoso';
      partnerId = 'DRV-001';
    } else if (role === 'OTORITAS_SETEMPAT') {
      displayName = 'H. Syamsul Bachri (Lurah Pasar Minggu)';
    }

    onLoginSuccess({
      email,
      name: displayName,
      role,
      driverId: partnerId,
      location: role === 'OTORITAS_SETEMPAT' ? 'Jakarta' : undefined
    });
  };

  const simulateNewAdminRegister = () => {
    setRegisteredFeedback(true);
    setTimeout(() => {
      setRegisteredFeedback(false);
    }, 4500);
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row antialiased bg-[#F8FAFC]">
      
      {/* 1. LEFT SIDE: Custom visual matching exactly the mock image */}
      <div className="relative lg:w-1/2 flex flex-col justify-center items-center p-8 sm:p-12 lg:p-16 overflow-hidden min-h-[340px] lg:min-h-screen">
        {/* Beautiful high quality image with clean safe water supply representing water relief */}
        <img 
          src={bnpbWaterDeliveryImg}
          alt="Sistem Monitoring Pengiriman Air Tangki"
          className="absolute inset-0 w-full h-full object-cover select-none animate-fade-in"
          referrerPolicy="no-referrer"
        />
        {/* Soft linear gradient vignette to match mockup tone */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/35 to-black/55"></div>
        
        {/* Visual elements overlaid in the center of the left panel */}
        <div className="relative flex flex-col items-center text-center justify-center max-w-xl z-10 text-white select-none">
          {/* Blue Droplet badge matching mock placement */}
          <div className="w-18 h-18 rounded-full bg-blue-500/20 backdrop-blur-md flex items-center justify-center border border-white/30 mb-5 shadow-lg">
            <Droplet className="w-10 h-10 text-blue-300 fill-blue-400 stroke-[1.5]" />
          </div>
          
          <h1 className="text-2xl sm:text-3xl lg:text-4.5xl font-black text-white leading-tight tracking-tight mb-4 drop-shadow-md">
            Sistem Monitoring Pengiriman Air Tangki
          </h1>
          
          <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed max-w-md drop-shadow-sm opacity-90">
            Membantu korban bencana dengan distribusi air yang lebih efektif dan transparan
          </p>
        </div>
      </div>

      {/* 2. RIGHT SIDE: Clean White Card on top of subtle pale gray backdrop */}
      <div className="lg:w-1/2 flex flex-col items-center justify-center p-6 sm:p-10 lg:p-16 bg-[#F8FAFC]">
        <div className="w-full max-w-[430px] flex flex-col">
          
          {/* Login Card */}
          <div className="bg-white border border-slate-100 p-8 sm:p-10 rounded-3xl shadow-xl shadow-slate-100/80 transition-all">
            
            {onBack && (
              <button 
                type="button"
                onClick={onBack}
                id="login-back-to-landing-btn"
                className="mb-6 inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 transition duration-150 cursor-pointer select-none"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-slate-400" />
                <span>Kembali ke Beranda</span>
              </button>
            )}

            {/* Top Logo and Tagline exactly matching mock image */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center space-x-2.5 mb-2 select-none">
                <div className="text-blue-600 font-black">
                  <Droplet className="w-6.5 h-6.5 fill-blue-50 text-blue-600 stroke-[2.5]" />
                </div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                  SIMPATI
                </h2>
              </div>
              
              <p className="text-[10px] text-slate-400 font-medium leading-tight mt-1 max-w-[280px] mx-auto select-none">
                Sistem Informasi Monitoring Pengiriman Air Tangki
              </p>
            </div>

            {/* Simulated segment role selector for testing flexibility */}
            <div className="mt-4 mb-8 p-2 bg-slate-50 border border-slate-200/60 rounded-xl">
              <span className="block text-[10px] font-semibold text-slate-500 text-center pt-1 pb-2">
                Pilih Akun / Peran Masuk
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['ADMIN_BNPB', 'SUPIR_TANGKI', 'OTORITAS_SETEMPAT'] as UserRole[]).map((r) => {
                  const isSelected = role === r;
                  let label = 'Admin';
                  if (r === 'SUPIR_TANGKI') label = 'Supir';
                  if (r === 'OTORITAS_SETEMPAT') label = 'Lurah';

                  return (
                    <button
                      key={r}
                      type="button"
                      id={`login-role-select-${r.toLowerCase()}`}
                      onClick={() => setRole(r)}
                      className={`py-2 px-1 rounded-lg text-[11px] font-extrabold text-center transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {registeredFeedback && (
              <div className="mb-5 p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-100 text-xs flex items-start space-x-2 animate-fade-in">
                <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                <span>Registrasi dikirim ke Administrator BNPB Pusat untuk verifikasi manual.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Email Input Field */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1.5 select-none">
                  Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4 text-slate-450" />
                  </div>
                  <input
                    type="email"
                    required
                    id="login-email-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full h-11 pl-10 pr-4 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-colors"
                    placeholder="admin@bnpb.go.id"
                  />
                </div>
              </div>

              {/* Password Input Field */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1.5 select-none">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4 text-slate-450" />
                  </div>
                  <input
                    type="password"
                    required
                    id="login-password-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full h-11 pl-10 pr-4 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-colors"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {errorMessage && (
                <div className="text-red-600 text-xs font-semibold bg-red-50 border border-red-100 p-2.5 rounded-lg">
                  {errorMessage}
                </div>
              )}

              {/* Checkbox and Forgot Password block */}
              <div className="flex items-center justify-between pt-1 select-none">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4.5 w-4.5 rounded border-slate-200 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-xs text-slate-500 font-semibold cursor-pointer">
                    Ingat saya
                  </label>
                </div>
                
                <a href="#forgot" className="text-xs text-blue-600 hover:text-blue-500 font-bold hover:underline transition">
                  Lupa password?
                </a>
              </div>

              {/* Login Action Submit Button */}
              <button
                type="submit"
                id="login-submit-btn"
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-md shadow-blue-500/10 hover:shadow-lg transition-all duration-200 cursor-pointer select-none"
              >
                <span>Login</span>
                <span className="text-sm font-bold">→</span>
              </button>
            </form>

            {/* Custom footer trigger within the card */}
            <div className="mt-5 pt-4 text-center border-t border-slate-100">
              <span className="text-[11px] text-slate-400 font-semibold select-none">
                Khusus Admin BNPB?{' '}
              </span>
              <button
                type="button"
                id="register-new-admin-btn"
                onClick={simulateNewAdminRegister}
                className="text-[11px] text-blue-600 hover:text-blue-700 hover:underline font-extrabold cursor-pointer"
              >
                Registrasi Akun Baru di Sini
              </button>
            </div>
          </div>

          {/* Signature branding notice bottom */}
          <div className="text-center mt-6 select-none">
            <span className="text-[10px] text-slate-400 font-bold tracking-tight">
              © 2026 SIMPATI
            </span>
          </div>

        </div>
      </div>

    </div>
  );
}
