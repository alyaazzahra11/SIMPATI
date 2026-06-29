/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  PlusCircle, 
  ListTodo, 
  MapPin, 
  Calendar, 
  User as UserIcon, 
  Phone, 
  Droplet, 
  CheckCircle, 
  XCircle, 
  ClipboardCheck,
  AlertCircle,
  Truck,
  Eye,
  Filter,
  Check,
  X
} from 'lucide-react';
import { Submission, User, Driver, Vehicle, SubmissionStatus } from '../types';

interface PengajuanViewProps {
  currentUser: User;
  submissions: Submission[];
  drivers: Driver[];
  vehicles: Vehicle[];
  onSubmitNewRequest: (requestData: Omit<Submission, 'id' | 'status' | 'timestamp'>) => void;
  onReviewRequest: (
    submissionId: string, 
    status: SubmissionStatus, 
    notes: string, 
    assignedDriverId?: string, 
    assignedVehicleId?: string
  ) => void;
  initialStatusFilter?: 'Semua' | SubmissionStatus;
  onClearInitialFilter?: () => void;
}

export default function PengajuanView({
  currentUser,
  submissions,
  drivers,
  vehicles,
  onSubmitNewRequest,
  onReviewRequest,
  initialStatusFilter,
  onClearInitialFilter
}: PengajuanViewProps) {
  // New Request Form states
  const [locationName, setLocationName] = useState('');
  const [region, setRegion] = useState<'Jakarta' | 'Tangerang' | 'Bekasi' | 'Depok'>('Jakarta');
  const [waterVolume, setWaterVolume] = useState(5000);
  const [desiredDate, setDesiredDate] = useState('2026-06-16');
  const [authorityName, setAuthorityName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [successFeedback, setSuccessFeedback] = useState(false);

  // Admin Review modal states
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [reviewStatus, setReviewStatus] = useState<'Disetujui' | 'Ditolak' | null>(null);
  const [selectedDriverId, setSelectedDriverId] = useState('');
  const [selectedVehicleId, setSelectedVehicleId] = useState('');
  const [reviewError, setReviewError] = useState('');

  // Status Filter state for Admin BNPB View
  const [statusFilter, setStatusFilter] = useState<'Semua' | SubmissionStatus>('Semua');

  // Sync with initial status filter from dashboard summary cards
  React.useEffect(() => {
    if (initialStatusFilter && initialStatusFilter !== 'Semua') {
      setStatusFilter(initialStatusFilter);
      if (onClearInitialFilter) {
        onClearInitialFilter();
      }
    }
  }, [initialStatusFilter, onClearInitialFilter]);

  // Submit hander for Otoritas Setempat
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!locationName || !authorityName || !contactPhone) {
      setFormError('Semua kolom wajib diisi dengan benar.');
      return;
    }
    if (waterVolume <= 0) {
      setFormError('Volume air harus di atas 0 liter.');
      return;
    }

    onSubmitNewRequest({
      authorityName,
      contactPhone,
      locationName,
      region,
      waterVolume,
      desiredDate
    });

    // Reset Form
    setLocationName('');
    setAuthorityName('');
    setContactPhone('');
    setFormError('');
    setSuccessFeedback(true);
    setTimeout(() => setSuccessFeedback(false), 4000);
  };

  // Submit Review Handler for Admin BNPB
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubmission) return;
    if (!reviewStatus) {
      setReviewError('Silakan pilih keputusan: Terima atau Tolak.');
      return;
    }

    if (reviewStatus === 'Disetujui') {
      if (!selectedDriverId) {
        setReviewError('Gagal menyetujui: Silakan tunjuk Driver untuk menyelesaikan tugas.');
        return;
      }
      if (!selectedVehicleId) {
        setReviewError('Gagal menyetujui: Silakan tunjuk Armada Tangki air.');
        return;
      }
    }

    onReviewRequest(
      selectedSubmission.id,
      reviewStatus,
      adminNotes,
      selectedDriverId || undefined,
      selectedVehicleId || undefined
    );

    // Reset Modal States
    setSelectedSubmission(null);
    setAdminNotes('');
    setReviewStatus(null);
    setSelectedDriverId('');
    setSelectedVehicleId('');
    setReviewError('');
  };

  const getStatusBadge = (status: SubmissionStatus) => {
    switch (status) {
      case 'Menunggu Validasi':
        return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Disetujui':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Ditolak':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
    }
  };

  // Filter submissions
  const filteredSubmissionsForAdmin = submissions.filter(s => {
    if (statusFilter === 'Semua') return true;
    return s.status === statusFilter;
  });

  const userLocation = currentUser.location || 'Jakarta';
  const baseMySubmissions = submissions.filter(s => s.region.toLowerCase() === userLocation.toLowerCase());
  const mySubmissions = baseMySubmissions.filter(s => {
    if (statusFilter === 'Semua') return true;
    return s.status === statusFilter;
  });

  return (
    <div className="space-y-6">

      {/* -------------------- ROLE 1: OTORITAS SETEMPAT VIEW -------------------- */}
      {currentUser.role === 'OTORITAS_SETEMPAT' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Section 1: Form "Ajukan Bantuan Baru" */}
          <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center space-x-2.5 mb-4 pb-3 border-b border-slate-100">
              <PlusCircle className="text-blue-600 w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-800 tracking-wide">
                Ajukan Bantuan Baru
              </h3>
            </div>

            {successFeedback && (
              <div className="mb-4 p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs flex items-start space-x-2 shadow-inner">
                <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Permohonan bantuan dikirim! Status saat ini: <strong>Menunggu Validasi</strong> oleh Admin BNPB Pusat.</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              {/* Region Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Wilayah Administrasi</label>
                <select
                  id="req-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value as any)}
                  className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700 focus:outline-none focus:border-blue-600 focus:bg-white"
                >
                  <option value="Jakarta">Jakarta</option>
                  <option value="Tangerang">Tangerang</option>
                  <option value="Bekasi">Bekasi</option>
                  <option value="Depok">Depok</option>
                </select>
              </div>

              {/* Lokasi Terdampak */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Nama Wilayah Terdampak (Alamat Rinci)
                </label>
                <div className="relative">
                  <div className="absolute top-3 left-3 text-slate-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <textarea
                    id="req-location"
                    required
                    rows={2}
                    value={locationName}
                    onChange={(e) => setLocationName(e.target.value)}
                    className="block w-full pl-9 p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white"
                    placeholder="Contoh: Kelurahan Pasar Minggu RT 05/RW 12, Jakarta Selatan (Depan Masjid Al-Ikhlas)"
                  />
                </div>
              </div>

              {/* Volume Air Liter */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Jumlah Air Bersih yang Dibutuhkan (Liter)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Droplet className="w-4 h-4" />
                  </div>
                  <input
                    id="req-volume"
                    type="number"
                    required
                    min={1000}
                    step={500}
                    value={waterVolume}
                    onChange={(e) => setWaterVolume(Number(e.target.value))}
                    className="block w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white"
                  />
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">Rekomendasi kelipatan tangki: 5.000 atau 8.000 Liter</span>
              </div>

              {/* Tanggal Distribusi yang Diinginkan */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Tanggal Distribusi yang Diinginkan
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <input
                    id="req-date"
                    type="date"
                    required
                    value={desiredDate}
                    onChange={(e) => setDesiredDate(e.target.value)}
                    className="block w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white"
                  />
                </div>
              </div>

              {/* Penanggung Jawab Kontak */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Nama Kontak Penanggung Jawab Wilayah
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <input
                    id="req-contact"
                    type="text"
                    required
                    value={authorityName}
                    onChange={(e) => setAuthorityName(e.target.value)}
                    className="block w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white"
                    placeholder="Nama Lengkap Penanggung Jawab"
                  />
                </div>
              </div>

              {/* Telpon */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Nomor Telepon Seluler (WhatsApp Aktif)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    id="req-phone"
                    type="text"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="block w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white"
                    placeholder="081x-xxxx-xxxx"
                  />
                </div>
              </div>

              {formError && (
                <div className="p-2.5 bg-red-55 border border-red-200 text-red-650 text-xs rounded-lg flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <button
                type="submit"
                id="req-submit-btn"
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg transition shadow-sm cursor-pointer"
              >
                Kirim Ajukan Permohonan Air
              </button>
            </form>
          </div>

          {/* Section 2: Daftar Pengajuan Saya */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2.5">
                <ListTodo className="text-blue-600 w-5 h-5" />
                <h3 className="text-sm font-semibold text-slate-800">
                  Daftar Pengajuan Saya ({mySubmissions.length})
                </h3>
              </div>
              <span className="text-[10px] bg-blue-50 border border-blue-200 text-blue-600 px-2.5 py-0.5 rounded font-extrabold shadow-inner">
                Sektor Terdaftar
              </span>
            </div>

            {/* Quick Status Filter for Otoritas Setempat */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4 p-2 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1.5 flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-blue-600" />
                Filter Status Bantuan:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(['Semua', 'Menunggu Validasi', 'Disetujui', 'Ditolak'] as const).map((st) => {
                  const act = statusFilter === st;
                  const count = st === 'Semua' 
                    ? baseMySubmissions.length 
                    : baseMySubmissions.filter(s => s.status === st).length;
                  
                  return (
                    <button
                      key={st}
                      type="button"
                      id={`filter-user-sub-${st.replace(' ', '-').toLowerCase()}`}
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center space-x-1.5 border ${
                        act 
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs scale-[1.02]' 
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <span>{st}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${act ? 'bg-black/15 text-white font-extrabold' : 'bg-slate-100 text-slate-600 font-bold'}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="overflow-x-auto my-auto flex-1">
              <table className="w-full text-left" id="user-submissions-table">
                <thead className="bg-[#F8FAFC] text-slate-500 text-[11px] font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">ID Pengajuan</th>
                    <th className="py-2.5 px-3">Alamat Detil</th>
                    <th className="py-2.5 px-3">Tanggal Distribusi</th>
                    <th className="py-2.5 px-3">Kapasitas</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                  {mySubmissions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-50">
                      <td className="py-3 px-3 font-mono font-bold text-blue-600">{sub.id}</td>
                      <td className="py-3 px-3">
                        <div className="font-semibold text-slate-800">{sub.locationName}</div>
                        <span className="text-[10px] text-slate-400">Oleh: {sub.authorityName}</span>
                      </td>
                      <td className="py-3 px-3 text-slate-500 font-mono">{sub.desiredDate}</td>
                      <td className="py-3 px-3 font-bold text-blue-600">{sub.waterVolume.toLocaleString('id-ID')} Liter</td>
                      <td className="py-3 px-3">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${getStatusBadge(sub.status)}`}>
                          {sub.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {mySubmissions.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-slate-500">
                        Belum ada dokumen permohonan yang diajukan oleh instansi Anda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- ROLE 2: ADMIN BNPB VIEW -------------------- */}
      {currentUser.role === 'ADMIN_BNPB' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          
          {/* Header Action Control */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between pb-4 mb-4 border-b border-slate-100 gap-3">
            <div>
              <div className="flex items-center space-x-2.5">
                <ClipboardCheck className="text-blue-600 w-5 h-5" />
                <h3 className="text-sm font-semibold text-slate-800">
                  Daftar Pengajuan Air Bersih
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                  Total Masuk: {submissions.length}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-600 border border-amber-200">
                  Menunggu Validasi: {submissions.filter(s => s.status === 'Menunggu Validasi').length}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-200">
                  Disetujui: {submissions.filter(s => s.status === 'Disetujui').length}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-red-50 text-red-600 border border-red-200">
                  Ditolak: {submissions.filter(s => s.status === 'Ditolak').length}
                </span>
              </div>
            </div>

            {/* In-tab Filtering controls */}
            <div className="flex items-center space-x-2.5 self-start md:self-center">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-600 text-xs font-bold">Status Bantuan:</span>
              <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-semibold">
                {['Semua', 'Menunggu Validasi', 'Disetujui', 'Ditolak'].map((st) => {
                  const act = statusFilter === st;
                  return (
                    <button
                      key={st}
                      id={`filter-admin-sub-${st.replace(' ', '-').toLowerCase()}`}
                      onClick={() => setStatusFilter(st as any)}
                      className={`px-2.5 py-1 rounded-md font-semibold transition cursor-pointer ${
                        act 
                          ? 'bg-blue-600 text-white shadow-sm' 
                          : 'text-slate-500 hover:text-slate-850'
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Submissions List Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left" id="admin-submissions-overview-table">
              <thead className="bg-[#F8FAFC] text-slate-500 text-xs font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">ID Permohonan</th>
                  <th className="py-3 px-4">Otoritas Pengaju</th>
                  <th className="py-3 px-4">Wilayah Terparah</th>
                  <th className="py-3 px-4">Tanggal Distribusi</th>
                  <th className="py-3 px-4">Kebutuhan Air</th>
                  <th className="py-3 px-4">Status Pengajuan</th>
                  <th className="py-3 px-4 text-center">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {filteredSubmissionsForAdmin.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-50 transition">
                    <td className="py-3.5 px-4 font-mono font-bold text-blue-600">{sub.id}</td>
                    <td className="py-3.5 px-4">
                      <div className="font-extrabold text-slate-800">{sub.authorityName}</div>
                      <span className="text-[10px] text-slate-400">Telp: {sub.contactPhone}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-800 block mb-0.5">{sub.region}</span>
                      <p className="max-w-xs truncate text-[11px] text-slate-500" title={sub.locationName}>
                        {sub.locationName}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-500">{sub.desiredDate}</td>
                    <td className="py-3.5 px-4 font-extrabold text-blue-600">
                      {sub.waterVolume.toLocaleString('id-ID')} Liter
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${getStatusBadge(sub.status)}`}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <button
                        id={`review-sub-btn-${sub.id.toLowerCase()}`}
                        onClick={() => {
                          setSelectedSubmission(sub);
                          setReviewStatus(sub.status === 'Menunggu Validasi' ? 'Disetujui' : (sub.status as any));
                          setAdminNotes(sub.notes || '');
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-600 border border-blue-200 hover:border-blue-500 text-blue-600 hover:text-white font-bold transition flex items-center space-x-1 mx-auto cursor-pointer shadow-sm"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Tinjau</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ------------------ REVIEW MODAL PANEL (MODAL/SIDEBAR) ------------------ */}
          {selectedSubmission && (
            <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
              <div 
                className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-150"
                id="admin-review-modal-pane"
              >
                
                 {/* Modal Header */}
                <div className="bg-slate-50 p-5 border-b border-slate-200 flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <ClipboardCheck className="w-5 h-5 text-blue-600" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 tracking-wide">
                        Review Kelayakan Berkas Bantuan: {selectedSubmission.id}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">Sistem Integrasi BNPB Tanggap Kekeringan</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedSubmission(null)}
                    className="p-1 px-2.5 text-sm font-bold text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                  >
                    ×
                  </button>
                </div>

                <form onSubmit={handleReviewSubmit}>
                  
                  {/* Modal Content */}
                  <div className="p-6 space-y-4 max-h-[460px] overflow-y-auto">
                    
                    {/* Submission Details Recap */}
                    <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
                      <div>
                        <span className="text-slate-500 block">Otoritas Pemohon:</span>
                        <p className="font-extrabold text-slate-800 mt-0.5">{selectedSubmission.authorityName}</p>
                        <p className="text-slate-550 mt-0.5">{selectedSubmission.contactPhone}</p>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Titik Sasaran Terdampak:</span>
                        <p className="font-extrabold text-blue-600 mt-0.5">{selectedSubmission.region}</p>
                        <p className="text-slate-655 mt-0.5 leading-relaxed">{selectedSubmission.locationName}</p>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Volume yang Diminta:</span>
                        <p className="text-sm font-extrabold text-blue-600 mt-0.5">
                          {selectedSubmission.waterVolume.toLocaleString('id-ID')} Liter
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Tanggal Diinginkan:</span>
                        <p className="font-bold text-slate-700 mt-0.5">{selectedSubmission.desiredDate}</p>
                      </div>
                    </div>

                    {/* Step 1: Approve / Reject Decision */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-2">
                        Keputusan Validasi Lapangan
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          id="btn-approve-select"
                          onClick={() => {
                            setReviewStatus('Disetujui');
                            setReviewError('');
                          }}
                          className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition cursor-pointer ${
                            reviewStatus === 'Disetujui'
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>Terima & Setujui</span>
                        </button>
                        <button
                          type="button"
                          id="btn-reject-select"
                          onClick={() => {
                            setReviewStatus('Ditolak');
                            setReviewError('');
                          }}
                          className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition cursor-pointer ${
                            reviewStatus === 'Ditolak'
                              ? 'bg-red-50 border-red-300 text-red-800'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <X className="w-4 h-4 text-red-600" />
                          <span>Tolak Permohonan</span>
                        </button>
                      </div>
                    </div>

                    {/* Notes field */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">
                        Keterangan / Catatan Validasi
                      </label>
                      <textarea
                        id="review-validation-notes"
                        rows={2}
                        value={adminNotes}
                        onChange={(e) => setAdminNotes(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-205 rounded-lg p-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white"
                        placeholder="Contoh: Berkas lengkap. Wilayah krisis air tingkat parah akibat kemarau."
                      />
                    </div>

                    {/* ADVANCED ADVANCED PANEL: Shown when status is APPROVED */}
                    {reviewStatus === 'Disetujui' && (
                      <div className="border-t border-slate-200 pt-4 space-y-4">
                        <div className="flex items-center space-x-2 text-blue-600">
                          <Truck className="w-4 h-4" />
                          <h5 className="text-xs font-semibold text-blue-700">
                            Pendelegasian Armada & Pengemudi (Advanced Panel)
                          </h5>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Driver selection drop-down */}
                          <div>
                            <label className="block text-[11px] font-bold text-slate-550 mb-1.5">
                              Pilih Petugas Driver Tangki
                            </label>
                            <select
                              id="select-assign-driver"
                              required
                              value={selectedDriverId}
                              onChange={(e) => setSelectedDriverId(e.target.value)}
                              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-800 focus:outline-none focus:border-blue-650"
                            >
                              <option value="">-- Pilih Driver Aktif --</option>
                              {drivers.map(drv => (
                                <option key={drv.id} value={drv.id}>
                                  {drv.name} ({drv.status === 'Tersedia' ? 'Tersedia' : 'Sedang Bertugas'})
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Tank selection drop-down */}
                          <div>
                            <label className="block text-[11px] font-bold text-slate-550 mb-1.5">
                              Pilih Armada Tangki Air
                            </label>
                            <select
                              id="select-assign-vehicle"
                              required
                              value={selectedVehicleId}
                              onChange={(e) => setSelectedVehicleId(e.target.value)}
                              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-800 focus:outline-none focus:border-blue-655"
                            >
                              <option value="">-- Pilih Truk Air --</option>
                              {vehicles.filter(v => v.status !== 'Dalam Perbaikan').map(v => (
                                <option key={v.id} value={v.id}>
                                  {v.plateNumber} - {v.type} ({v.capacity.toLocaleString('id-ID')} L)
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    )}

                    {reviewError && (
                      <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl flex items-center space-x-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{reviewError}</span>
                      </div>
                    )}

                  </div>

                  {/* Modal Footer actions */}
                  <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end space-x-3.5">
                    <button
                      type="button"
                      id="close-review-modal-btn"
                      onClick={() => setSelectedSubmission(null)}
                      className="px-4 py-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-lg transition cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      id="submit-review-modal-btn"
                      className="px-4.5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded-lg transition shadow-sm cursor-pointer"
                    >
                      Kirim Status Validasi
                    </button>
                  </div>

                </form>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
