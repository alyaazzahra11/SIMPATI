/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Truck, 
  MapPin, 
  Droplet, 
  Calendar, 
  Camera, 
  UploadCloud, 
  CheckCircle, 
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  FileImage,
  RefreshCw
} from 'lucide-react';
import { Distribution, User, DistributionStatus, Driver } from '../types';
import { Search, Users, Phone, ChevronRight } from 'lucide-react';

interface DriverViewProps {
  currentUser: User;
  distributions: Distribution[];
  drivers?: Driver[];
  onUpdateStatus: (
    distributionId: string, 
    newStatus: DistributionStatus, 
    documentationPhoto?: string
  ) => void;
}

export default function DriverView({
  currentUser,
  distributions,
  drivers = [],
  onUpdateStatus
}: DriverViewProps) {
  const [selectedDist, setSelectedDist] = useState<Distribution | null>(null);
  const [statusVal, setStatusVal] = useState<DistributionStatus>('Persiapan');
  const [dragActive, setDragActive] = useState(false);
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [simCamLoading, setSimCamLoading] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Search & Filter state for Admin Driver Panel
  const [selectedDriverId, setSelectedDriverId] = useState<string>('DRV-001');
  const [driverSearchQuery, setDriverSearchQuery] = useState<string>('');

  // Determine active driver ID based on user role
  const targetDriverId = currentUser.role === 'SUPIR_TANGKI' ? (currentUser.driverId || 'DRV-001') : selectedDriverId;
  
  // Filter distributions assigned to this driver
  const myAssignedTasks = distributions.filter(d => d.driverId === targetDriverId);

  const getStatusBadge = (status: DistributionStatus) => {
    switch (status) {
      case 'Persiapan':
        return 'bg-amber-50 text-amber-700 border-amber-200 shadow-sm';
      case 'Dalam Perjalanan':
        return 'bg-blue-50 text-blue-700 border-blue-200 shadow-sm';
      case 'Tiba di Lokasi':
        return 'bg-lime-50 text-lime-800 border-lime-200 shadow-sm';
      case 'Bantuan Diserahkan':
        return 'bg-emerald-50 text-emerald-800 border-emerald-250 shadow-sm';
    }
  };

  const handleUpdateClick = (dist: Distribution) => {
    setSelectedDist(dist);
    setStatusVal(dist.status);
    setUploadedPhotoUrl(dist.documentationPhoto || null);
    setUploadedFileName(dist.documentationPhoto ? 'bukti_penyerahan_arsip.jpg' : null);
  };

  // Simulating Camera capture with actual curated visuals
  const handleSimulateCamera = () => {
    setSimCamLoading(true);
    setTimeout(() => {
      // Pick a realistic proof photo representative of water tankers
      const simulatedProofs = [
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=450&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=450&auto=format&fit=crop&q=80'
      ];
      const randomProof = simulatedProofs[Math.floor(Math.random() * simulatedProofs.length)];
      setUploadedPhotoUrl(randomProof);
      setUploadedFileName('foto_bukti_lapangan_bnpb.jpg');
      setSimCamLoading(false);
    }, 1205);
  };

  // Drag and drop simulations
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFileName(e.dataTransfer.files[0].name);
      setUploadedPhotoUrl('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=450&auto=format&fit=crop&q=80');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name);
      setUploadedPhotoUrl('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=450&auto=format&fit=crop&q=80');
    }
  };

  // Submit changes
  const handleSaveChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDist) return;

    if (statusVal === 'Bantuan Diserahkan' && !uploadedPhotoUrl) {
      alert('Untuk status "Bantuan Diserahkan", Anda wajib mengunggah foto dokumentasi bukti serah terima air.');
      return;
    }

    onUpdateStatus(selectedDist.id, statusVal, uploadedPhotoUrl || undefined);

    // If completed, show success notifications
    if (statusVal === 'Bantuan Diserahkan') {
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 5000);
    }

    // Close Modal
    setSelectedDist(null);
    setUploadedPhotoUrl(null);
    setUploadedFileName(null);
  };

  return (
    <div className="space-y-6">

      {/* Success Complete Task Overlay Banner */}
      {showSuccessToast && (
        <div className="bg-emerald-50 border border-emerald-200 p-4.5 rounded-2xl text-emerald-800 flex items-center justify-between shadow-sm animate-in slide-in-from-top duration-300">
          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-800">Distribusi Selesai Diserahkan!</h4>
              <p className="text-xs text-slate-550 mt-1 leading-relaxed">
                Bukti dokumentasi foto telah diunggah dan disimpan ke cloud bnpb. Status laporan pemantauan dan metrik peta real-time diperbarui. Terima kasih atas dedikasi pengantaran air bersih Anda!
              </p>
            </div>
          </div>
          <button 
            onClick={() => setShowSuccessToast(false)}
            className="text-emerald-700 hover:text-emerald-800 text-xs font-bold px-3 py-1 bg-white border border-emerald-200 rounded-lg cursor-pointer"
          >
            Selesai
          </button>
        </div>
      )}

      {currentUser.role === 'SUPIR_TANGKI' ? (
        /* Driver Job Table Card */
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
            <div className="flex items-center space-x-2.5">
              <Truck className="text-blue-600 w-5 h-5" />
              <h3 className="text-sm font-semibold text-slate-800">
                Daftar Penugasan Tangki Anda ({myAssignedTasks.length} Tugas)
              </h3>
            </div>
            <span className="text-[11px] bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-mono border border-slate-205">
              Driver ID: {targetDriverId}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left" id="driver-tasks-table">
              <thead className="bg-[#F8FAFC] text-slate-500 text-xs font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 font-semibold">ID Pengiriman</th>
                  <th className="py-3 px-4 font-semibold">Sektor</th>
                  <th className="py-3 px-4 font-semibold">Lokasi Tujuan Alamat</th>
                  <th className="py-3 px-4 font-semibold">Volume Air</th>
                  <th className="py-3 px-4 font-semibold">Waktu Mulai</th>
                  <th className="py-3 px-4 font-semibold">Status Pengantaran</th>
                  <th className="py-3 px-4 text-center font-semibold">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {myAssignedTasks.map((task) => (
                  <tr key={task.id} className="hover:bg-slate-50 transition">
                    <td className="py-3.5 px-4 font-mono font-bold text-blue-600">{task.id}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">{task.region}</td>
                    <td className="py-3.5 px-4 max-w-xs truncate leading-relaxed text-slate-600" title={task.locationName}>
                      {task.locationName}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-slate-900">
                      {task.waterVolume.toLocaleString('id-ID')} L
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-500">{task.initiatedAt}</td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${getStatusBadge(task.status)}`}>
                        {task.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <button
                        id={`edit-task-status-${task.id.toLowerCase()}`}
                        onClick={() => handleUpdateClick(task)}
                        className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-extrabold transition text-xs flex items-center space-x-1 mx-auto cursor-pointer shadow-xs"
                      >
                        <span>Perbarui Status</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
                {myAssignedTasks.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400">
                      Belum ada penugasan tangki air aktif yang didelegasikan ke akun Anda hari ini.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* TWO COLUMN Master-Detail layout for Admin / Otoritas */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Daftar Petugas / Driver List */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
              <Users className="text-blue-600 w-5 h-5" />
              <h3 className="text-sm font-semibold text-slate-800">
                Daftar Petugas Supir Tangki
              </h3>
            </div>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                value={driverSearchQuery}
                onChange={(e) => setDriverSearchQuery(e.target.value)}
                placeholder="Cari nama petugas..."
                className="w-full text-xs pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white transition"
              />
              <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3 top-3.5" />
            </div>

            {/* Driver List Container */}
            <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1 scrollbar-thin">
              {drivers
                .filter(drv => drv.name.toLowerCase().includes(driverSearchQuery.toLowerCase()))
                .map((drv) => {
                  const isActive = drv.id === targetDriverId;
                  const activeTasksCount = distributions.filter(
                    d => d.driverId === drv.id && d.status !== 'Bantuan Diserahkan'
                  ).length;
                  const completedTasksCount = distributions.filter(
                    d => d.driverId === drv.id && d.status === 'Bantuan Diserahkan'
                  ).length;

                  return (
                    <div
                      key={drv.id}
                      onClick={() => setSelectedDriverId(drv.id)}
                      className={`p-3.5 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                        isActive
                          ? 'border-blue-500 bg-blue-50/65 shadow-xs'
                          : 'border-slate-200 hover:bg-slate-50 bg-white'
                      }`}
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        {/* Avatar */}
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-black text-sm shrink-0 border ${
                          isActive
                            ? 'bg-blue-600 text-white border-blue-500'
                            : 'bg-blue-55 text-blue-600 border-blue-100'
                        }`}>
                          {drv.name.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <p className={`text-xs font-bold truncate ${isActive ? 'text-blue-900' : 'text-slate-800'}`}>
                            {drv.name}
                          </p>
                          <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                            ID: {drv.id} • {drv.licenseNumber}
                          </p>
                          
                          {/* Status Badge */}
                          <div className="flex items-center space-x-1 mt-1">
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              drv.status === 'Bertugas' ? 'bg-blue-600' : drv.status === 'Tersedia' ? 'bg-emerald-500' : 'bg-amber-400'
                            }`}></span>
                            <span className="text-[9px] text-slate-500 font-bold">
                              {drv.status}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right Indicator */}
                      <div className="flex flex-col items-end space-y-1">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                          activeTasksCount > 0 
                            ? 'bg-blue-100 text-blue-800' 
                            : 'bg-slate-100 text-slate-600'
                        }`}>
                          {activeTasksCount} Aktif
                        </span>
                        <span className="text-[9px] text-slate-400 font-medium">
                          {completedTasksCount} Selesai
                        </span>
                      </div>
                    </div>
                  );
                })}

              {drivers.filter(drv => drv.name.toLowerCase().includes(driverSearchQuery.toLowerCase())).length === 0 && (
                <div className="text-center py-8 text-slate-400 text-xs">
                  Petugas tidak ditemukan.
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Daftar Penugasan Selected Driver */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Detailed Header of Selected Driver */}
            {(() => {
              const activeDriver = drivers.find(d => d.id === targetDriverId);
              if (!activeDriver) return null;
              
              return (
                <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-2xl border border-blue-500 shadow-md shrink-0">
                      {activeDriver.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h2 className="text-base font-black tracking-tight">{activeDriver.name}</h2>
                        <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${
                          activeDriver.status === 'Bertugas' ? 'bg-blue-500 text-white' : activeDriver.status === 'Tersedia' ? 'bg-emerald-500 text-white' : 'bg-amber-400 text-slate-900'
                        }`}>
                          {activeDriver.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 font-semibold mt-1">
                        ID Petugas: <span className="font-mono text-blue-400 font-bold">{activeDriver.id}</span> • Lisensi SIM: <span className="font-mono">{activeDriver.licenseNumber}</span>
                      </p>
                      <p className="text-[11px] text-slate-400 font-medium flex items-center mt-1">
                        <Phone className="w-3.5 h-3.5 text-slate-400 mr-1 shrink-0" /> {activeDriver.phone}
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/10 p-3.5 rounded-xl border border-white/10 text-right md:text-left self-stretch md:self-auto flex flex-row md:flex-col justify-between md:justify-center items-center md:items-start gap-2">
                    <div className="text-left">
                      <span className="text-[9px] text-slate-300 block font-bold">Total Penugasan</span>
                      <span className="text-lg font-black text-blue-400 leading-none">
                        {myAssignedTasks.length} Tugas
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-slate-300 block font-bold">Selesai Dikirim</span>
                      <span className="text-xs font-bold text-emerald-400">
                        {myAssignedTasks.filter(t => t.status === 'Bantuan Diserahkan').length} Berhasil
                      </span>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Assignments Table Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
                <div className="flex items-center space-x-2.5">
                  <Truck className="text-blue-600 w-5 h-5" />
                  <h3 className="text-sm font-semibold text-slate-800">
                    Daftar Penugasan Aktif ({myAssignedTasks.length} Tugas)
                  </h3>
                </div>
                <span className="text-[11px] bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-mono border border-slate-205">
                  ID: {targetDriverId}
                </span>
              </div>

              <div className="overflow-x-auto max-h-[380px] overflow-y-auto scrollbar-thin">
                <table className="w-full text-left" id="driver-tasks-table">
                  <thead className="bg-[#F8FAFC] text-slate-500 text-xs font-semibold border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4 font-semibold">ID Pengiriman</th>
                      <th className="py-3 px-4 font-semibold">Sektor</th>
                      <th className="py-3 px-4 font-semibold">Lokasi Tujuan Alamat</th>
                      <th className="py-3 px-4 font-semibold">Volume Air</th>
                      <th className="py-3 px-4 font-semibold">Waktu Mulai</th>
                      <th className="py-3 px-4 font-semibold">Status Pengantaran</th>
                      <th className="py-3 px-4 text-center font-semibold">Tindakan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                    {myAssignedTasks.map((task) => (
                      <tr key={task.id} className="hover:bg-slate-50 transition">
                        <td className="py-3.5 px-4 font-mono font-bold text-blue-600">{task.id}</td>
                        <td className="py-3.5 px-4 font-bold text-slate-800">{task.region}</td>
                        <td className="py-3.5 px-4 max-w-xs truncate leading-relaxed text-slate-600" title={task.locationName}>
                          {task.locationName}
                        </td>
                        <td className="py-3.5 px-4 font-extrabold text-slate-900">
                          {task.waterVolume.toLocaleString('id-ID')} L
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-500">{task.initiatedAt}</td>
                        <td className="py-3.5 px-4">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${getStatusBadge(task.status)}`}>
                            {task.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <button
                            id={`edit-task-status-${task.id.toLowerCase()}`}
                            onClick={() => handleUpdateClick(task)}
                            className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-extrabold transition text-xs flex items-center space-x-1 mx-auto cursor-pointer shadow-xs"
                          >
                            <span>Perbarui Status</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {myAssignedTasks.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-12 text-center text-slate-400">
                          Belum ada penugasan tangki air aktif yang didelegasikan ke petugas ini hari ini.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* -------------------- UPDATE STATUS MODAL (Requested view) -------------------- */}
      {selectedDist && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div 
            className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-150"
            id="driver-status-update-modal"
          >
            {/* Modal Header */}
            <div className="bg-[#F8FAFC] p-4 border-b border-slate-200 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Truck className="w-4.5 h-4.5 text-blue-600" />
                <h4 className="text-sm font-bold text-slate-800 tracking-wide">
                  Perbarui Status Distribusi: {selectedDist.id}
                </h4>
              </div>
              <button 
                onClick={() => setSelectedDist(null)}
                className="text-slate-400 hover:text-slate-700 font-bold text-lg cursor-pointer px-2.5 py-1 hover:bg-slate-100 rounded-md"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSaveChange}>
              {/* Modal Body */}
              <div className="p-5 space-y-4">
                
                {/* Task details card */}
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">ID Pengiriman:</span>
                    <span className="font-mono font-bold text-slate-800">{selectedDist.id}</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-slate-500 shrink-0">Lokasi Tujuan:</span>
                    <span className="font-bold text-slate-800 ml-4 text-right">{selectedDist.locationName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Kapasitas Muatan:</span>
                    <span className="font-black text-blue-600">{selectedDist.waterVolume.toLocaleString('id-ID')} Liter Air</span>
                  </div>
                </div>

                {/* Status Dropdown selector in chronological order: Required */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Ubah Status Pengangkutan Sekarang
                  </label>
                  <select
                    id="driver-status-select-combo"
                    value={statusVal}
                    onChange={(e) => setStatusVal(e.target.value as DistributionStatus)}
                    className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white"
                  >
                    <option value="Persiapan">1. Persiapan (Orange)</option>
                    <option value="Dalam Perjalanan">2. Dalam Perjalanan (Blue)</option>
                    <option value="Tiba di Lokasi">3. Tiba di Lokasi (Light Green)</option>
                    <option value="Bantuan Diserahkan">4. Bantuan Diserahkan (Dark Green)</option>
                  </select>
                </div>

                {/* DOCUMENTATION VIEW: Visible ONLY when 'Bantuan Diserahkan' is selected */}
                {statusVal === 'Bantuan Diserahkan' && (
                  <div className="space-y-3.5 border-t border-slate-200 pt-3.5">
                    
                    <div className="flex items-center justify-between text-xs text-slate-650">
                      <span className="font-bold text-slate-700">Dokumentasi Bukti Serah Terima</span>
                      <span className="text-[10px] text-red-500 italic font-bold">*Wajib Diunggah</span>
                    </div>

                    {/* Camera simulation button */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        id="driver-take-photo-btn"
                        onClick={handleSimulateCamera}
                        disabled={simCamLoading}
                        className="p-2.5 bg-white hover:bg-slate-50 rounded-lg border border-slate-200 text-slate-700 hover:text-slate-900 transition flex items-center justify-center space-x-2 text-xs cursor-pointer shadow-xs"
                      >
                        {simCamLoading ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
                            <span>Membuka Lensa...</span>
                          </>
                        ) : (
                          <>
                            <Camera className="w-4 h-4 text-blue-600" />
                            <span>Ambil Foto Sim</span>
                          </>
                        )}
                      </button>

                      <div className="text-[11px] text-slate-500 flex items-center font-medium pl-1 leading-snug">
                        Simulasikan tangkapan kamera truk air BNPB di lapangan.
                      </div>
                    </div>

                    {/* Drag-and-drop zone */}
                    <div
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      className={`border-2 border-dashed rounded-xl p-5 text-center transition flex flex-col items-center justify-center cursor-pointer ${
                        dragActive 
                          ? 'border-blue-550 bg-blue-50/50' 
                          : 'border-slate-300 bg-slate-50 hover:bg-slate-100/50'
                      }`}
                    >
                      <input
                        type="file"
                        id="proof-file-input"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <label htmlFor="proof-file-input" className="cursor-pointer flex flex-col items-center justify-center">
                        <UploadCloud className="w-7 h-7 text-slate-400 mb-1" />
                        <span className="text-xs text-slate-700 font-bold block">
                          Tarik & Lepas bukti serah terima di sini
                        </span>
                        <span className="text-[10px] text-slate-450 mt-1">
                          atau klik untuk jelajahi file komputer Anda
                        </span>
                      </label>
                    </div>

                    {/* Render thumbnail of uploaded photo */}
                    {uploadedPhotoUrl && (
                      <div className="bg-slate-50 p-2 rounded-xl border border-slate-200 flex items-center space-x-3 text-xs">
                        <img 
                          src={uploadedPhotoUrl} 
                          alt="Proof Handover delivery" 
                          className="w-12 h-12 object-cover rounded-lg border border-slate-200" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 truncate">
                          <p className="font-bold text-slate-800 text-xs truncate">{uploadedFileName || 'fotonas-bnpb-terkirim.jpg'}</p>
                          <span className="text-[10px] text-emerald-600 font-semibold flex items-center">
                            <CheckCircle className="w-3 h-3 mr-1" /> Bukti Foto Terarsip
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setUploadedPhotoUrl(null);
                            setUploadedFileName(null);
                          }}
                          className="text-slate-400 hover:text-slate-700 px-2 text-md font-bold cursor-pointer"
                        >
                          ×
                        </button>
                      </div>
                    )}

                  </div>
                )}

              </div>

              {/* Modal Actions */}
              <div className="bg-[#F8FAFC] p-4 border-t border-slate-200 flex justify-end space-x-3">
                <button
                  type="button"
                  id="driver-cancel-update-btn"
                  onClick={() => setSelectedDist(null)}
                  className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-lg transition cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  id="driver-confirm-update-btn"
                  className="px-4.5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded-lg transition shadow-xs cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
