/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import LoginScreen from './components/LoginScreen';
import LandingView from './components/LandingView';
import DashboardView from './components/DashboardView';
import PengajuanView from './components/PengajuanView';
import DriverView from './components/DriverView';
import RiwayatView from './components/RiwayatView';
import ArmadaView from './components/ArmadaView';
import { useDatabase } from './context/DatabaseContext';

import { User, UserRole, Submission, Distribution, Driver, Vehicle, SubmissionStatus, DistributionStatus } from './types';
import { 
  INITIAL_DRIVERS, 
  INITIAL_VEHICLES, 
  INITIAL_SUBMISSIONS, 
  INITIAL_DISTRIBUTIONS 
} from './data';
import { RefreshCw, CheckCircle, Info, FlameKindling, ShieldAlert } from 'lucide-react';

export default function App() {
  const {
    submissions,
    distributions,
    drivers,
    vehicles,
    setSubmissions,
    setDistributions,
    setDrivers,
    setVehicles,
    addSubmission,
    reviewSubmission,
    updateDistributionStatus
  } = useDatabase();

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showLogin, setShowLogin] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Selected distribution from dashboard to trigger details immediately inside history
  const [selectedSpecificId, setSelectedSpecificId] = useState<string | null>(null);

  // Filter values passed dynamically from summary cards
  const [initialSubmissionStatusFilter, setInitialSubmissionStatusFilter] = useState<'Semua' | SubmissionStatus>('Semua');
  const [initialDistributionStatusFilter, setInitialDistributionStatusFilter] = useState<string>('All');

  const handleNavigateTabWithFilter = (tab: string, filterValue: string) => {
    if (tab === 'pengajuan') {
      setInitialSubmissionStatusFilter(filterValue as 'Semua' | SubmissionStatus);
    } else if (tab === 'riwayat') {
      setInitialDistributionStatusFilter(filterValue);
    }
    setActiveTab(tab);
  };

  // Success state notification toast in the app
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('simpati_user');
    if (savedUser) {
      try { setCurrentUser(JSON.parse(savedUser)); } catch (e) { /* ignore */ }
    }
  }, []);

  // Handle Login
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('simpati_user', JSON.stringify(user));
    // Set active tab based on role
    if (user.role === 'SUPIR_TANGKI') {
      setActiveTab('driver');
    } else {
      setActiveTab('dashboard');
    }
  };

  // Handle Logout
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('simpati_user');
    setShowLogin(false);
    setActiveTab('dashboard');
  };

  // Reset all application data back to raw default states
  const handleResetAllData = () => {
    if (window.confirm('Apakah Anda yakin ingin meriset seluruh database demo SIMPATI kembali ke kondisi awal?')) {
      localStorage.removeItem('simpati_submissions');
      localStorage.removeItem('simpati_distributions');
      localStorage.removeItem('simpati_drivers');
      localStorage.removeItem('simpati_vehicles');
      
      setSubmissions(INITIAL_SUBMISSIONS);
      setDistributions(INITIAL_DISTRIBUTIONS);
      setDrivers(INITIAL_DRIVERS);
      setVehicles(INITIAL_VEHICLES);
      
      showToast('Database berhasil diriset ke setelan awal pabrik.');
    }
  };

  // Helper helper to swap roles instantly in navigation
  const handleChangeRole = (newRole: UserRole) => {
    if (!currentUser) return;

    let updatedName = currentUser.name;
    let associatedDriverId = undefined;

    if (newRole === 'ADMIN_BNPB') {
      updatedName = 'Drs. Heri Sulistyo (Admin BNPB)';
    } else if (newRole === 'OTORITAS_SETEMPAT') {
      updatedName = 'H. Syamsul Bachri (Lurah Pasar Minggu)';
    } else if (newRole === 'SUPIR_TANGKI') {
      updatedName = 'Agus Santoso';
      associatedDriverId = 'DRV-001';
    }

    const updatedUser: User = {
      ...currentUser,
      role: newRole,
      name: updatedName,
      driverId: associatedDriverId,
      location: newRole === 'OTORITAS_SETEMPAT' ? 'Jakarta' : undefined
    };

    setCurrentUser(updatedUser);
    localStorage.setItem('simpati_user', JSON.stringify(updatedUser));
    
    // Auto shift tab to relevant views based on role constraints
    if (newRole === 'SUPIR_TANGKI') {
      setActiveTab('driver');
    } else if (newRole === 'OTORITAS_SETEMPAT') {
      if (activeTab === 'driver' || activeTab === 'armada') {
        setActiveTab('dashboard');
      }
    } else {
      if (activeTab === 'driver') {
        setActiveTab('dashboard');
      }
    }
    showToast(`Simulasi peran berhasil dialihkan ke: ${newRole.replace('_', ' ')}`);
  };

  // Submit Helper to show alert toasts without blocking
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // --- BUSINESS MUTATION 1: SUBMIT NEW REQUEST (Otoritas Setempat) ---
  const handleNewRequest = (reqData: Omit<Submission, 'id' | 'status' | 'timestamp'>) => {
    addSubmission(reqData);
    const nextIdNum = submissions.length + 1;
    const newId = `SUB-${nextIdNum < 10 ? '00' : nextIdNum < 100 ? '0' : ''}${nextIdNum}`;
    showToast(`Sukses: Permohonan ${newId} untuk ${reqData.region} berhasil dibuat.`);
  };

  // --- BUSINESS MUTATION 2: REVIEW REQUEST (Admin BNPB) ---
  const handleReviewRequest = (
    submissionId: string, 
    status: SubmissionStatus, 
    notes: string, 
    assignedDriverId?: string, 
    assignedVehicleId?: string
  ) => {
    reviewSubmission(submissionId, status, notes, assignedDriverId, assignedVehicleId);
    if (status === 'Disetujui') {
      showToast(`Pencapaian: Tugas distribusi berhasil diluncurkan ke pengemudi.`);
    } else {
      showToast(`Permohonan ${submissionId} telah didaftarkan sebagai: Ditolak.`);
    }
  };

  // --- BUSINESS MUTATION 3: DRIVER UPDATES STATUS (Driver View) ---
  const handleUpdateDistributionStatus = (
    distributionId: string, 
    newStatus: DistributionStatus, 
    documentationPhoto?: string
  ) => {
    updateDistributionStatus(distributionId, newStatus, documentationPhoto);
    showToast(`Status pengiriman ${distributionId} diperbarui ke: ${newStatus}.`);
  };

  // --- FLEET MUTATIONS ---
  const handleToggleDriverStatus = (driverId: string) => {
    setDrivers(prev => prev.map(d => {
      if (d.id === driverId) {
        const nextStatusArr: ('Tersedia' | 'Bertugas' | 'Istirahat')[] = ['Tersedia', 'Bertugas', 'Istirahat'];
        const currentIdx = nextStatusArr.indexOf(d.status);
        const nextStatus = nextStatusArr[(currentIdx + 1) % nextStatusArr.length];
        return { ...d, status: nextStatus };
      }
      return d;
    }));
  };

  const handleToggleVehicleStatus = (vehicleId: string) => {
    setVehicles(prev => prev.map(v => {
      if (v.id === vehicleId) {
        const nextStatusArr: ('Tersedia' | 'Beroperasi' | 'Dalam Perbaikan')[] = ['Tersedia', 'Beroperasi', 'Dalam Perbaikan'];
        const currentIdx = nextStatusArr.indexOf(v.status);
        const nextStatus = nextStatusArr[(currentIdx + 1) % nextStatusArr.length];
        return { ...v, status: nextStatus };
      }
      return v;
    }));
  };

  const handleAddNewVehicle = (vehicleData: Omit<Vehicle, 'id'>) => {
    const nextId = `TRK-${vehicles.length + 1 < 10 ? '0' : ''}${vehicles.length + 1}`;
    const newTrk: Vehicle = {
      ...vehicleData,
      id: nextId
    };
    setVehicles(prev => [...prev, newTrk]);
    showToast(`Armada Baru: ${nextId} (${vehicleData.plateNumber}) terdaftar.`);
  };

  const handleSelectSpecificDistributionFromDashboard = (distId: string) => {
    setSelectedSpecificId(distId);
    setActiveTab('riwayat');
  };

  return (
    <div className={`min-h-screen bg-[#F3F8FC] text-slate-800 font-sans flex flex-col selection:bg-blue-600 selection:text-white ${currentUser ? 'md:h-screen md:overflow-hidden' : ''}`}>
      
      {/* Toast alert system */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 shadow-2xl flex items-center space-x-3.5 animate-in slide-in-from-bottom duration-300">
          <div className="w-5.5 h-5.5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
            i
          </div>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main routing rendering */}
      {!currentUser ? (
        <div className="flex-1 overflow-y-auto">
          {!showLogin ? (
            <LandingView onEnterLogin={() => setShowLogin(true)} />
          ) : (
            <LoginScreen 
              onLoginSuccess={handleLogin} 
              onBack={() => setShowLogin(false)} 
            />
          )}
        </div>
      ) : (
        <div className="flex-1 flex flex-col lg:flex-row min-h-0 lg:overflow-hidden">
          {/* Global Sidebar (Desktop Left / Mobile Drawer) */}
          <Sidebar 
            currentUser={currentUser} 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            onLogout={handleLogout}
          />

          {/* Main Content Pane */}
          <div className="flex-1 flex flex-col min-w-0 bg-[#F3F8FC] lg:overflow-y-auto">
            <main className="flex-1 w-full p-4 sm:p-6 lg:p-8">
                        {/* Page 2: Dashboard Monitoring */}
            {activeTab === 'dashboard' && (
              <DashboardView 
                currentUser={currentUser}
                submissions={submissions}
                distributions={distributions}
                onNavigateTab={setActiveTab}
                onSelectSpecificDistribution={handleSelectSpecificDistributionFromDashboard}
                onNavigateTabWithFilter={handleNavigateTabWithFilter}
              />
            )}

            {/* Page 4: Pengelolaan Pengajuan */}
            {activeTab === 'pengajuan' && (
              <PengajuanView 
                currentUser={currentUser}
                submissions={submissions}
                drivers={drivers}
                vehicles={vehicles}
                onSubmitNewRequest={handleNewRequest}
                onReviewRequest={handleReviewRequest}
                initialStatusFilter={initialSubmissionStatusFilter}
                onClearInitialFilter={() => setInitialSubmissionStatusFilter('Semua')}
              />
            )}

            {/* Page 3: Panel Supir Tangki */}
            {activeTab === 'driver' && (
              <DriverView 
                currentUser={currentUser}
                distributions={distributions}
                drivers={drivers}
                onUpdateStatus={handleUpdateDistributionStatus}
              />
            )}

            {/* Page 5: Riwayat Distribusi */}
            {activeTab === 'riwayat' && (
              <RiwayatView 
                currentUser={currentUser}
                distributions={distributions}
                selectedSpecificId={selectedSpecificId}
                onClearSpecificSelection={() => setSelectedSpecificId(null)}
                initialStatusFilter={initialDistributionStatusFilter}
                onClearInitialFilter={() => setInitialDistributionStatusFilter('All')}
              />
            )}

            {/* Page 6: Pengelolaan Armada */}
            {activeTab === 'armada' && (
              <ArmadaView 
                drivers={drivers}
                vehicles={vehicles}
                onToggleDriverStatus={handleToggleDriverStatus}
                onToggleVehicleStatus={handleToggleVehicleStatus}
                onAddNewVehicle={handleAddNewVehicle}
              />
            )}

            </main>

            {/* Footer Area with administrative quick tools */}
            <footer className="bg-white border-t border-slate-200 py-3.5 px-4 sm:px-6 text-center text-slate-500 text-xs flex flex-col sm:flex-row items-center justify-between gap-3 w-full shrink-0 select-none">
              <div className="flex items-center space-x-1.5 justify-center sm:justify-start">
                <CheckCircle className="w-4.5 h-4.5 text-blue-600" />
                <span className="font-medium text-slate-700">SIMPATI Water Delivery Dashboard — BNPB RI 2026</span>
              </div>
              <div className="flex items-center space-x-3.5">
                <button 
                  id="global-reset-all-demo-btn"
                  onClick={handleResetAllData}
                  className="flex items-center space-x-1.5 px-3 py-1 bg-slate-50 border border-slate-200 text-[10px] font-semibold hover:bg-slate-100 hover:text-slate-800 rounded transition text-amber-600 cursor-pointer"
                  title="Mulai Ulang Database Demo"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset Database Demo</span>
                </button>
                <span className="text-slate-400">Sistem Informasi Terpadu Pasokan Air</span>
              </div>
            </footer>
          </div>
        </div>
      )}

    </div>
  );
}
