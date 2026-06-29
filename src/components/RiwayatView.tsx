/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  History, 
  Search, 
  Filter, 
  FileDown, 
  Eye, 
  MapPin, 
  Calendar, 
  User as UserIcon, 
  Truck, 
  ClipboardCheck,
  CheckCircle2,
  CalendarDays,
  FileSpreadsheet,
  XCircle,
  FileText,
  RefreshCw
} from 'lucide-react';
import { Distribution, DistributionStatus, User } from '../types';

interface RiwayatViewProps {
  currentUser?: User;
  distributions: Distribution[];
  selectedSpecificId: string | null;
  onClearSpecificSelection: () => void;
  initialStatusFilter?: string;
  onClearInitialFilter?: () => void;
}

export default function RiwayatView({
  currentUser,
  distributions,
  selectedSpecificId,
  onClearSpecificSelection,
  initialStatusFilter,
  onClearInitialFilter
}: RiwayatViewProps) {
  // Search & Filter Panel states
  const [filterDateStart, setFilterDateStart] = useState('2026-06-13');
  const [filterDateEnd, setFilterDateEnd] = useState('2026-06-15');
  const [filterRegion, setFilterRegion] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterDriver, setFilterDriver] = useState('');
  const [filterId, setFilterId] = useState('');

  // Applied filter state (Triggered upon clicking "Cari")
  const [appliedFilters, setAppliedFilters] = useState({
    dateStart: '',
    dateEnd: '',
    region: 'All',
    status: 'All',
    driver: '',
    id: ''
  });

  // Export Progress Animation State
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const [pdfSuccessName, setPdfSuccessName] = useState<string | null>(null);
  
  // Specific detail modal
  const [activeDetailDist, setActiveDetailDist] = useState<Distribution | null>(null);
  const [singlePdfGenerating, setSinglePdfGenerating] = useState(false);
  const [singlePdfSuccess, setSinglePdfSuccess] = useState<string | null>(null);

  // If a dashboard or external component selected a specific distribution, trigger details immediately!
  useEffect(() => {
    if (selectedSpecificId) {
      const match = distributions.find(d => d.id === selectedSpecificId);
      if (match) {
        setActiveDetailDist(match);
      }
      onClearSpecificSelection();
    }
  }, [selectedSpecificId, distributions]);

  // Handle Driver Role specific initial filters
  useEffect(() => {
    if (currentUser && currentUser.role === 'SUPIR_TANGKI') {
      setFilterDriver(currentUser.name);
      setAppliedFilters(prev => ({
        ...prev,
        driver: currentUser.name
      }));
    }
  }, [currentUser]);

  // Handle external status filter from Dashboard summary cards
  useEffect(() => {
    if (initialStatusFilter && initialStatusFilter !== 'All') {
      setFilterStatus(initialStatusFilter);
      setAppliedFilters(prev => ({
        ...prev,
        status: initialStatusFilter
      }));
      if (onClearInitialFilter) {
        onClearInitialFilter();
      }
    }
  }, [initialStatusFilter, onClearInitialFilter]);

  const handleCari = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilters({
      dateStart: filterDateStart,
      dateEnd: filterDateEnd,
      region: filterRegion,
      status: filterStatus,
      driver: currentUser?.role === 'SUPIR_TANGKI' ? currentUser.name : filterDriver,
      id: filterId
    });
  };

  const handleResetFilters = () => {
    setFilterDateStart('2026-06-13');
    setFilterDateEnd('2026-06-15');
    setFilterRegion('All');
    setFilterStatus('All');
    setFilterDriver(currentUser?.role === 'SUPIR_TANGKI' ? currentUser.name : '');
    setFilterId('');
    setAppliedFilters({
      dateStart: '',
      dateEnd: '',
      region: 'All',
      status: 'All',
      driver: currentUser?.role === 'SUPIR_TANGKI' ? currentUser.name : '',
      id: ''
    });
  };

  const handleQuickStatusFilter = (statusValue: string) => {
    setFilterStatus(statusValue);
    setAppliedFilters(prev => ({
      ...prev,
      status: statusValue
    }));
  };

  // Pre-filter distributions based on the current user's role to compute status counts accurately
  const roleBaseDistributions = distributions.filter((dist) => {
    // If Lurah, force matching region first
    if (currentUser && currentUser.role === 'OTORITAS_SETEMPAT') {
      const userLocation = currentUser.location || 'Jakarta';
      if (dist.region.toLowerCase() !== userLocation.toLowerCase()) {
        return false;
      }
    }

    // If Supir Tangki, force matching name or driverId first
    if (currentUser && currentUser.role === 'SUPIR_TANGKI') {
      const driverNameMatch = dist.driverName.toLowerCase() === currentUser.name.toLowerCase();
      const driverIdMatch = currentUser?.driverId && dist.driverId === currentUser.driverId;
      if (!driverNameMatch && !driverIdMatch) {
        return false;
      }
    }
    return true;
  });

  // Filter distributions logically using the pre-filtered role-based set as base
  const filteredDistributions = roleBaseDistributions.filter((dist) => {
    const f = appliedFilters;
    
    // ID Check
    if (f.id && !dist.id.toLowerCase().includes(f.id.toLowerCase())) {
      return false;
    }

    // Region Area
    if (f.region !== 'All' && dist.region !== f.region) {
      return false;
    }

    // Status Category
    if (f.status !== 'All' && dist.status !== f.status) {
      return false;
    }

    // Driver name text
    if (f.driver && !dist.driverName.toLowerCase().includes(f.driver.toLowerCase())) {
      return false;
    }

    // Timestamp range check (simplistic date substring contain)
    const initiatedDate = dist.initiatedAt.substring(0, 10); // e.g. "2026-06-15"
    if (f.dateStart && initiatedDate < f.dateStart) {
      return false;
    }
    if (f.dateEnd && initiatedDate > f.dateEnd) {
      return false;
    }

    return true;
  });

  // Global Report CSV Excel trigger for real data download
  const handleDownloadGlobalReport = () => {
    setPdfGenerating(true);
    setPdfSuccessName(null);
    setTimeout(() => {
      // 1. Prepare CSV headers
      const headers = [
        "ID Pengiriman",
        "ID Pengajuan",
        "Otoritas Pengaju",
        "Wilayah Sektor",
        "Lokasi Distribusi",
        "Volume Air (Liter)",
        "Nama Supir",
        "ID Supir",
        "Plat Truk",
        "Waktu Mulai",
        "Waktu Selesai",
        "Status Akhir"
      ];
      
      // 2. Prepare CSV rows
      const rows = filteredDistributions.map(dist => [
        dist.id,
        dist.submissionId,
        dist.submissionId.startsWith('SUB-PAST') ? 'Sudin Terkait' : 'Otoritas Setempat',
        dist.region,
        `"${dist.locationName.replace(/"/g, '""')}"`,
        dist.waterVolume,
        dist.driverName,
        dist.driverId,
        dist.vehiclePlate,
        dist.initiatedAt,
        dist.completedAt || '-',
        dist.status
      ]);
      
      // 3. Create CSV data in safe format
      const csvContent = "\uFEFF" + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const encodedUri = URL.createObjectURL(blob);
      
      // 4. Trigger download
      const link = document.createElement("a");
      const filename = `riwayat_distribusi_air_simpati_${new Date().toISOString().slice(0, 10)}.csv`;
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(encodedUri);

      setPdfGenerating(false);
      setPdfSuccessName(filename);
      setTimeout(() => setPdfSuccessName(null), 5500);
    }, 1200);
  };

  // Single Item HTML/PDF print template matching high-end BNPB layout
  const handleDownloadSingleReport = (dist: Distribution) => {
    setSinglePdfGenerating(true);
    setSinglePdfSuccess(null);
    setTimeout(() => {
      const docHtml = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Laporan_SIMPATI_${dist.id}</title>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;550;700;900&display=swap" rel="stylesheet">
    <style>
      body {
        font-family: 'Montserrat', sans-serif;
        padding: 40px;
        color: #1e293b;
        background-color: #fff;
        line-height: 1.6;
      }
      .logo-header {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 20px;
        border-bottom: 3px double #1d4ed8;
        padding-bottom: 20px;
      }
      .logo-title {
        font-size: 28px;
        font-weight: 900;
        color: #1d4ed8;
        letter-spacing: 2px;
      }
      .subtitle {
        font-size: 11px;
        color: #64748b;
        text-transform: uppercase;
        font-weight: bold;
        letter-spacing: 1px;
        text-align: center;
      }
      .headline {
        font-size: 16px;
        font-weight: 900;
        text-align: center;
        margin: 20px 0 5px 0;
        color: #0f172a;
        text-transform: uppercase;
      }
      .doc-meta {
        font-size: 11px;
        text-align: center;
        color: #64748b;
        margin-bottom: 30px;
      }
      .badge-container {
        text-align: right;
        margin-bottom: 15px;
      }
      .status-badge {
        display: inline-block;
        padding: 6px 14px;
        background: #dbeafe;
        color: #1e40af;
        border: 1px solid #bfdbfe;
        border-radius: 99px;
        font-size: 11px;
        font-weight: bold;
        text-transform: uppercase;
      }
      .section-headline {
        font-size: 12px;
        font-weight: bold;
        color: #1e3a8a;
        border-left: 4px solid #1d4ed8;
        padding-left: 10px;
        margin: 25px 0 12px 0;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        margin-bottom: 20px;
        font-size: 12px;
      }
      th, td {
        padding: 10px 14px;
        text-align: left;
        border: 1px solid #e2e8f0;
      }
      th {
        background: #f8fafc;
        color: #475569;
        font-weight: 700;
        width: 30%;
      }
      td {
        color: #0f172a;
      }
      .footer-note {
        margin-top: 60px;
        text-align: center;
        font-size: 10px;
        color: #94a3b8;
        border-top: 1px solid #e2e8f0;
        padding-top: 20px;
        line-height: 1.5;
      }
      .print-btn {
        display: block;
        width: max-content;
        margin: 30px auto 0 auto;
        padding: 10px 22px;
        background: #1d4ed8;
        color: white;
        text-decoration: none;
        font-weight: bold;
        border-radius: 8px;
        font-size: 12px;
        border: none;
        cursor: pointer;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      }
      @media print {
        .print-btn { display: none; }
        body { padding: 20px; }
      }
    </style>
  </head>
  <body>
    <div style="text-align: center;">
      <div class="logo-title">🌊 SIMPATI</div>
      <div class="subtitle">Badan Nasional Penanggulangan Bencana</div>
      <div class="subtitle" style="font-size: 9px; margin-top: 3px;">Sistem Informasi Monitoring Pasokan Air Terpadu Indonesia</div>
    </div>
    
    <div class="headline">Laporan Serah Terima Logistik Air Bersih</div>
    <div class="doc-meta">ID Dokumen: <strong>${dist.id}</strong> | Dicetak pada: ${new Date().toLocaleString('id-ID')}</div>

    <div class="badge-container">
      <span class="status-badge">Status: ${dist.status}</span>
    </div>

    <div class="section-headline">I. Sasaran Penerima Manfaat</div>
    <table>
      <tr>
        <th>Wilayah Sektor</th>
        <td>Kecamatan / Kelurahan <strong>${dist.region}</strong></td>
      </tr>
      <tr>
        <th>Alamat Pengiriman Pendistribusian</th>
        <td>${dist.locationName}</td>
      </tr>
      <tr>
        <th>Volume Air Disuplai</th>
        <td><strong>${dist.waterVolume.toLocaleString('id-ID')} Liter Air Bersih</strong></td>
      </tr>
    </table>

    <div class="section-headline">II. Pengangkut dan Armada</div>
    <table>
      <tr>
        <th>Nama Supir Tangki</th>
        <td>\${dist.driverName} (Kode Driver: \${dist.driverId})</td>
      </tr>
      <tr>
        <th>Armada & No. Plat</th>
        <td>\${dist.vehiclePlate} (Ref ID: \${dist.vehicleId})</td>
      </tr>
      <tr>
        <th>Penugasan Dimulai</th>
        <td>\${dist.initiatedAt}</td>
      </tr>
      <tr>
        <th>Selesai Diserahkan</th>
        <td>\${dist.completedAt || 'Masih Perjalanan / Proses'}</td>
      </tr>
    </table>

    <div class="section-headline">III. Garis Waktu Riwayat Transisi Status</div>
    <table>
      <thead>
        <tr style="background-color: #f1f5f9;">
          <th style="width: auto;">Milestone / Status</th>
          <th style="width: auto;">Waktu Terekam</th>
          <th style="width: auto;">Catatan Tambahan Lapangan</th>
        </tr>
      </thead>
      <tbody>
        ${dist.statusHistory.map(h => `
          <tr>
            <td style="font-weight: bold; color: #1e3a8a;">${h.status}</td>
            <td style="font-family: inherit;">${h.timestamp}</td>
            <td style="font-style: italic;">${h.note || 'Terekam sistem via koordinat aman'}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <button class="print-btn" onclick="window.print()">Cetak Dokumen Sekarang</button>

    <div class="footer-note">
      <p>Dokumen ini adalah bukti sah rekonsiliasi logistik darurat kekeringan BNPB Indonesia.</p>
      <p>© 2026 Badan Nasional Penanggulangan Bencana. Hak cipta dilindungi undang-undang.</p>
    </div>
    
    <script>
      // Automatically prompt print window when document opens!
      window.onload = function() {
        window.print();
      }
    </script>
  </body>
</html>`;

      // Trigger automatic save/download of the printable HTML page!
      const blob = new Blob([docHtml], { type: "text/html;charset=utf-8" });
      const encodedUri = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const filename = `Laporan_SIMPATI_${dist.id}.html`;
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(encodedUri);

      setSinglePdfGenerating(false);
      setSinglePdfSuccess(dist.id);
      setTimeout(() => setSinglePdfSuccess(null), 5500);
    }, 1200);
  };

  const getStatusBadge = (status: DistributionStatus) => {
    switch (status) {
      case 'Persiapan':
        return 'bg-amber-50 text-amber-700 border-amber-200 shadow-xs';
      case 'Dalam Perjalanan':
        return 'bg-blue-50 text-blue-700 border-blue-200 shadow-xs';
      case 'Tiba di Lokasi':
        return 'bg-lime-50 text-lime-850 border-lime-200 shadow-xs';
      case 'Bantuan Diserahkan':
        return 'bg-emerald-50 text-emerald-800 border-emerald-250 shadow-xs';
    }
  };

  return (
    <div className="space-y-6">

      {/* GLOBAL HEADER AREA WITH THE REQUIRED PDF BUTTON */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between bg-white border border-slate-200 p-5 rounded-2xl shadow-sm gap-4">
        <div>
          <div className="flex items-center space-x-2.5">
            <History className="text-blue-600 w-5.5 h-5.5" />
            <h2 className="text-base font-semibold text-[#0F172A]">
              Arsip & Riwayat Pengiriman Air
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Rekapitulasi komprehensif data distribusi air bersih BNPB di seluruh sub-sektor Jabodetabek.
          </p>
        </div>

        {/* Global CSV/Excel Download Button (FR 1.5.6) */}
        {currentUser?.role !== 'SUPIR_TANGKI' && (
          <div className="relative self-start md:self-center">
            <button
              id="download-global-riwayat-pdf"
              onClick={handleDownloadGlobalReport}
              disabled={pdfGenerating}
              className="flex items-center space-x-2 px-4.5 py-2.5 bg-blue-600 hover:bg-blue-505 text-white font-extrabold text-xs rounded-xl shadow-xs transition duration-200 cursor-pointer disabled:opacity-50"
            >
              {pdfGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Mengekspor Berkas Excel...</span>
                </>
              ) : (
                <>
                  <FileSpreadsheet className="w-4 h-4 text-white" />
                  <span>Ekspor Riwayat (Excel CSV)</span>
                </>
              )}
            </button>

            {pdfSuccessName && (
              <div className="absolute top-12 right-0 bg-emerald-50 border border-emerald-250 text-emerald-800 text-[11px] p-2.5 rounded-lg shadow-md z-10 w-64 animate-in slide-in-from-top duration-300">
                <span className="font-bold flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" /> Unduhan Berhasil Dimulai!
                </span>
                <p className="text-[10px] text-emerald-750 mt-1 truncate">File: {pdfSuccessName}</p>
              </div>
            )}
          </div>
        )}
      </div>
      {/* SEARCH & FILTER PANEL (Requested layout attributes) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <form onSubmit={handleCari} className="space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
            <Filter className="w-4 h-4 text-blue-600" />
            <h4 className="text-xs font-semibold text-slate-800">
              Panel Pencarian Dan Filter Arsip
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            {/* Range Tanggal */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5">Mulai Tanggal</label>
              <div className="relative">
                <input
                  id="filter-date-start"
                  type="date"
                  value={filterDateStart}
                  onChange={(e) => setFilterDateStart(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white"
                />
              </div>
            </div>

            {/* Wilayah */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5">Sektor Wilayah</label>
              {currentUser && currentUser.role === 'OTORITAS_SETEMPAT' ? (
                <div className="w-full text-xs bg-slate-100 border border-slate-250 rounded-lg p-2.5 text-slate-800 font-extrabold shadow-inner">
                  📍 {currentUser.location || 'Jakarta'} (Terkunci)
                </div>
              ) : (
                <select
                  id="filter-region-combo"
                  value={filterRegion}
                  onChange={(e) => setFilterRegion(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white"
                >
                  <option value="All">Semua Wilayah</option>
                  <option value="Jakarta">Jakarta</option>
                  <option value="Tangerang">Tangerang</option>
                  <option value="Bekasi">Bekasi</option>
                  <option value="Depok">Depok</option>
                </select>
              )}
            </div>

            {/* Status */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5">Status Akhir</label>
              <select
                id="filter-status-combo"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white"
              >
                <option value="All">Semua Status</option>
                <option value="Persiapan">Persiapan (Orange)</option>
                <option value="Dalam Perjalanan">Dalam Perjalanan (Blue)</option>
                <option value="Tiba di Lokasi">Tiba di Lokasi (Light Green)</option>
                <option value="Bantuan Diserahkan">Bantuan Diserahkan (Dark Green)</option>
              </select>
            </div>

            {/* Nama Supir Tangki */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5">Nama Supir Tangki</label>
              {currentUser && currentUser.role === 'SUPIR_TANGKI' ? (
                <div className="w-full text-xs bg-slate-100 border border-slate-250 rounded-lg p-2.5 text-slate-800 font-extrabold shadow-inner">
                  👤 {currentUser.name} (Terkunci)
                </div>
              ) : (
                <input
                  id="filter-driver-name"
                  type="text"
                  value={filterDriver}
                  onChange={(e) => setFilterDriver(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white"
                  placeholder="cth: Agus Santoso"
                />
              )}
            </div>

            {/* ID Pengiriman */}
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5">ID Pengiriman</label>
              <input
                id="filter-delivery-id"
                type="text"
                value={filterId}
                onChange={(e) => setFilterId(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white"
                placeholder="cth: DIST-101"
              />
            </div>

          </div>

          {/* Cari & Reset Actions */}
          <div className="flex justify-end space-x-2.5">
            <button
              type="button"
              id="btn-reset-filters"
              onClick={handleResetFilters}
              className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg transition cursor-pointer shadow-xs"
            >
              Reset Filter
            </button>
            <button
              type="submit"
              id="btn-submit-search"
              className="flex items-center space-x-1.5 px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Cari Arsip</span>
            </button>
          </div>
        </form>
      </div>

      {/* QUICK STATUS FILTERS ROW (For All Roles to filter by 'Status Akhir') */}
      <div className="bg-slate-55 border border-slate-200 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs animate-in fade-in duration-200">
        <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1.5 pl-1">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
          Filter Cepat Status Akhir:
        </span>
        <div className="flex flex-wrap gap-2.5">
          {[
            { label: 'Semua Status', value: 'All', color: 'bg-slate-200 text-slate-800 border-slate-300' },
            { label: 'Persiapan', value: 'Persiapan', color: 'bg-amber-100 text-amber-800 border-amber-300' },
            { label: 'Dalam Perjalanan', value: 'Dalam Perjalanan', color: 'bg-blue-100 text-blue-850 border-blue-300' },
            { label: 'Tiba di Lokasi', value: 'Tiba di Lokasi', color: 'bg-lime-100 text-lime-900 border-lime-300' },
            { label: 'Bantuan Selesai', value: 'Bantuan Diserahkan', color: 'bg-emerald-100 text-emerald-850 border-emerald-300' },
          ].map((tab) => {
            const count = tab.value === 'All' 
              ? roleBaseDistributions.length 
              : roleBaseDistributions.filter(d => d.status === tab.value).length;
            const isActive = appliedFilters.status === tab.value;
            
            return (
              <button
                key={tab.value}
                type="button"
                id={`quick-status-tab-${tab.value.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => handleQuickStatusFilter(tab.value)}
                className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-all duration-200 flex items-center space-x-1.5 cursor-pointer ${
                  isActive 
                    ? `${tab.color} ring-2 ring-blue-500 ring-offset-1 scale-[1.03] shadow-xs` 
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-black/10 text-slate-900 font-extrabold' : 'bg-slate-100 text-slate-600 font-bold'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* DETAILED HISTORY TABLE */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 bg-[#F8FAFC] border-b border-slate-100 flex justify-between items-center text-xs text-slate-500">
          <span>Menampilkan <strong>{filteredDistributions.length}</strong> dari <strong>{distributions.length}</strong> Rekaman</span>
          <span className="font-mono">Sistem Monitor Terenkripsi</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left" id="historical-distributions-table">
            <thead className="bg-[#F8FAFC] text-slate-500 text-xs font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">ID Pengiriman</th>
                <th className="py-3 px-4">Otoritas Pengaju</th>
                <th className="py-3 px-4">Wilayah Sasaran</th>
                <th className="py-3 px-4">Mulai Pengiriman</th>
                <th className="py-3 px-4">Serah Terima</th>
                <th className="py-3 px-4">Kapasitas</th>
                <th className="py-3 px-4">Supir Tangki</th>
                <th className="py-3 px-4">Armada Truk</th>
                <th className="py-3 px-4">Status Akhir</th>
                <th className="py-3 px-4 text-center">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredDistributions.map((dist) => (
                <tr key={dist.id} className="hover:bg-slate-50 transition border-b border-slate-100 last:border-b-0">
                  <td className="py-3.5 px-4 font-mono font-bold text-blue-600">{dist.id}</td>
                  <td className="py-3.5 px-4 font-bold text-slate-800">
                    {dist.submissionId.startsWith('SUB-PAST') ? 'Sudin Terkait' : 'Otoritas Setempat'}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-extrabold text-blue-600 block">{dist.region}</span>
                    <p className="max-w-[140px] truncate leading-relaxed text-[11px] text-slate-505" title={dist.locationName}>
                      {dist.locationName}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-500">{dist.initiatedAt}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-500">{dist.completedAt || '-'}</td>
                  <td className="py-3.5 px-4 font-extrabold text-slate-900">
                    {dist.waterVolume.toLocaleString('id-ID')} L
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800">{dist.driverName}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-500">{dist.vehiclePlate}</td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${getStatusBadge(dist.status)}`}>
                      {dist.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <button
                      id={`view-detail-history-${dist.id.toLowerCase()}`}
                      onClick={() => setActiveDetailDist(dist)}
                      className="px-3.5 py-1.5 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 font-extrabold transition text-xs flex items-center space-x-1 mx-auto cursor-pointer shadow-xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Lihat Detail</span>
                    </button>
                  </td>
                </tr>
              ))}
              {filteredDistributions.length === 0 && (
                <tr>
                  <td colSpan={10} className="py-12 text-center text-slate-400">
                    Tidak ada arsip pengiriman yang cocok dengan filter pencarian Anda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* -------------------- DETAIL RIWAYAT PANEL (MODAL) -------------------- */}
      {activeDetailDist && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div 
            className="bg-white border border-slate-200 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-150"
            id="history-detail-modal"
          >
            {/* Modal Header */}
            <div className="bg-[#F8FAFC] p-4 border-b border-slate-200 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <ClipboardCheck className="w-4.5 h-4.5 text-blue-600" />
                <h4 className="text-sm font-bold text-slate-800 tracking-wide">
                  Detail Rekonsiliasi Distribusi: {activeDetailDist.id}
                </h4>
              </div>
              <button 
                onClick={() => setActiveDetailDist(null)}
                className="text-slate-500 hover:text-slate-850 font-bold text-lg cursor-pointer px-2.5 py-1 hover:bg-slate-100 rounded-lg transition"
              >
                ×
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-5 max-h-[440px] overflow-y-auto">
              
              {/* Full details card */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-500 font-semibold">ID Serah Terima</span>
                  <span className="text-xs font-mono font-bold text-blue-600 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
                    {activeDetailDist.id}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3.5 text-xs">
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    <span className="text-slate-500 font-bold block mb-1 text-[9px] text-slate-400">Otoritas Sasaran Wilayah</span>
                    <span className="text-slate-850 text-slate-800 font-bold">{activeDetailDist.region}</span>
                    <p className="text-slate-500 mt-1">{activeDetailDist.locationName}</p>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    <span className="text-slate-500 font-bold block mb-1 text-[9px] text-slate-400">Logistik Pengantaran</span>
                    <p className="text-slate-800 font-extrabold text-blue-600 text-sm mt-0.5">
                      {activeDetailDist.waterVolume.toLocaleString('id-ID')} Liter Air
                    </p>
                    <span className="text-[10px] text-slate-500 block mt-1">Status: {activeDetailDist.status}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5 text-xs">
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    <span className="text-slate-500 font-bold block mb-1 text-[9px] text-slate-400">Supir Tangki Aktif</span>
                    <span className="text-slate-800 font-semibold">{activeDetailDist.driverName}</span>
                    <p className="text-slate-500 mt-0.5">ID: {activeDetailDist.driverId}</p>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    <span className="text-slate-500 font-bold block mb-1 text-[9px] text-slate-400">Armada Tangki Air</span>
                    <span className="text-slate-800 font-semibold">{activeDetailDist.vehiclePlate}</span>
                    <p className="text-slate-500 mt-0.5">Plat Nomor Truk</p>
                  </div>
                </div>
              </div>

              {/* TIMELINE STATUS CHANGE HISTORY: Vertical Timeline */}
              <div>
                <h5 className="text-[11px] font-semibold text-slate-500 mb-3 flex items-center">
                  <CalendarDays className="w-3.5 h-3.5 mr-1.5 text-blue-600" />
                  Garis Waktu Riwayat Transisi Status (Milestones)
                </h5>
                <div className="space-y-4 pl-3.5 border-l border-slate-200">
                  {activeDetailDist.statusHistory.map((h, index) => (
                    <div key={index} className="relative flex items-start text-xs">
                      {/* Left timeline dot indicator */}
                      <span className="absolute -left-[18.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-blue-600 border-2 border-white shadow-xs"></span>
                      <div>
                        <p className="font-extrabold text-slate-800">{h.status}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{h.timestamp}</p>
                        {h.note && <p className="text-slate-600 mt-1 italic text-[11px] bg-slate-50 p-1.5 rounded">{h.note}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* DOCUMENTATION GALLERY */}
              <div>
                <h5 className="text-[11px] font-semibold text-slate-500 mb-3">
                  Galeri Foto Lapangan / Bukti Fisik
                </h5>
                {activeDetailDist.documentationPhoto ? (
                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-200 flex items-center space-x-4">
                    <img 
                      src={activeDetailDist.documentationPhoto} 
                      alt="Physical Proof delivery Water Supply"
                      className="w-24 h-20 object-cover rounded-lg border border-slate-200 shadow-xs" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="text-xs">
                      <p className="font-bold text-slate-700">bukti_pengiriman_bnpb_{activeDetailDist.id}.jpg</p>
                      <p className="text-slate-400 mt-1 text-[10px]">Tanda tangan panitia posko terverifikasi di lokasi.</p>
                      <p className="text-emerald-700 mt-1 text-[10px] font-bold">● Dokumentasi Aman</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-slate-50 text-slate-400 text-center rounded-xl border border-dashed border-slate-200 text-xs">
                    Foto bukti fisik belum diunggah karena status pengiriman masih berjalan.
                  </div>
                )}
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-[#F8FAFC] p-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3 justify-between items-center bg-slate-50">
              
              {/* Individual Report PDF Button */}
              {currentUser?.role !== 'SUPIR_TANGKI' ? (
                <div className="flex flex-col items-start gap-1">
                  <button
                    type="button"
                    id="btn-download-single-pdf"
                    onClick={() => handleDownloadSingleReport(activeDetailDist)}
                    disabled={singlePdfGenerating}
                    className="flex items-center space-x-1 px-3.5 py-2 bg-white border border-slate-200 text-xs font-bold text-blue-600 hover:bg-blue-50 rounded-lg transition shadow-xs cursor-pointer disabled:opacity-50"
                  >
                    {singlePdfGenerating ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin mr-1.5 text-blue-600" />
                        <span>Mempersiapkan Laporan...</span>
                      </>
                    ) : (
                      <>
                        <FileText className="w-4 h-4 mr-1.5 text-blue-600" />
                        <span>Unduh Laporan Cetak (HTML / PDF)</span>
                      </>
                    )}
                  </button>
                  {singlePdfSuccess === activeDetailDist.id && (
                    <span className="text-[10px] text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 animate-pulse mt-1">
                      ✓ File Laporan_SIMPATI_{activeDetailDist.id}.html Siap Dicetak!
                    </span>
                  )}
                </div>
              ) : (
                <div className="text-[11px] text-slate-500 italic font-semibold">
                  Ekspor laporan dinonaktifkan untuk akun supir tangki.
                </div>
              )}

              <button
                type="button"
                id="close-history-modal"
                onClick={() => setActiveDetailDist(null)}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded-lg transition shadow-xs cursor-pointer"
              >
                Tutup Ringkasan
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
