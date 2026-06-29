/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  ClipboardList, 
  TrendingUp, 
  Truck, 
  CheckCircle2, 
  MapPin, 
  Info, 
  Search, 
  Filter, 
  VolumeX, 
  Navigation,
  Compass,
  AlertTriangle
} from 'lucide-react';
import { Submission, Distribution, DistributionStatus, User } from '../types';
import { MAP_PIN_LOCATIONS } from '../data';

interface DashboardViewProps {
  currentUser?: User;
  submissions: Submission[];
  distributions: Distribution[];
  onNavigateTab: (tab: string) => void;
  onSelectSpecificDistribution?: (distId: string) => void;
  onNavigateTabWithFilter?: (tab: string, filterValue: string) => void;
}

export default function DashboardView({ 
  currentUser,
  submissions, 
  distributions, 
  onNavigateTab,
  onSelectSpecificDistribution,
  onNavigateTabWithFilter
}: DashboardViewProps) {
  const [selectedPinId, setSelectedPinId] = useState<string | null>(null);
  const [hoveredPinId, setHoveredPinId] = useState<string | null>(null);
  const hoverTimeoutRef = useRef<any>(null);

  const handlePinMouseEnter = (pinId: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setHoveredPinId(pinId);
  };

  const handlePinMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredPinId(null);
    }, 250);
  };

  const handleCardMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
  };

  const handleCardMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredPinId(null);
    }, 200);
  };

  const [regionFilter, setRegionFilter] = useState<string>('All');
  const [mapStyle, setMapStyle] = useState<'streets' | 'satellite' | 'traffic'>('streets');
  const [searchTerm, setSearchTerm] = useState('');

  // Sektor / role-based filtering
  const userLocation = currentUser?.location || 'Jakarta';
  const isLurah = currentUser?.role === 'OTORITAS_SETEMPAT';
  const isSupir = currentUser?.role === 'SUPIR_TANGKI';
  const targetDriverId = currentUser?.role === 'SUPIR_TANGKI' ? (currentUser.driverId || 'DRV-001') : 'DRV-001';

  // Submissions filtered appropriately
  const relevantSubmissions = isLurah
    ? submissions.filter(s => s.region.toLowerCase() === userLocation.toLowerCase())
    : isSupir
      ? []
      : submissions;

  // Distributions filtered appropriately
  const relevantDistributions = isLurah
    ? distributions.filter(d => d.region.toLowerCase() === userLocation.toLowerCase())
    : isSupir
      ? distributions.filter(d => d.driverId === targetDriverId)
      : distributions;

  // Calculate stats dynamically from state
  const pendingRequestsCount = relevantSubmissions.filter(s => s.status === 'Menunggu Validasi').length;
  
  // Total approved submissions (Permohonan Disetujui)
  const approvedSubmissionsCount = relevantSubmissions.filter(s => s.status === 'Disetujui').length;
  
  // Total preparation status (Bantuan Sedang Persiapan)
  const preparationCount = relevantDistributions.filter(d => d.status === 'Persiapan').length;
  
  // Tanks currently in transit (status === 'Dalam Perjalanan')
  const inTransitCount = relevantDistributions.filter(d => d.status === 'Dalam Perjalanan').length;
  
  // Bantuan Selesai Diserahkan (status === 'Bantuan Diserahkan')
  const completedDeliveriesCount = relevantDistributions.filter(d => d.status === 'Bantuan Diserahkan').length;

  // Get status details for colors
  const getStatusConfig = (status: DistributionStatus) => {
    switch (status) {
      case 'Persiapan':
        return { bg: 'bg-amber-500/10 text-amber-500 border-amber-500/30', pin: 'fill-amber-500 stroke-amber-200', label: 'Persiapan' };
      case 'Dalam Perjalanan':
        return { bg: 'bg-blue-500/10 text-blue-400 border-blue-500/30', pin: 'fill-blue-500 stroke-blue-200', label: 'Dalam Perjalanan' };
      case 'Tiba di Lokasi':
        return { bg: 'bg-lime-500/10 text-lime-400 border-lime-500/30', pin: 'fill-lime-400 stroke-lime-100', label: 'Tiba di Lokasi' };
      case 'Bantuan Diserahkan':
        return { bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30', pin: 'fill-emerald-500 stroke-emerald-100', label: 'Selesai Diserahkan' };
    }
  };

  // Find distribution details associated with a selected pin or from latest items 
  const currentPinDetail = relevantDistributions.find(d => d.id === selectedPinId) || relevantDistributions[0];

  // Map style configuration to make it look exactly like Google Maps
  const mStyle = {
    bg: mapStyle === 'satellite' ? 'bg-[#152219]' : 'bg-[#F4F3F0]',
    land: mapStyle === 'satellite' ? '#1c251d' : '#F4F3F0',
    water: mapStyle === 'satellite' ? '#0C1C24' : '#C4E0E5',
    waterBorder: mapStyle === 'satellite' ? '#142730' : '#A2C3D3',
    tangerang: mapStyle === 'satellite' ? '#223325' : '#F3F4F0',
    jakarta: mapStyle === 'satellite' ? '#2F4532' : '#FCFCFA',
    bekasi: mapStyle === 'satellite' ? '#223325' : '#F3F4F0',
    depok: mapStyle === 'satellite' ? '#263C29' : '#F5F6F2',
    borders: mapStyle === 'satellite' ? '#384E3C' : '#E0DCD3',
    gridLines: mapStyle === 'satellite' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
    highwayFoundation: mapStyle === 'satellite' ? '#1E293B' : '#FFFFFF',
    highwayFill: mapStyle === 'satellite' ? '#475569' : '#FFE082'
  };

  const relevantDistIds = relevantDistributions.map(d => d.id);

  const displayedPins = MAP_PIN_LOCATIONS
    .filter(pin => relevantDistIds.includes(pin.id))
    .filter(pin => regionFilter === 'All' || pin.region === regionFilter)
    .filter(pin => {
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return (
        pin.id.toLowerCase().includes(term) ||
        pin.name.toLowerCase().includes(term) ||
        pin.region.toLowerCase().includes(term)
      );
    });

  return (
    <div className="space-y-6">
      
      {/* 4 DYNAMIC METRIC CARDS (Geometric Balance left border design with Soft Shadow) */}
      <div className="flex overflow-x-auto pb-4 -mx-4 px-4 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-4 sm:grid sm:grid-cols-2 gap-4.5 snap-x snap-mandatory scrollbar-none">
        
        {/* Card 1: Orange Left Border (Pending validations / Total Penugasan for driver) */}
        <button 
          id="summary-card-1"
          onClick={() => {
            if (isSupir) {
              onNavigateTab('driver');
            } else if (onNavigateTabWithFilter) {
              onNavigateTabWithFilter('pengajuan', 'Menunggu Validasi');
            } else {
              onNavigateTab('pengajuan');
            }
          }}
          className="shrink-0 w-[82vw] sm:w-full snap-center bg-white border-l-4 border-amber-500 p-5 rounded-2xl shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-left cursor-pointer group animate-in fade-in slide-in-from-top-4 duration-300 min-h-[128px] flex flex-col justify-between"
        >
          <div className="flex items-center justify-between w-full">
            <div>
              <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest leading-none">
                {isSupir ? "Total Penugasan" : "Permohonan Menunggu Validasi"}
              </p>
              <h2 className="text-[26px] font-black text-slate-850 mt-2 tracking-tight group-hover:text-amber-600 transition-colors duration-200">
                {isSupir ? relevantDistributions.length : pendingRequestsCount}
              </h2>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl border border-amber-100/80 flex-shrink-0 shadow-3xs group-hover:scale-105 transition-transform duration-200">
              <ClipboardList className="w-5.5 h-5.5" />
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3.5 border-t border-slate-50 pt-2 flex items-center justify-between">
            {isSupir ? (
              <>
                <span>Semua penugasan di <span className="text-amber-650 font-bold">Panel Supir</span></span>
              </>
            ) : (
              <>
                <span>Otoritas Setempat & Admin BNPB</span>
              </>
            )}
            <span className="text-[9px] text-slate-400 font-bold group-hover:translate-x-0.5 transition-transform">→</span>
          </p>
        </button>

        {/* Card 2: Blue Left Border (Today's active distributions / Approved submissions / Persiapan for driver) */}
        <button 
          id="summary-card-2"
          onClick={() => {
            if (isSupir) {
              if (onNavigateTabWithFilter) {
                onNavigateTabWithFilter('riwayat', 'Persiapan');
              } else {
                onNavigateTab('riwayat');
              }
            } else if (isLurah) {
              if (onNavigateTabWithFilter) {
                onNavigateTabWithFilter('pengajuan', 'Disetujui');
              } else {
                onNavigateTab('pengajuan');
              }
            } else {
              if (onNavigateTabWithFilter) {
                onNavigateTabWithFilter('riwayat', 'Persiapan');
              } else {
                onNavigateTab('riwayat');
              }
            }
          }}
          className="shrink-0 w-[82vw] sm:w-full snap-center bg-white border-l-4 border-blue-500 p-5 rounded-2xl shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-left cursor-pointer group animate-in fade-in slide-in-from-top-4 duration-300 delay-75 min-h-[128px] flex flex-col justify-between"
        >
          <div className="flex items-center justify-between w-full">
            <div>
              <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest leading-none">
                {isSupir ? "Persiapan" : (isLurah ? "Permohonan Disetujui" : "Bantuan Sedang Persiapan")}
              </p>
              <h2 className="text-[26px] font-black text-slate-850 mt-2 tracking-tight group-hover:text-blue-600 transition-colors duration-200">
                {isLurah ? approvedSubmissionsCount : preparationCount}
              </h2>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-100/80 flex-shrink-0 shadow-3xs group-hover:scale-105 transition-transform duration-200">
              <TrendingUp className="w-5.5 h-5.5" />
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3.5 border-t border-slate-50 pt-2 flex items-center justify-between">
            {isSupir ? (
              <>
                <span>Tahap <span className="text-blue-655 font-bold">persiapan logistik</span> armada</span>
              </>
            ) : isLurah ? (
              <>
                <span>Permohonan air yang <span className="text-blue-655 font-bold">Disetujui</span></span>
              </>
            ) : (
              <>
                <span>Bantuan dalam <span className="text-blue-655 font-bold">tahap persiapan</span> logistik</span>
              </>
            )}
            <span className="text-[9px] text-slate-400 font-bold group-hover:translate-x-0.5 transition-transform">→</span>
          </p>
        </button>

        {/* Card 3: Yellow Left Border (Tankers in transit / Help in transit / Dalam Perjalanan for driver) */}
        <button 
          id="summary-card-3"
          onClick={() => {
            if (onNavigateTabWithFilter) {
              onNavigateTabWithFilter('riwayat', 'Dalam Perjalanan');
            } else {
              onNavigateTab('riwayat');
            }
          }}
          className="shrink-0 w-[82vw] sm:w-full snap-center bg-white border-l-4 border-yellow-500 p-5 rounded-2xl shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group text-left cursor-pointer animate-in fade-in slide-in-from-top-4 duration-300 delay-100 min-h-[128px] flex flex-col justify-between"
        >
          <div className="flex items-center justify-between w-full">
            <div>
              <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest leading-none">
                {isSupir ? "Dalam Perjalanan" : (isLurah ? "Bantuan dalam Perjalanan" : "Dalam Perjalanan")}
              </p>
              <h2 className="text-[26px] font-black text-slate-850 mt-2 tracking-tight group-hover:text-yellow-600 transition-colors duration-200">
                {inTransitCount}
              </h2>
            </div>
            <div className="p-3 bg-yellow-50 text-yellow-600 rounded-xl border border-yellow-100/80 flex-shrink-0 shadow-3xs group-hover:scale-105 transition-transform duration-200">
              <Truck className="w-5.5 h-5.5" />
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3.5 border-t border-slate-50 pt-2 flex items-center justify-between">
            <span className="flex items-center">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-yellow-500 mr-2 animate-pulse"></span>
              {isSupir ? "Sedang mengirim bantuan air" : "Sedang melakukan pengiriman aktif"}
            </span>
            <span className="text-[9px] text-slate-400 font-bold group-hover:translate-x-0.5 transition-transform">→</span>
          </p>
        </button>

        {/* Card 4: Green Left Border (Complete deliveries handover / Bantuan Selesai / Distribusi Selesai for driver) */}
        <button 
          id="summary-card-4"
          onClick={() => {
            if (onNavigateTabWithFilter) {
              onNavigateTabWithFilter('riwayat', 'Bantuan Diserahkan');
            } else {
              onNavigateTab('riwayat');
            }
          }}
          className="shrink-0 w-[82vw] sm:w-full snap-center bg-white border-l-4 border-emerald-500 p-5 rounded-2xl shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group text-left animate-in fade-in slide-in-from-top-4 duration-300 delay-150 min-h-[128px] flex flex-col justify-between"
        >
          <div className="flex items-center justify-between w-full">
            <div>
              <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest leading-none">
                {isSupir ? "Distribusi Selesai" : (isLurah ? "Bantuan Selesai" : "Bantuan Selesai Diserahkan")}
              </p>
              <h2 className="text-[26px] font-black text-slate-850 mt-2 tracking-tight group-hover:text-emerald-600 transition-colors duration-200">
                {completedDeliveriesCount}
              </h2>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100/80 flex-shrink-0 shadow-3xs group-hover:scale-105 transition-transform duration-200">
              <CheckCircle2 className="w-5.5 h-5.5" />
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3.5 border-t border-slate-50 pt-2 flex items-center justify-between">
            {isSupir ? (
              <>
                <span>Distribusi air <span className="text-emerald-600 font-bold">selesai diserahkan</span></span>
              </>
            ) : isLurah ? (
              <>
                <span>Bantuan air dengan status <span className="text-emerald-600 font-bold">Diserahkan</span></span>
              </>
            ) : (
              <>
                <span><span className="text-emerald-600 font-bold">Total kumulatif</span> bukti terverifikasi</span>
              </>
            )}
            <span className="text-[9px] text-slate-400 font-bold group-hover:translate-x-0.5 transition-transform">→</span>
          </p>
        </button>

      </div>

      {/* CENTRAL MAP FEATURE SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Large geospatial Map Canvas (takes 8/12 of space) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col relative justify-between h-[450px] sm:h-[520px] lg:h-[680px]">
          
          {/* Map Header */}
          <div className="bg-slate-50 p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 rounded-t-2xl">
            <div>
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></div>
                <h3 className="text-sm font-bold text-slate-800 tracking-wide">
                  Peta Pemantauan Telemetri Real-Time (Jabodetabek)
                </h3>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Pilih pin untuk melacak status tangki dan melihat detail di panel info.
              </p>
            </div>
            
            {/* Map Action Quick Filters */}
            <div className="flex items-center space-x-2">
              <span className="text-[11px] text-slate-500 font-medium">Sektor Wilayah:</span>
              <select
                id="map-region-filter"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="bg-white border border-slate-200 rounded px-2.5 py-1 text-xs text-slate-700 focus:outline-none focus:border-blue-500 font-semibold shadow-sm cursor-pointer"
              >
                <option value="All">Semua Wilayah</option>
                <option value="Jakarta">Jakarta</option>
                <option value="Tangerang">Tangerang</option>
                <option value="Bekasi">Bekasi</option>
                <option value="Depok">Depok</option>
              </select>
            </div>
          </div>

          {/* Map Sub-Header Controls (Drawn below map header, extremely responsive, prevents overlap on mobile) */}
          <div className="bg-slate-50/50 p-3.5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Search Bar similar to Google Maps */}
            <div className="bg-white border border-slate-200 shadow-2xs rounded-xl p-1.5 flex items-center space-x-2.5 w-full md:w-80 transition-all">
              <div className="w-6.5 h-6.5 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-[11px] shadow-xs select-none font-sans">
                G
              </div>
              <input 
                type="text" 
                placeholder="Cari kelurahan, supir, atau posko..." 
                className="text-xs bg-transparent border-none outline-none text-slate-800 w-full font-semibold focus:ring-0 placeholder:text-slate-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')} 
                  className="p-1 text-slate-450 hover:text-slate-600 text-xs font-bold transition mr-1"
                >
                  ✕
                </button>
              )}
              <div className="h-4.5 w-[1px] bg-slate-200"></div>
              <button 
                type="button"
                className="p-1 px-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-all" 
                title="Sistem GPS Aktif"
                onClick={() => alert("Sistem GPS SIMPATI terhubung ke 8 Satelit BNPB RI.")}
              >
                <Navigation className="w-4 h-4" />
              </button>
            </div>

            {/* Map Style Controls and Live Indicator */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              {/* Compass Status Badge */}
              <div className="bg-white border border-slate-200 p-2 rounded-xl text-slate-500 flex items-center justify-between sm:justify-start space-x-2.5 shadow-2xs">
                <div className="flex items-center space-x-2">
                  <Compass className="w-4.5 h-4.5 text-blue-600 animate-[spin_12s_linear_infinite]" />
                  <div className="flex flex-col text-[9px] font-extrabold text-slate-700 leading-tight">
                    <span className="tracking-wider uppercase">GPS ONLINE</span>
                    <span className="text-emerald-600 font-sans">JABODETABEK</span>
                  </div>
                </div>
                <span className="sm:hidden text-[9px] font-bold text-slate-400">8 Satelit Terkoneksi</span>
              </div>

              {/* Map Layout Style Switcher */}
              <div className="bg-white p-1 rounded-xl shadow-2xs border border-slate-200 flex flex-row space-x-1 justify-between sm:justify-start">
                <button
                  type="button"
                  id="style-streets-btn"
                  onClick={() => setMapStyle('streets')}
                  className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-[10px] font-extrabold transition flex items-center justify-center space-x-1 ${mapStyle === 'streets' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <span>Peta</span>
                </button>
                <button
                  type="button"
                  id="style-satellite-btn"
                  onClick={() => setMapStyle('satellite')}
                  className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-[10px] font-extrabold transition flex items-center justify-center space-x-1 ${mapStyle === 'satellite' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <span>Satelit</span>
                </button>
                <button
                  type="button"
                  id="style-traffic-btn"
                  onClick={() => setMapStyle('traffic')}
                  className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-[10px] font-extrabold transition flex items-center justify-center space-x-1 ${mapStyle === 'traffic' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                  <span>Macet</span>
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Custom SVG Map Container */}
          <div className={`relative ${mStyle.bg} flex-1 w-full flex items-center justify-center transition-colors duration-500 border-b border-slate-205 min-h-[300px]`}>
            
            {/* Simulated Coordinate Grid Background overlay */}
            <div className="absolute inset-0 pointer-events-none"></div>

            {/* Interactive SVG Artwork playing role of stylized Google Maps layout */}
            <svg 
              viewBox="100 80 600 400" 
              className="w-full h-full max-h-[500px] drop-shadow-sm select-none cursor-default"
              style={{ background: 'transparent' }}
              onClick={() => setSelectedPinId(null)}
            >
              {/* Landmass Base Area filled according to selected map style */}
              <rect x="50" y="50" width="700" height="450" fill={mStyle.land} transition-property="fill" transition-duration="500" />

              {/* Sektor Regions representation */}
              <g id="regions" opacity="0.95">
                {/* Tangerang Area (Western Sector) */}
                <path 
                  d="M100,120 L270,120 L300,260 L240,440 L100,340 Z" 
                  fill={mStyle.tangerang} 
                  stroke={mStyle.borders} 
                  strokeWidth="1.5" 
                  className="transition duration-500 hover:opacity-90"
                />

                {/* DKI Jakarta Area (Central Sector / City Center) */}
                <path 
                  d="M270,120 L510,120 L480,320 L300,260 Z" 
                  fill={mStyle.jakarta} 
                  stroke={mStyle.borders} 
                  strokeWidth="2" 
                  className="transition duration-500 hover:opacity-95"
                />

                {/* Bekasi Area (Eastern Sector) */}
                <path 
                  d="M510,120 L700,120 L670,420 L480,320 Z" 
                  fill={mStyle.bekasi} 
                  stroke={mStyle.borders} 
                  strokeWidth="1.5"
                  className="transition duration-500 hover:opacity-90"
                />

                {/* Depok Area (Southern Sector) */}
                <path 
                  d="M300,260 L480,320 L450,470 L340,450 L300,320 Z" 
                  fill={mStyle.depok} 
                  stroke={mStyle.borders} 
                  strokeWidth="1.5"
                  className="transition duration-500 hover:opacity-90"
                />
              </g>

              {/* Water Bodies (North Sea - Teluk Jakarta) */}
              <g id="water-features">
                <path 
                  d="M 50 50 L 750 50 L 750 120 C 650 125, 590 115, 510 120 C 430 115, 360 122, 270 120 L 50 120 Z" 
                  fill={mStyle.water} 
                  stroke={mStyle.waterBorder} 
                  strokeWidth="1.5" 
                />
                <text x="360" y="85" fill={mapStyle === 'satellite' ? '#4A6984' : '#1D4E89'} opacity="0.6" fontSize="10" fontWeight="bold" letterSpacing="0.2em">TELUK JAKARTA (LAUT JAWA)</text>

                {/* River Ciliwung */}
                <path 
                  d="M 430 120 Q 425 180 435 240 T 410 330 T 425 460" 
                  stroke={mStyle.water} 
                  strokeWidth="4" 
                  fill="none" 
                  strokeLinecap="round"
                />
                <text x="410" y="365" fill="#3AA" fontSize="7" fontWeight="bold" transform="rotate(-78 410 365)" opacity="0.4">Ciliwung River</text>
              </g>

              {/* Forestry/Parks Green Reserves */}
              <g id="green-parks">
                {/* Monas center park */}
                <rect x="420" y="165" width="22" height="22" rx="4" fill={mapStyle === 'satellite' ? '#1D3B24' : '#C3EAC7'} stroke={mapStyle === 'satellite' ? '#2A4D32' : '#A9DCAE'} strokeWidth="1" />
                <circle cx="431" cy="176" r="3" fill="#D2B48C" /> {/* Monas core monument indicator */}
                <text x="420" y="157" fill={mapStyle === 'satellite' ? '#8CB394' : '#2D6B37'} fontSize="7" fontWeight="bold">Monas</text>

                {/* Halim Airport Park reserve */}
                <rect x="495" y="240" width="45" height="30" rx="6" fill={mapStyle === 'satellite' ? '#1E3B21' : '#D0ECD5'} stroke={mapStyle === 'satellite' ? '#2A4D30' : '#B5E2BC'} strokeWidth="1" />
                <path d="M 505 255 L 530 255" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="4 2" /> {/* Runway */}
                <text x="500" y="235" fill={mapStyle === 'satellite' ? '#8CB394' : '#2D6B37'} fontSize="7" fontWeight="bold">Halim Perdanakusuma</text>

                {/* Kebun Raya Depok south */}
                <circle cx="380" cy="420" r="16" fill={mapStyle === 'satellite' ? '#1B351E' : '#D1ECC8'} stroke={mapStyle === 'satellite' ? '#2A4D30' : '#B6E2AD'} strokeWidth="1" />
                <text x="365" y="398" fill={mapStyle === 'satellite' ? '#8CB394' : '#2D6B37'} fontSize="7" fontWeight="bold">Hutan Kota</text>
              </g>

              {/* Google Maps Road Network (Highways yellow-orange and Local roads white) */}
              <g id="roads-network">
                {/* Secondary Gray Roads (Local Streets Grid) */}
                <path d="M 100 240 L 700 240" stroke={mapStyle === 'satellite' ? '#23322E' : '#E2E6E2'} strokeWidth="2.5" fill="none" />
                <path d="M 490 120 L 490 470" stroke={mapStyle === 'satellite' ? '#23322E' : '#E2E6E2'} strokeWidth="2.5" fill="none" />
                <path d="M 230 120 L 230 470" stroke={mapStyle === 'satellite' ? '#23322E' : '#E2E6E2'} strokeWidth="2" fill="none" />
                <path d="M 120 380 L 680 380" stroke={mapStyle === 'satellite' ? '#23322E' : '#E2E6E2'} strokeWidth="2" fill="none" />
                <path d="M 330 120 L 330 470" stroke={mapStyle === 'satellite' ? '#23322E' : '#E2E6E2'} strokeWidth="2.5" fill="none" />
                <path d="M 590 120 L 590 470" stroke={mapStyle === 'satellite' ? '#23322E' : '#E2E6E2'} strokeWidth="2" fill="none" />

                {/* Primary Highways/Toll Road Foundations (White borders) */}
                <path d="M 110 210 Q 300 210 430 190 T 670 230" stroke={mStyle.highwayFoundation} strokeWidth="6.5" fill="none" strokeLinecap="round" />
                <path d="M 430 190 Q 430 310 430 460" stroke={mStyle.highwayFoundation} strokeWidth="6.5" fill="none" strokeLinecap="round" />
                <path d="M 180 310 Q 430 330 650 290" stroke={mStyle.highwayFoundation} strokeWidth="5.5" fill="none" strokeLinecap="round" />

                {/* Primary Highways/Toll Road Fill (Orange-Yellow, or Slate for Satellite) */}
                <path d="M 110 210 Q 300 210 430 190 T 670 230" stroke={mStyle.highwayFill} strokeWidth="4.5" fill="none" strokeLinecap="round" />
                <path d="M 430 190 Q 430 310 430 460" stroke={mStyle.highwayFill} strokeWidth="4.5" fill="none" strokeLinecap="round" />
                <path d="M 180 310 Q 430 330 650 290" stroke={mapStyle === 'satellite' ? '#475569' : '#FFFFFF'} strokeWidth="3.5" fill="none" strokeLinecap="round" />

                {/* Live Traffic Overlay (Shows glowing green/orange/red lines if traffic is active) */}
                {mapStyle === 'traffic' && (
                  <g id="traffic-overlay">
                    {/* Lancar Segments (Green) */}
                    <path d="M 110 210 Q 230 210 320 210" stroke="#22C55E" strokeWidth="2" fill="none" strokeLinecap="round" />
                    <path d="M 430 250 Q 430 310 430 350" stroke="#22C55E" strokeWidth="2" fill="none" strokeLinecap="round" />
                    <path d="M 180 310 Q 300 320 380 325" stroke="#22C55E" strokeWidth="2" fill="none" strokeLinecap="round" />

                    {/* Merayap Segments (Orange) */}
                    <path d="M 320 210 Q 380 210 430 190" stroke="#F97316" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    <path d="M 430 350 Q 430 390 430 440" stroke="#F97316" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    <path d="M 480 200 T 580 215" stroke="#F97316" strokeWidth="2.5" fill="none" strokeLinecap="round" />

                    {/* Padat/Macet Parah Segments (Red blinking) */}
                    <path d="M 430 190 T 480 200" stroke="#EF4444" strokeWidth="3" fill="none" strokeLinecap="round" className="animate-pulse" />
                    <path d="M 380 325 Q 430 330 490 320" stroke="#EF4444" strokeWidth="3" fill="none" strokeLinecap="round" className="animate-pulse" />
                    <path d="M 580 215 T 670 230" stroke="#E11D48" strokeWidth="3.5" strokeDasharray="3 3" fill="none" strokeLinecap="round" />
                  </g>
                )}
              </g>

              {/* District Labels */}
              <text x="140" y="360" fill={mapStyle === 'satellite' ? '#7CA982' : '#94A3B8'} fontSize="9" fontWeight="extrabold" letterSpacing="0.08em">TANGERANG</text>
              <text x="350" y="145" fill={mapStyle === 'satellite' ? '#22C55E' : '#1D4E89'} opacity="0.8" fontSize="13" fontWeight="950" letterSpacing="0.1em">DKI JAKARTA</text>
              <text x="590" y="270" fill={mapStyle === 'satellite' ? '#7CA982' : '#94A3B8'} fontSize="9" fontWeight="extrabold" letterSpacing="0.08em">BEKASI</text>
              <text x="340" y="450" fill={mapStyle === 'satellite' ? '#7CA982' : '#94A3B8'} fontSize="9" fontWeight="extrabold" letterSpacing="0.08em">DEPOK</text>

              {/* Lat/Long Labels */}
              <line x1="100" y1="360" x2="700" y2="360" stroke={mStyle.gridLines} strokeDasharray="2 3" />
              <line x1="300" y1="80" x2="300" y2="480" stroke={mStyle.gridLines} strokeDasharray="2 3" />
              <line x1="500" y1="80" x2="500" y2="480" stroke={mStyle.gridLines} strokeDasharray="2 3" />
              <text x="115" y="355" fill={mapStyle === 'satellite' ? '#4E5A4F' : '#94A3B8'} fontSize="7" fontFamily="monospace">6.2081° S</text>
              <text x="480" y="475" fill={mapStyle === 'satellite' ? '#4E5A4F' : '#94A3B8'} fontSize="7" fontFamily="monospace">106.8456° E</text>

              {/* Active Location Pins (Drawn as beautiful Google Maps styled vertical droplets / icons) */}
              {displayedPins.map((pin) => {
                const isActive = selectedPinId === pin.id || hoveredPinId === pin.id;
                
                // Set color codes
                let pinFillColor = '#F59E0B'; // orangy Persiapan
                if (pin.status === 'Dalam Perjalanan') pinFillColor = '#3B82F6'; // Google maps royal blue
                else if (pin.status === 'Tiba di Lokasi') pinFillColor = '#84CC16'; // lime green
                else if (pin.status === 'Bantuan Diserahkan') pinFillColor = '#10B981'; // emerald green

                return (
                  <g 
                    key={pin.id} 
                    className="cursor-pointer group/pin" 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPinId(pin.id);
                    }}
                    onMouseEnter={() => handlePinMouseEnter(pin.id)}
                    onMouseLeave={handlePinMouseLeave}
                  >
                    {/* Stable ring beneath the pin if active or hover (avoiding fuzzy scaling animations) */}
                    {isActive ? (
                      <>
                        <ellipse 
                          cx={pin.x} 
                          cy={pin.y} 
                          rx="14" 
                          ry="5.5"
                          fill="none" 
                          stroke={pinFillColor} 
                          strokeWidth="2" 
                          strokeOpacity="0.6"
                        />
                        <ellipse 
                          cx={pin.x} 
                          cy={pin.y} 
                          rx="20" 
                          ry="8"
                          fill="none" 
                          stroke={pinFillColor} 
                          strokeWidth="1.5" 
                          strokeOpacity="0.3"
                          strokeDasharray="3 3"
                        />
                      </>
                    ) : (
                      <ellipse 
                        cx={pin.x} 
                        cy={pin.y} 
                        rx="10" 
                        ry="4"
                        fill="none" 
                        stroke={pinFillColor} 
                        strokeWidth="1.5" 
                        strokeOpacity="0"
                        className="transition-all duration-150 group-hover/pin:stroke-opacity-40"
                      />
                    )}

                    {/* Pin Contact Shadow - Sharp and stable */}
                    <ellipse 
                      cx={pin.x} 
                      cy={pin.y} 
                      rx="4.5" 
                      ry="2"
                      fill="#000000" 
                      fillOpacity="0.35" 
                    />

                    {/* Classic 3D Google Maps Tear-Drop Marker Path */}
                    <g transform={`translate(${pin.x}, ${pin.y - 2})`}>
                      <path
                        d="M 0 0 C -5 -5 -10 -11 -10 -17 C -10 -22.5 -5.5 -27 0 -27 C 5.5 -27 10 -22.5 10 -17 C 10 -11 5 -5 0 0 Z"
                        fill={pinFillColor}
                        stroke={isActive ? "#0F172A" : "#FFFFFF"}
                        strokeWidth={isActive ? "2.5" : "1.5"}
                        className="transition-all duration-150 group-hover/pin:stroke-[#0F172A] group-hover/pin:stroke-[2.5px] drop-shadow-[0_2.5px_4px_rgba(0,0,0,0.3)]"
                      />
                      {/* Inner white target dot representing driver profile initial or solid core */}
                      <circle 
                        cx="0" 
                        cy="-17" 
                        r="3.5" 
                        fill={isActive ? "#FFFFFF" : "#FFFFFF"} 
                        stroke={isActive ? pinFillColor : "none"}
                        strokeWidth="1"
                        className="transition-all duration-150"
                      />
                    </g>

                    {/* Map Labels directly attached to pins for high usability */}
                    <g className={`transition-all duration-200 pointer-events-none ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2.5 group-hover/pin:opacity-100 group-hover/pin:translate-y-0'}`}>
                      {/* Shadow background tooltip box */}
                      <rect 
                        x={pin.x - 70} 
                        y={pin.y - 42} 
                        width="140" 
                        height="20" 
                        rx="6" 
                        fill="#0F172A" 
                        stroke={pinFillColor} 
                        strokeWidth="1.5"
                        fillOpacity="0.95"
                      />
                      <text 
                        x={pin.x} 
                        y={pin.y - 29} 
                        textAnchor="middle" 
                        fill="#FFFFFF" 
                        fontSize="9" 
                        fontWeight="black"
                      >
                        {pin.id}: {pin.region}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>

            {/* Float Bottom Right Zoom and Centralize Map Option */}
            <div className="absolute bottom-4 right-4 flex flex-col space-y-1.5 z-10 select-none">
              <div className="flex flex-col bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                <button 
                  type="button"
                  onClick={() => alert("Gunakan scroll mouse atau cubit layar untuk memperbesar peta.")} 
                  className="p-1 h-8 w-8 text-slate-700 hover:bg-slate-50 font-extrabold text-sm border-b border-slate-100 flex items-center justify-center hover:text-blue-600 transition"
                  title="Perbesar Peta"
                >
                  +
                </button>
                <button 
                  type="button"
                  onClick={() => alert("Gunakan scroll mouse atau cubit layar untuk memperkecil peta.")} 
                  className="p-1 h-8 w-8 text-slate-700 hover:bg-slate-50 font-extrabold text-sm flex items-center justify-center hover:text-blue-600 transition"
                  title="Perkecil Peta"
                >
                  −
                </button>
              </div>
              <button 
                type="button"
                onClick={() => {
                  setSelectedPinId('DIST-101');
                  setRegionFilter('All');
                  alert("Fokus peta dikembalikan ke Pusat DKI Jakarta.");
                }} 
                className="p-2 bg-white rounded-xl shadow-lg border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center justify-center h-8 w-8 hover:text-blue-600 transition"
                title="Pusatkan Peta"
              >
                🎯
              </button>
            </div>

            {/* Bottom Scale indicator inside map */}
            <div className="absolute bottom-4 left-4 bg-white/95 border border-slate-200 px-2.5 py-1.5 rounded-lg flex items-center space-x-2 text-[9px] text-slate-500 shadow-md">
              <span className="font-bold">Skala Peta:</span>
              <div className="flex items-center space-x-1.5">
                <span className="w-6 h-1 bg-blue-600 inline-block rounded-xs"></span>
                <span>10 KM</span>
              </div>
              <div className="h-3.5 w-[1px] bg-slate-200 mx-1"></div>
              <div className="flex items-center space-x-1">
                <span className="text-[8px] font-bold text-emerald-605">● LIVE</span>
                <span>{relevantDistributions.filter(d => d.status === 'Dalam Perjalanan').length} Aktif</span>
              </div>
            </div>

            {/* Map Info Window Overlay (FR 1.3.1 - Google Maps style Interactive Callout) */}
            {(hoveredPinId || selectedPinId) && (
              (() => {
                const activeCardPinId = hoveredPinId || selectedPinId;
                if (!activeCardPinId) return null;
                const activePin = MAP_PIN_LOCATIONS.find(p => p.id === activeCardPinId);
                const pinDetail = relevantDistributions.find(d => d.id === activeCardPinId);
                if (!activePin || !pinDetail) return null;

                const leftPct = Math.max(0, Math.min(100, ((activePin.x - 100) / 600) * 100));
                const topPct = ((activePin.y - 80) / 400) * 100;
                const statusInfo = getStatusConfig(pinDetail.status);
                
                // Smart auto-flipping to prevent map container overflow clipping
                const showBelow = activePin.y < 220; 

                // Dynamic responsive translation shifting horizontally to prevent clipping near left/right borders
                // Mathematically secures the card fully inside [0px, container_width - card_width] relative offsets.
                const tx = -leftPct;
                const arrowLeft = Math.max(10, Math.min(90, leftPct));

                return (
                  <div 
                    className="absolute z-20 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 w-72 max-w-[calc(100%-2rem)] flex flex-col pointer-events-auto transition-all duration-150 animate-in fade-in zoom-in-95"
                    style={{ 
                      left: `${leftPct}%`, 
                      top: `${topPct}%`,
                      transform: showBelow ? `translate(${tx}%, 15px)` : `translate(${tx}%, -112%)`
                    }}
                    onClick={(e) => e.stopPropagation()}
                    onMouseEnter={handleCardMouseEnter}
                    onMouseLeave={handleCardMouseLeave}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2.5">
                      <div className="flex items-center space-x-1.5 text-slate-700">
                        <MapPin className="w-3.5 h-3.5 text-blue-600" />
                        <span className="text-[10px] font-bold text-slate-400 font-mono tracking-tight">{pinDetail.id}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold border ${statusInfo.bg}`}>
                          {pinDetail.status}
                        </span>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPinId(null);
                            setHoveredPinId(null);
                          }}
                          className="text-slate-400 hover:text-slate-600 text-xs font-bold transition p-0.5 hover:bg-slate-100 rounded cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="text-[10px] font-semibold text-slate-400 block mb-0.5">Lokasi Pengiriman</span>
                        <p className="font-bold text-slate-800 leading-tight text-[11px] truncate" title={pinDetail.locationName}>
                          {pinDetail.locationName}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-[10px] font-semibold text-slate-400 block mb-0.5">Kapasitas Air</span>
                          <span className="font-extrabold text-blue-600 text-[11px]">{pinDetail.waterVolume.toLocaleString('id-ID')} L</span>
                        </div>
                        <div>
                          <span className="text-[10px] font-semibold text-slate-400 block mb-0.5">Plat Nomor</span>
                          <span className="font-semibold text-slate-705 font-mono text-[11px]">{pinDetail.vehiclePlate}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] font-semibold text-slate-400 block mb-0.5">Petugas Supir</span>
                        <div className="flex items-center space-x-2 bg-slate-50/80 p-1.5 rounded-lg border border-slate-100">
                          <div className="w-6 h-6 rounded-md bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-[10px] border border-blue-150">
                            {pinDetail.driverName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-[10px] text-slate-800 leading-none">{pinDetail.driverName}</p>
                            <span className="text-[8px] text-slate-400 font-mono font-bold leading-none">ID: {pinDetail.driverId}</span>
                          </div>
                        </div>
                      </div>

                      {/* Log progress in detail popup */}
                      <div className="pt-2 border-t border-slate-100 text-[10px]">
                        <span className="text-[9px] font-semibold text-slate-400 block mb-1">Riwayat Terakhir</span>
                        <div className="flex items-center justify-between text-slate-600 leading-tight">
                          <span className="font-bold text-blue-600">
                            ✓ {pinDetail.statusHistory[pinDetail.statusHistory.length - 1]?.status || pinDetail.status}
                          </span>
                          <span className="font-mono text-slate-450 text-[9px]">
                            {pinDetail.statusHistory[pinDetail.statusHistory.length - 1]?.timestamp || pinDetail.initiatedAt}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons inside popup */}
                    <div className="mt-3.5 pt-2 border-t border-slate-100 flex items-center space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectSpecificDistribution) {
                            onSelectSpecificDistribution(pinDetail.id);
                          } else {
                            onNavigateTab('riwayat');
                          }
                        }}
                        className="w-full py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-[10px] rounded-md transition shadow-xs cursor-pointer text-center animate-in duration-200"
                      >
                        Tinjau Semua Log Pengiriman
                      </button>
                    </div>

                    {/* Speech Bubble Arrow Indicator */}
                    {showBelow ? (
                      <>
                        <div 
                          className="absolute top-0 -translate-x-1/2 -translate-y-[90%] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-white"
                          style={{ left: `${arrowLeft}%` }}
                        ></div>
                        <div 
                          className="absolute top-0 -translate-x-1/2 -translate-y-[100%] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-slate-200/60 -z-10"
                          style={{ left: `${arrowLeft}%` }}
                        ></div>
                      </>
                    ) : (
                      <>
                        <div 
                          className="absolute bottom-0 -translate-x-1/2 translate-y-[90%] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-white"
                          style={{ left: `${arrowLeft}%` }}
                        ></div>
                        <div 
                          className="absolute bottom-0 -translate-x-1/2 translate-y-[100%] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-slate-200/60 -z-10"
                          style={{ left: `${arrowLeft}%` }}
                        ></div>
                      </>
                    )}
                  </div>
                );
              })()
            )}
          </div>

          {/* Map Footer Color legend: (Berdasar FR 1.3.1) */}
          <div className="bg-slate-50 p-3 sm:p-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-center text-xs rounded-b-2xl">
            <div className="flex items-center justify-center space-x-2 bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
              <span className="w-3.5 h-3.5 bg-amber-500 rounded-md border border-white/20"></span>
              <span className="text-slate-600 font-medium">Persiapan (Orange)</span>
            </div>
            <div className="flex items-center justify-center space-x-2 bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
              <span className="w-3.5 h-3.5 bg-blue-500 rounded-md border border-white/20"></span>
              <span className="text-slate-600 font-medium">Dalam Perjalanan (Blue)</span>
            </div>
            <div className="flex items-center justify-center space-x-2 bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
              <span className="w-3.5 h-3.5 bg-lime-400 rounded-md border border-white/20"></span>
              <span className="text-slate-600 font-medium">Tiba di Lokasi (Light Green)</span>
            </div>
            <div className="flex items-center justify-center space-x-2 bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
              <span className="w-3.5 h-3.5 bg-emerald-500 rounded-md border border-white/20"></span>
              <span className="text-slate-600 font-medium">Selesai (Dark Green)</span>
            </div>
          </div>

        </div>

        {/* Selected Pin / Active Delivery Live Inspector Panel (takes 4/12 of space on the side) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between lg:h-[680px] min-h-[480px]">
          <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin min-h-0 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-150">
                <div className="flex items-center space-x-2.5">
                  <MapPin className="w-4.5 h-4.5 text-blue-600" />
                  <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">
                    Inspektur Tangki Aktif
                  </h4>
                </div>
                <span className="text-[9px] text-blue-650 bg-blue-50 px-2 py-1 rounded font-black uppercase tracking-wider border border-blue-100 shadow-3xs">
                  {selectedPinId ? '📡 GPS AKTIF' : '💤 STANDBY'}
                </span>
              </div>

              {/* If a pin is selected, show info */}
              {currentPinDetail ? (
                <div className="mt-4 space-y-4 animate-in fade-in duration-200">
                  
                  {/* Section 1: ID and Status Badge */}
                  <div className="bg-slate-50/50 border border-slate-200/80 p-3 rounded-xl shadow-3xs hover:shadow-2xs transition duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[8px] font-black tracking-widest text-slate-400 uppercase">KODE ARMADA</span>
                        <span className="text-xs font-mono font-black text-slate-800 mt-0.5">
                          {currentPinDetail.id}
                        </span>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider border ${getStatusConfig(currentPinDetail.status).bg}`}>
                        {currentPinDetail.status}
                      </span>
                    </div>
                  </div>

                  {/* Section 2: Location Detail Card */}
                  <div className="bg-white border border-slate-150 p-3.5 rounded-xl shadow-3xs hover:shadow-2xs transition duration-200 space-y-1.5">
                    <span className="text-[8px] font-black tracking-widest text-slate-400 uppercase block">SASARAN DISTRIBUSI</span>
                    <div className="flex items-start space-x-2">
                      <span className="text-xs shrink-0 mt-0.5">📍</span>
                      <p className="text-xs font-extrabold text-slate-750 leading-relaxed">
                        {currentPinDetail.locationName}
                      </p>
                    </div>
                  </div>

                  {/* Section 3: Specs Card */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white border border-slate-150 p-3 rounded-xl shadow-3xs hover:shadow-2xs transition duration-200">
                      <span className="text-[8px] font-black tracking-widest text-slate-400 uppercase block mb-1">VOLUM AIR</span>
                      <div className="flex items-baseline space-x-1 pt-0.5">
                        <span className="text-base font-black text-blue-600 leading-none">
                          {currentPinDetail.waterVolume.toLocaleString('id-ID')}
                        </span>
                        <span className="text-[9px] text-slate-450 font-bold">LITER</span>
                      </div>
                    </div>
                    <div className="bg-white border border-slate-150 p-3 rounded-xl shadow-3xs hover:shadow-2xs transition duration-200">
                      <span className="text-[8px] font-black tracking-widest text-slate-400 uppercase block mb-1">PLAT NOMOR</span>
                      <span className="text-xs font-black text-slate-700 font-mono tracking-wide block pt-0.5 leading-none">
                        🚛 {currentPinDetail.vehiclePlate}
                      </span>
                    </div>
                  </div>

                  {/* Section 4: Driver Profile Card */}
                  <div className="bg-white border border-slate-150 p-3.5 rounded-xl shadow-3xs hover:shadow-2xs transition duration-200">
                    <span className="text-[8px] font-black tracking-widest text-slate-400 uppercase block mb-2">PETUGAS SUPIR</span>
                    <div className="flex items-center space-x-3 bg-slate-50/50 p-2.5 rounded-xl border border-slate-150/60">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xs border border-blue-200/60 shadow-inner shrink-0 font-sans">
                        {currentPinDetail.driverName.charAt(0)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-black text-slate-800 truncate leading-none">{currentPinDetail.driverName}</p>
                        <span className="text-[9px] text-slate-450 font-mono mt-1 block leading-none">ID: {currentPinDetail.driverId}</span>
                      </div>
                    </div>
                  </div>

                  {/* Section 5: Timeline Progress */}
                  <div className="bg-white border border-slate-150 p-3.5 rounded-xl shadow-3xs hover:shadow-2xs transition duration-200">
                    <span className="text-[8px] font-black tracking-widest text-slate-400 uppercase block mb-2.5">LOG PERJALANAN AKTIF</span>
                    <div className="space-y-3.5 pl-3 border-l border-slate-200 max-h-[140px] overflow-y-auto custom-scrollbar">
                      {currentPinDetail.statusHistory.map((h, i) => (
                        <div key={i} className="relative flex items-start space-x-2.5 text-xs">
                          <div className="absolute -left-[16.5px] top-1 w-1.5 h-1.5 rounded-full bg-blue-600 border border-white shadow-3xs"></div>
                          <div>
                            <p className="font-extrabold text-slate-700 text-[10px] leading-tight">{h.status}</p>
                            <p className="text-[8px] text-slate-400 font-mono mt-0.5">{h.timestamp}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              ) : (
                <div className="py-16 text-center text-slate-500 flex flex-col items-center justify-center space-y-4 h-full min-h-[320px] animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-150 flex items-center justify-center text-2xl shadow-3xs relative">
                    <span className="animate-pulse">📡</span>
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white animate-ping"></span>
                  </div>
                  <div className="space-y-1 max-w-xs">
                    <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Mencari Koordinat Tangki</h5>
                    <p className="text-[11px] font-medium text-slate-450 leading-relaxed">
                      Silakan pilih salah satu pin armada pengirim di peta Jabodetabek untuk melacak status tangki dan melihat detail telemetri secara real-time.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex justify-end shrink-0">
            {currentPinDetail ? (
              <button
                id="view-detail-from-dashboard-btn"
                onClick={() => {
                   if (onSelectSpecificDistribution) {
                     onSelectSpecificDistribution(currentPinDetail.id);
                   } else {
                     onNavigateTab('riwayat');
                   }
                }}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded-xl transition cursor-pointer shadow-3xs hover:shadow-2xs text-center"
              >
                Tinjau Semua Log Pengiriman ({currentPinDetail.id})
              </button>
            ) : (
              <button
                id="navigate-riwayat-redirect-btn"
                onClick={() => onNavigateTab('riwayat')}
                className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold text-xs rounded-xl transition border border-slate-200 cursor-pointer text-center"
              >
                Lihat Semua Riwayat Pengiriman
              </button>
            )}
          </div>
        </div>

      </div>

      {/* BOTTOM SECTION: STATUS PENGIRIMAN TERBARU (With required cols) */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-[15px] font-semibold text-slate-800">
              Status Pengiriman Terbaru
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Daftar posisi pergerakan logistik tangki air bersih terkini di lapangan.
            </p>
          </div>
          <button 
            id="redirect-tab-riwayat-btn"
            onClick={() => onNavigateTab('riwayat')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 self-start sm:self-center cursor-pointer"
          >
            Lihat Rekapitulasi Lengkap →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left" id="latest-delivery-table">
            <thead className="bg-[#F8FAFC] text-slate-500 text-xs font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-5 font-semibold">ID Pengiriman</th>
                <th className="py-3 px-5 font-semibold">Wilayah</th>
                <th className="py-3 px-5">Lokasi Pengiriman</th>
                <th className="py-3 px-5">Kapasitas Air</th>
                <th className="py-3 px-5">Petugas Supir</th>
                <th className="py-3 px-5">Status Akhir</th>
                <th className="py-3 px-5">Terakhir Diperbarui</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {relevantDistributions.slice(0, 6).map((dist) => {
                const statusInfo = getStatusConfig(dist.status);
                // Last update is the latest state in history array
                const lastHistory = dist.statusHistory[dist.statusHistory.length - 1];
                const updateTime = lastHistory ? lastHistory.timestamp : dist.initiatedAt;

                return (
                  <tr 
                    key={dist.id} 
                    className="hover:bg-slate-50 cursor-pointer transition"
                    onClick={() => setSelectedPinId(dist.id)}
                  >
                    <td className="py-3.5 px-5 font-mono font-bold text-blue-600">
                      {dist.id}
                    </td>
                    <td className="py-3.5 px-5 font-bold">
                      {dist.region}
                    </td>
                    <td className="py-3.5 px-5 max-w-xs truncate text-slate-600" title={dist.locationName}>
                      {dist.locationName}
                    </td>
                    <td className="py-3.5 px-5 font-bold text-slate-800">
                      {dist.waterVolume.toLocaleString('id-ID')} Liter
                    </td>
                    <td className="py-3.5 px-5 font-medium text-slate-800">
                      {dist.driverName}
                    </td>
                    <td className="py-3.5 px-5">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${statusInfo.bg}`}>
                        {statusInfo.label}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-slate-500 font-mono">
                      {updateTime}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
