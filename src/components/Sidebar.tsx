/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Activity, 
  FileText, 
  Truck, 
  History, 
  User as UserIcon, 
  LogOut,
  Menu,
  X,
  ChevronRight,
  Droplet
} from 'lucide-react';
import { User, UserRole } from '../types';

interface SidebarProps {
  currentUser: User | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export default function Sidebar({ 
  currentUser, 
  activeTab, 
  setActiveTab, 
  onLogout
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!currentUser) return null;

  const navItemsMap = {
    dashboard: { id: 'dashboard', label: 'Dashboard', icon: Activity, desc: 'Ikhtisar & Peta Real-Time' },
    pengajuan: { id: 'pengajuan', label: 'Pengajuan Air', icon: FileText, desc: 'Permohonan Otoritas' },
    armada: { id: 'armada', label: 'Kelola Armada', icon: Truck, desc: 'Supir & Kendaraan Tangki' },
    riwayat: { id: 'riwayat', label: 'Riwayat Logistik', icon: History, desc: 'Laporan Lintas Distribusi' },
    driver: { id: 'driver', label: 'Panel Supir', icon: UserIcon, desc: 'Lembar Kendali Pengirim' },
  };

  let filteredNavItems: Array<{ id: string; label: string; icon: any; desc: string }> = [];
  if (currentUser.role === 'ADMIN_BNPB') {
    filteredNavItems = [
      navItemsMap.dashboard,
      navItemsMap.pengajuan,
      navItemsMap.armada,
      navItemsMap.driver,
      navItemsMap.riwayat,
    ];
  } else if (currentUser.role === 'OTORITAS_SETEMPAT') {
    filteredNavItems = [
      navItemsMap.dashboard,
      navItemsMap.pengajuan,
      navItemsMap.riwayat,
    ];
  } else if (currentUser.role === 'SUPIR_TANGKI') {
    filteredNavItems = [
      navItemsMap.dashboard,
      navItemsMap.driver,
      navItemsMap.riwayat,
    ];
  }

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case 'ADMIN_BNPB': return 'bg-red-50 text-red-650 border-red-200/60';
      case 'OTORITAS_SETEMPAT': return 'bg-amber-50 text-amber-655 border-amber-200/60';
      case 'SUPIR_TANGKI': return 'bg-emerald-50 text-emerald-655 border-emerald-200/60';
    }
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case 'ADMIN_BNPB': return 'Admin BNPB';
      case 'OTORITAS_SETEMPAT': return 'Otoritas Setempat';
      case 'SUPIR_TANGKI': return 'Supir Tangki';
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#EBF4FC] via-[#F5FAFF] to-[#E5F1FD] text-slate-700">
      
      {/* 1. Header Branding Area (Water Drop branding) */}
      <div className="p-5 border-b border-blue-100/80 flex items-center justify-between bg-white/45 backdrop-blur-xs">
        <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => { setActiveTab('dashboard'); setMobileOpen(false); }}>
          <div className="flex items-center bg-blue-600 px-2.5 py-1 rounded shadow-sm border border-blue-400 text-white">
            <Droplet className="w-4 h-4 fill-white mr-1 text-blue-200 animate-pulse" />
            <span className="font-extrabold text-xs tracking-tight select-none">Simpati</span>
          </div>
          <div className="h-6 w-[1px] bg-blue-200"></div>
          <div className="flex flex-col leading-tight select-none">
            <span className="text-blue-900 font-black text-[11px] tracking-wider font-semibold text-slate-800">Water Delivery</span>
            <span className="text-blue-500 text-[8px] font-bold tracking-wider text-slate-500">Bnpb - Ri 2026</span>
          </div>
        </div>
        
        {/* Mobile close button inside the sidebar */}
        <button 
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-blue-900 hover:bg-blue-100/50 transition"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* 2. User Info & Simulated Role Switcher Widget (Frosted light design) */}
      <div className="p-4 mx-3 my-4 bg-white/75 backdrop-blur-md rounded-2xl border border-blue-100/80 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-sky-600 p-0.5 flex items-center justify-center font-extrabold text-sm text-white shadow-sm select-none flex-shrink-0">
            {currentUser.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-xs font-black text-slate-800 truncate leading-snug">{currentUser.name}</h4>
            <span className={`inline-block text-[8px] font-extrabold px-1.5 py-0.5 rounded border mt-1 shadow-2xs ${getRoleBadgeColor(currentUser.role)}`}>
              {getRoleLabel(currentUser.role)}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Navigation vertical list (Spacious & Less Dense) */}
      <nav className="flex-1 px-3.5 space-y-2.5" aria-label="Menu Navigasi Samping">
        {filteredNavItems.map((item) => {
          const IconComp = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              id={`side-tab-${item.id}`}
              onClick={() => {
                setActiveTab(item.id);
                setMobileOpen(false);
              }}
              className={`w-full px-3.5 py-3 rounded-2xl flex items-center space-x-3 transition-all duration-200 text-left relative group cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600 to-[#1D4ED8] text-white font-extrabold shadow-md shadow-blue-500/10'
                  : 'text-slate-600 hover:text-blue-800 hover:bg-blue-100/40 font-semibold'
              }`}
            >
              <IconComp className={`w-4.5 h-4.5 shrink-0 ${isActive ? 'scale-110 text-white' : 'text-slate-400 group-hover:text-blue-600'}`} />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] tracking-wide leading-tight">{item.label}</p>
                <p className={`text-[9px] truncate transition-colors leading-none mt-0.5 ${isActive ? 'text-blue-100 font-normal' : 'text-slate-450 font-medium'}`}>
                  {item.desc}
                </p>
              </div>
              <ChevronRight className={`w-3.5 h-3.5 shrink-0 transition-transform ${isActive ? 'translate-x-0 opacity-100 text-blue-200' : 'opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:text-blue-600'}`} />
              
              {isActive && (
                <span className="absolute left-0 top-3 bottom-3 w-1 bg-white rounded-r"></span>
              )}
            </button>
          );
        })}
      </nav>

      {/* 4. Footer Area with Logout */}
      <div className="p-4 border-t border-blue-150/40 bg-white/30 backdrop-blur-xs flex items-center justify-between">
        <div className="flex flex-col select-none">
          <span className="text-[9px] text-[#2563EB] font-black tracking-widest mb-0.5">Simpati v1.4</span>
          <span className="text-[8px] text-slate-400 font-black tracking-wider">Bnpb Ri 2026</span>
        </div>
        <button
          id="side-logout-btn"
          onClick={onLogout}
          className="p-1.5 px-2.5 rounded-xl bg-white hover:bg-red-50 text-slate-500 hover:text-red-600 border border-slate-200 hover:border-red-200 transition-all duration-150 cursor-pointer flex items-center space-x-1.5 shadow-2xs text-[10px] font-extrabold"
          title="Keluar Akun"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* DESKTOP FIXED SIDEBAR PANEL */}
      <aside className="hidden lg:flex w-72 h-screen sticky top-0 flex-shrink-0 flex-col overflow-y-auto border-r border-blue-100 z-30 shadow-xs bg-gradient-to-b from-[#EBF4FC] to-[#E5F1FD]">
        <SidebarContent />
      </aside>

      {/* MOBILE COMPACT HORIZONTAL BAR */}
      <div className="lg:hidden z-30 sticky top-0 flex items-center justify-between px-4 h-15 bg-gradient-to-r from-[#EBF4FC] to-[#F5FAFF] border-b border-blue-100 shadow-xs">
        <div className="flex items-center space-x-2.5">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-1.5 rounded-xl text-slate-650 hover:bg-blue-100/50 transition cursor-pointer"
            title="Buka Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex items-center bg-blue-600 px-2 py-0.5 rounded shadow-sm border border-blue-400 text-white">
            <span className="font-extrabold text-xs tracking-tight">Simpati</span>
          </div>
        </div>

        {/* Small avatar profile card */}
        <div className="flex items-center space-x-2">
          <span className={`inline-block text-[8px] font-extrabold px-1.5 py-0.5 rounded border ${getRoleBadgeColor(currentUser.role)}`}>
            {getRoleLabel(currentUser.role).split(' ')[0]}
          </span>
          <div className="w-7.5 h-7.5 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-xs text-white border border-blue-400 select-none">
            {currentUser.name.charAt(0)}
          </div>
        </div>
      </div>

      {/* MOBILE NAV DRAWER MODAL BACKDROP (when open) */}
      {mobileOpen && (
        <>
          <div 
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden backdrop-blur-xs transition-opacity duration-300"
          />
          <div className="fixed inset-y-0 left-0 w-72 z-50 bg-gradient-to-b from-[#EBF4FC] to-[#E5F1FD] shadow-2xl lg:hidden transition-transform transform duration-300 ease-out flex flex-col">
            <SidebarContent />
          </div>
        </>
      )}
    </>
  );
}
