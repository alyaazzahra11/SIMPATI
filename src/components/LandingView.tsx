/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Droplet, 
  Map, 
  ClipboardList, 
  Truck, 
  CheckCircle2, 
  FileText, 
  ShieldCheck, 
  Activity, 
  ArrowRight,
  MapPin,
  BarChart3,
  PieChart,
  BadgeCheck,
  Phone,
  Mail,
  Building,
  Download,
  Check,
  Send,
  User,
  ExternalLink
} from 'lucide-react';

// @ts-ignore
import bnpbWaterDeliveryImg from '../assets/images/bnpb_water_delivery_1781845353755.jpg';

interface LandingViewProps {
  onEnterLogin: () => void;
}

// Simulated Live Operations data
const LIVE_OPERATIONS = [
  { id: 'DIST-203', location: 'Bekasi Utara, Bekasi', driver: 'Agus Santoso', volume: 5000, status: 'Selesai', time: '10m lalu' },
  { id: 'DIST-204', location: 'Cengkareng, Jkt Barat', driver: 'Budi Hartono', volume: 4500, status: 'En Route', time: '25m lalu' },
  { id: 'DIST-205', location: 'Cibinong, Bogor', driver: 'Rian Hidayat', volume: 5000, status: 'Persiapan', time: '40m lalu' },
  { id: 'DIST-206', location: 'Sukmajaya, Depok', driver: 'Dedi Kurnia', volume: 4000, status: 'Selesai', time: '1j lalu' },
  { id: 'DIST-207', location: 'Serpong, Tangerang', driver: 'Eko Prasetyo', volume: 5500, status: 'En Route', time: '2j lalu' },
];

// Simulated Hub Reserves data
const HUB_RESERVES = [
  { name: 'Depo Cawang (DKI)', current: 125000, capacity: 150000, pct: 83, color: 'bg-blue-600' },
  { name: 'Pusat Sentul (Bogor)', current: 98000, capacity: 120000, pct: 81, color: 'bg-emerald-600' },
  { name: 'Posko Kranji (Bekasi)', current: 42000, capacity: 80000, pct: 52, color: 'bg-amber-500' },
  { name: 'Depo Cipondoh (Tgr)', current: 65000, capacity: 100000, pct: 65, color: 'bg-indigo-600' },
];

// Simulated Map Pins for Jakarta
const MAP_PINS = [
  { id: 1, name: 'Bekasi Utara (Sektor A)', x: '72%', y: '35%', status: 'Selesai', volume: '5.000L' },
  { id: 2, name: 'Cengkareng (Sektor B)', x: '25%', y: '45%', status: 'Dalam Perjalanan', volume: '4.500L' },
  { id: 3, name: 'Cibinong (Sektor C)', x: '48%', y: '78%', status: 'Persiapan', volume: '5.000L' },
  { id: 4, name: 'Sukmajaya (Sektor D)', x: '55%', y: '65%', status: 'Selesai', volume: '4.000L' },
  { id: 5, name: 'Serpong (Sektor E)', x: '15%', y: '60%', status: 'Dalam Perjalanan', volume: '5.500L' },
];

export default function LandingView({ onEnterLogin }: LandingViewProps) {
  // Support Form State
  const [supportName, setSupportName] = useState('');
  const [supportEmail, setSupportEmail] = useState('');
  const [supportMessage, setSupportMessage] = useState('');
  const [supportSubmitted, setSupportSubmitted] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [activeMapPin, setActiveMapPin] = useState(2); // Default to Cengkareng

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportName || !supportEmail || !supportMessage) return;
    setSupportSubmitted(true);
    setTimeout(() => {
      setSupportName('');
      setSupportEmail('');
      setSupportMessage('');
      setSupportSubmitted(false);
      alert('Pesan Anda berhasil dikirim! Tim Helpdesk BNPB akan segera membalas email Anda.');
    }, 1000);
  };

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert('Laporan Harian Distribusi Air Bersih Jabodetabek format PDF berhasil diunduh.');
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] flex flex-col antialiased font-sans text-slate-800">
      
      {/* ==================== ROW 1: FULL-WIDTH HEADER (PINNED TO EDGES) ==================== */}
      <header className="w-full bg-white border-b border-slate-200/80 px-6 sm:px-12 xl:px-20 py-4 flex items-center justify-between shadow-xs select-none">
        
        {/* Left Brand Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="text-blue-600 font-black flex items-center justify-center p-2 rounded-2xl bg-blue-50 border border-blue-100 shadow-xs">
            <Droplet className="w-6 h-6 fill-blue-500 text-blue-600 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-base font-black text-slate-900 tracking-tight leading-none">SIMPATI</span>
              <span className="text-[9px] font-bold text-blue-600 bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded tracking-wide font-mono uppercase">BNPB RI 2026</span>
            </div>
            <p className="text-[9px] text-slate-500 font-bold leading-none mt-1 uppercase tracking-wider">SISTEM MONITORING PENYALURAN AIR TANGKI</p>
          </div>
        </div>

        {/* Center Navigation Links (Expanded) */}
        <nav className="hidden lg:flex items-center space-x-8 text-xs font-bold text-slate-600">
          <a href="#fitur" className="hover:text-blue-600 transition duration-150">Fitur Utama</a>
          <a href="#dashboard-logistik" className="hover:text-blue-600 transition duration-150">Statistik Real-time</a>
          <a href="#alur" className="hover:text-blue-600 transition duration-150">Alur Kerja</a>
          <a href="#peta-interaktif" className="hover:text-blue-600 transition duration-150">Peta Real-time</a>
          <a href="#hubungi" className="hover:text-blue-600 transition duration-150">Hubungi Kami</a>
        </nav>

        {/* Right CTA Button */}
        <button
          onClick={onEnterLogin}
          id="landing-masuk-header-btn"
          className="px-6 py-2.5 text-xs font-black text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all duration-150 flex items-center space-x-2.5 shadow-sm hover:shadow-md cursor-pointer"
        >
          <span>Masuk Sistem</span>
          <User className="w-4 h-4 text-white" />
        </button>
      </header>

      {/* ==================== ROW 2: HERO SECTION (THE CORE EXPANDED AREA) ==================== */}
      <section className="w-full relative bg-gradient-to-r from-white via-white to-slate-50 border-b border-slate-200/50 overflow-hidden">
        <div className="w-full px-6 sm:px-12 xl:px-20 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Half: Descriptive & Actionable Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2.5 bg-blue-50 border border-blue-100 text-blue-700 px-3.5 py-1.5 rounded-full text-[11px] font-bold shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>SIMPATI SIAGA BENCANA JABODETABEK 2026</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Sistem Informasi Monitoring <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Pengiriman Air Tangki
              </span>
            </h1>

            <p className="text-slate-600 text-sm leading-relaxed max-w-xl">
              Sinergi BNPB, Otoritas Setempat, dan Suplai Armada untuk Distribusi Air Bersih Cepat, Tepat, dan Transparan di Wilayah Terdampak Bencana Jabodetabek. Memastikan ketersediaan logistik terpantau akurat secara real-time.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                onClick={onEnterLogin}
                id="hero-akses-utama-btn"
                className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center space-x-3 shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
              >
                <span>Akses Monitoring Utama</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#alur"
                className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-extrabold text-xs rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-xs"
              >
                Pelajari Alur Kerja
              </a>
            </div>

            {/* Expanded Sparkline Mini Stats (Inline Widget inside Hero) */}
            <div className="pt-6 border-t border-slate-200/60 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-50/85 p-3 rounded-xl border border-slate-100 text-left">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Wilayah Valid</span>
                <div className="text-lg font-black text-slate-900 mt-1">5 Sektor</div>
                <span className="text-[9px] text-amber-600 font-bold">Tersebar Aktif</span>
              </div>
              <div className="bg-slate-50/85 p-3 rounded-xl border border-slate-100 text-left">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Truk Aktif</span>
                <div className="text-lg font-black text-slate-900 mt-1">12 Armada</div>
                <span className="text-[9px] text-blue-600 font-bold">GPS Terkoneksi</span>
              </div>
              <div className="bg-slate-50/85 p-3 rounded-xl border border-slate-100 text-left">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">En Route</span>
                <div className="text-lg font-black text-slate-900 mt-1">7 Tangki</div>
                <span className="text-[9px] text-indigo-600 font-bold">Sinyal Aktif</span>
              </div>
              <div className="bg-slate-50/85 p-3 rounded-xl border border-slate-100 text-left">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Bantuan Salur</span>
                <div className="text-lg font-black text-slate-900 mt-1">18 Tugas</div>
                <span className="text-[9px] text-emerald-600 font-bold">Hari Ini</span>
              </div>
            </div>
          </div>

          {/* Right Half: Large, Seamless, Integrated Showcase Image */}
          <div className="lg:col-span-6 h-full min-h-[300px] lg:h-[460px] relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl shadow-slate-200/50 group bg-slate-100">
            <img 
              src={bnpbWaterDeliveryImg} 
              alt="Aksi Penyaluran Tangki Air Bersih BNPB"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
              referrerPolicy="no-referrer"
            />
            {/* Soft Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/30 to-transparent flex flex-col justify-end p-8 text-white text-left">
              <span className="text-[10px] font-extrabold text-blue-400 uppercase tracking-widest">PROYEK DISTRIBUSI DARURAT JABODETABEK</span>
              <h3 className="text-lg sm:text-2xl font-black mt-1.5 leading-snug">Operasi Tanggap Darurat Krisis Air Bersih</h3>
              <p className="text-xs text-slate-300 mt-2 max-w-lg hidden sm:block">
                Truk tangki berkapasitas 5.000 liter menyalurkan air higienis langsung ke tandon kelurahan terdampak secara simultan.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ==================== ROW 3: FULL-WIDTH STATISTIK PANEL ==================== */}
      <section className="w-full bg-blue-600 text-white px-6 sm:px-12 xl:px-20 py-10 shadow-md">
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-y md:divide-y-0 md:divide-x divide-blue-500/50 text-center">
          
          {/* Stat Item 1 */}
          <div className="pt-4 md:pt-0 flex flex-col items-center justify-center space-y-2">
            <div className="p-2 bg-blue-700/60 rounded-xl border border-blue-400/20">
              <MapPin className="w-5 h-5 text-blue-100" />
            </div>
            <span className="text-[11px] font-bold tracking-widest text-blue-200 uppercase">WILAYAH AKTIF</span>
            <span className="text-4xl font-black leading-none">5</span>
            <p className="text-[11px] text-blue-100">Kecamatan Prioritas Utama</p>
          </div>

          {/* Stat Item 2 */}
          <div className="pt-4 md:pt-0 flex flex-col items-center justify-center space-y-2">
            <div className="p-2 bg-blue-700/60 rounded-xl border border-blue-400/20">
              <Truck className="w-5 h-5 text-blue-100" />
            </div>
            <span className="text-[11px] font-bold tracking-widest text-blue-200 uppercase">DISTRIBUSI HARI INI</span>
            <span className="text-4xl font-black leading-none">12</span>
            <p className="text-[11px] text-blue-100">Armada Tangki Beroperasi</p>
          </div>

          {/* Stat Item 3 */}
          <div className="pt-4 md:pt-0 flex flex-col items-center justify-center space-y-2">
            <div className="p-2 bg-blue-700/60 rounded-xl border border-blue-400/20">
              <Activity className="w-5 h-5 text-blue-100" />
            </div>
            <span className="text-[11px] font-bold tracking-widest text-blue-200 uppercase">TANGKI DALAM JALAN</span>
            <span className="text-4xl font-black leading-none">7</span>
            <p className="text-[11px] text-blue-100">Sedang Menuju Lokasi</p>
          </div>

          {/* Stat Item 4 */}
          <div className="pt-4 md:pt-0 flex flex-col items-center justify-center space-y-2">
            <div className="p-2 bg-blue-700/60 rounded-xl border border-blue-400/20">
              <CheckCircle2 className="w-5 h-5 text-blue-100" />
            </div>
            <span className="text-[11px] font-bold tracking-widest text-blue-200 uppercase">TUGAS SELESAI SALUR</span>
            <span className="text-4xl font-black leading-none">18</span>
            <p className="text-[11px] text-blue-100">Laporan Tervalidasi Fisik</p>
          </div>

        </div>
      </section>

      {/* ==================== SECTION: FITUR UTAMA SISTEM SIMPATI ==================== */}
      <section id="fitur" className="w-full bg-white px-6 sm:px-12 xl:px-20 py-20 border-b border-slate-200/60">
        <div className="w-full space-y-16">
          
          {/* Section Headers */}
          <div className="text-center space-y-3">
            <span className="text-xs font-bold text-blue-600 tracking-wider uppercase font-mono">FITUR UTAMA SISTEM SIMPATI</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">Solusi Digital Siaga Darurat Air Bersih</h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-3xl mx-auto leading-relaxed">
              SIMPATI menggabungkan integrasi sistem pelaporan modern, koordinasi cerdas logistik BNPB, dan teknologi pelacakan geospasial real-time untuk transparansi distribusi air bersih.
            </p>
          </div>

          {/* Feature Cards Grid (6 cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all duration-300 group text-left space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition duration-300 shadow-xs">
                <FileText className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-slate-900">Pendaftaran Kebutuhan Terintegrasi</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Kemudahan bagi aparat Kelurahan atau Kecamatan untuk mendaftarkan titik darurat, estimasi jumlah warga terdampak, serta volume suplai tandon air yang dibutuhkan.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all duration-300 group text-left space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition duration-300 shadow-xs">
                <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-slate-900">Verifikasi Berkas Cepat</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Admin BNPB dapat langsung melakukan tinjauan permohonan, mencocokkan ketersediaan air depo regional, dan mendisposisikan armada tangki secara efisien.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all duration-300 group text-left space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition duration-300 shadow-xs">
                <Truck className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-slate-900">Pelacakan GPS Armada</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Supir armada tangki dibekali peta rute dinas terintegrasi GPS. Lokasi perjalanan armada terpantau langsung di sistem koordinat dashboard operator secara transparan.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all duration-300 group text-left space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition duration-300 shadow-xs">
                <CheckCircle2 className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-slate-900">Validasi Fisik & Bukti Foto</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  SOP ketat penyaluran mewajibkan supir mengunggah foto serah terima fisik langsung di hadapan tandon penampungan warga, menjamin akuntabilitas penyaluran.
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all duration-300 group text-left space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition duration-300 shadow-xs">
                <Activity className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-slate-900">Analitik Persediaan Depo</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Pantauan akurat tingkat cadangan tandon air di seluruh depo regional (Cawang, Sentul, Kranji, Cipondoh) untuk memitigasi kekurangan stok logistik darurat.
                </p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all duration-300 group text-left space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center group-hover:bg-rose-600 group-hover:text-white transition duration-300 shadow-xs">
                <BarChart3 className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-slate-900">Laporan Resmi Tersertifikasi</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Kemudahan ekspor rekapitulasi data distribusi harian terintegrasi format PDF dengan sistem audit terenkripsi, memudahkan evaluasi tanggap darurat.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==================== ROW 4: FULL-WIDTH INDIKATOR PASOKAN DARURAT (EXPANDED) ==================== */}
      <section id="dashboard-logistik" className="w-full bg-[#F8FAFC] px-6 sm:px-12 xl:px-20 py-16 border-b border-slate-200/60">
        <div className="w-full space-y-10">
          
          {/* Section Titles */}
          <div className="text-center space-y-3">
            <span className="text-xs font-bold text-blue-600 tracking-wider uppercase font-mono">INDIKATOR PASOKAN DARURAT</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">Dasbor Monitoring Logistik Terintegrasi</h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-3xl mx-auto leading-relaxed">
              Pemantauan volume ketersediaan air bersih secara transparan dari hulu ke hilir. Seluruh data disinkronisasikan berkala 30 detik.
            </p>
          </div>

          {/* Stretched 4-Panel Detailed Edge-to-Edge Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-stretch">
            
            {/* PANEL 1: Recent Permit Feeds (File/Status) */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between space-y-5 text-left">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">PANEL 01 // OPERASIONAL</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 flex items-center space-x-2">
                  <ClipboardList className="w-4 h-4 text-blue-600" />
                  <span>Aktivitas Pengiriman Terbaru</span>
                </h3>
                <p className="text-xs text-slate-500">Antrean status penugasan pengiriman tangki air secara real-time di sistem:</p>
              </div>

              {/* Real-time Feeds List */}
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[220px] pr-1">
                {LIVE_OPERATIONS.map((op, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-[11px] hover:bg-slate-100/50 transition duration-150">
                    <div>
                      <span className="font-extrabold text-blue-600 font-mono block">{op.id}</span>
                      <span className="text-slate-700 font-bold block truncate max-w-[130px]" title={op.location}>{op.location}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 block">{op.time}</span>
                      <span className={`font-bold uppercase text-[9px] px-1.5 py-0.5 rounded ${
                        op.status === 'Selesai' 
                          ? 'bg-emerald-50 text-emerald-700' 
                          : op.status === 'En Route'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}>{op.status}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-[10px] text-slate-400 pt-3 border-t border-slate-100 flex justify-between">
                <span>Total Aktif: {LIVE_OPERATIONS.length} Tugas</span>
                <span className="font-bold text-blue-600">Terupdate Otomatis</span>
              </div>
            </div>

            {/* PANEL 2: Distribution Analytics (Graph/Trend) */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between space-y-5 text-left">
              <div className="space-y-3">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">PANEL 02 // ANALITIK</span>
                <h3 className="text-base font-extrabold text-slate-900 flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4 text-blue-600" />
                  <span>Grafik & Tren Distribusi Air</span>
                </h3>
                <p className="text-xs text-slate-500">Volume akumulatif penyaluran air bersih standar darurat Jabodetabek:</p>
              </div>

              {/* Mini SVG Sparkline Chart */}
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-2">
                  <span>Siklus 24 Jam</span>
                  <span className="text-blue-600">Peak: 14:00 WIB</span>
                </div>
                <svg className="w-full h-20 text-blue-600 stroke-current stroke-2 fill-none" viewBox="0 0 100 30">
                  <path d="M0,25 L15,22 L30,27 L45,15 L60,18 L75,8 L90,14 L100,2" />
                  <path d="M0,25 L15,22 L30,27 L45,15 L60,18 L75,8 L90,14 L100,2 L100,30 L0,30 Z" className="fill-blue-500/5 stroke-none" />
                </svg>
              </div>

              {/* Sektor Proportions horizontal progress bar */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Alokasi Regional</span>
                <div className="space-y-1.5 text-[11px]">
                  <div>
                    <div className="flex justify-between font-bold text-slate-700">
                      <span>Bekasi Utara</span>
                      <span>35%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-full w-[35%] rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-bold text-slate-700">
                      <span>Cengkareng</span>
                      <span>28%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-600 h-full w-[28%] rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PANEL 3: Available Water Reserves (Box/Inventory) */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between space-y-5 text-left">
              <div className="space-y-3">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">PANEL 03 // INVENTARIS</span>
                <h3 className="text-base font-extrabold text-slate-900 flex items-center space-x-2">
                  <Droplet className="w-4 h-4 text-blue-600" />
                  <span>Cadangan Air Regional (Hub)</span>
                </h3>
                <p className="text-xs text-slate-500">Tingkat persediaan tandon air bersih di 4 Depo logistik penyuplai:</p>
              </div>

              {/* Progress list of reserves */}
              <div className="space-y-3">
                {HUB_RESERVES.map((hub, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold text-slate-700">
                      <span className="truncate max-w-[140px]">{hub.name}</span>
                      <span className="text-slate-900">{hub.current.toLocaleString('id-ID')}L ({hub.pct}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${hub.color}`} style={{ width: `${hub.pct}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100 text-[10px] text-blue-800 flex items-center space-x-2">
                <BadgeCheck className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Seluruh air telah diuji standar sterilitas dinas kesehatan.</span>
              </div>
            </div>

            {/* PANEL 4: Completion & Map (Checkmark/Completion & Download) */}
            <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-lg text-white flex flex-col justify-between space-y-5 text-left">
              <div className="space-y-3">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-mono">PANEL 04 // LAPORAN</span>
                <h3 className="text-base font-extrabold text-white flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  <span>Evaluasi & Ekspor Laporan</span>
                </h3>
                <p className="text-xs text-slate-400">Arsip data terintegrasi yang ditandatangani secara kriptografis oleh BNPB:</p>
              </div>

              {/* Small Summary Card */}
              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Bantuan Sukses:</span>
                  <span className="text-emerald-400 font-extrabold">100% Ok</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Kekeringan Jabodetabek:</span>
                  <span className="text-amber-400 font-extrabold">Darurat Ringan</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Verifikator BNPB:</span>
                  <span className="text-white font-extrabold">Online</span>
                </div>
              </div>

              {/* Action Download */}
              <div className="space-y-2.5">
                <button
                  onClick={handleDownload}
                  disabled={downloading}
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-2 shadow-md cursor-pointer transition-all duration-150"
                >
                  <Download className={`w-3.5 h-3.5 ${downloading ? 'animate-bounce' : ''}`} />
                  <span>{downloading ? 'Menyiapkan berkas...' : 'Unduh Laporan Resmi (PDF)'}</span>
                </button>
                <p className="text-[9px] text-slate-500 text-center leading-none">BSSN Security Certification Approved 2026</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==================== ROW 5: NEW FULL-WIDTH "ALUR KERJA" (WORKFLOW) ==================== */}
      <section id="alur" className="w-full bg-slate-100 border-b border-slate-200 py-16 px-6 sm:px-12 xl:px-20">
        <div className="w-full space-y-12">
          
          {/* Section Headers */}
          <div className="text-center space-y-3">
            <span className="text-xs font-bold text-blue-600 tracking-wider uppercase font-mono">PROSES PENDISTRIBUSIAN</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">Alur Kerja Sistem SIMPATI</h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-3xl mx-auto leading-relaxed">
              Kombinasi koordinasi cepat antara aparat kelurahan, admin logistik, supir armada, dan tervalidasi serah terima fisik langsung di hadapan penerima.
            </p>
          </div>

          {/* 4-Step Diagram */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            
            {/* Horizontal line for desktop layout */}
            <div className="hidden md:block absolute top-8 left-[12%] right-[12%] h-0.5 bg-slate-300/80 -z-0"></div>

            {/* Step 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-left space-y-3 z-10 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-sm shadow-md">
                01
              </div>
              <div className="space-y-1">
                <span className="text-[9px] font-extrabold text-blue-600 uppercase tracking-widest font-mono">LANGKAH 01</span>
                <h4 className="text-sm font-black text-slate-900 flex items-center space-x-1.5">
                  <ClipboardList className="w-4 h-4 text-blue-600" />
                  <span>Permintaan Bantuan</span>
                </h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Aparat lurah/camat mendaftarkan titik lokasi darurat, kebutuhan volume air bersih, serta nomor kontak siaga warga lewat gawai pintar.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-left space-y-3 z-10 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-sm shadow-md">
                02
              </div>
              <div className="space-y-1">
                <span className="text-[9px] font-extrabold text-blue-600 uppercase tracking-widest font-mono">LANGKAH 02</span>
                <h4 className="text-sm font-black text-slate-900 flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>Verifikasi & Alokasi</span>
                </h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Admin BNPB mengevaluasi kebutuhan air, mencocokkan ketersediaan air depo terdekat, dan mendisposisikan tugas ke supir armada tangki yang kosong.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-left space-y-3 z-10 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-sm shadow-md">
                03
              </div>
              <div className="space-y-1">
                <span className="text-[9px] font-extrabold text-blue-600 uppercase tracking-widest font-mono">LANGKAH 03</span>
                <h4 className="text-sm font-black text-slate-900 flex items-center space-x-1.5">
                  <Truck className="w-4 h-4 text-blue-600" />
                  <span>Pengiriman Armada</span>
                </h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Supir terpilih mengisi tangki air bersih di depo, lalu berangkat menuju titik koordinat di bawah panduan peta navigasi sistem SIMPATI.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-left space-y-3 z-10 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-sm shadow-md">
                04
              </div>
              <div className="space-y-1">
                <span className="text-[9px] font-extrabold text-blue-600 uppercase tracking-widest font-mono">LANGKAH 04</span>
                <h4 className="text-sm font-black text-slate-900 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Konfirmasi Penerimaan</span>
                </h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Setelah air dialirkan ke penampung, supir mengunggah foto serah terima tervalidasi GPS. Status otomatis terupdate menjadi Selesai.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ==================== PETA INTERAKTIF LIVE REAL-TIME SECTION ==================== */}
      <section id="peta-interaktif" className="w-full bg-white px-6 sm:px-12 xl:px-20 py-16 border-b border-slate-200/60">
        <div className="w-full space-y-10">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-bold text-blue-600 tracking-wider uppercase font-mono">PETA PEMANTAUAN DARURAT</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">Peta Real-time Posko & Armada Aktif</h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Gunakan panel peta di bawah ini untuk melihat demo interaktif status operasional armada tangki air di berbagai sektor Jabodetabek.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Map Canvas Left */}
            <div className="lg:col-span-8 bg-slate-900 rounded-3xl p-6 border border-slate-800 relative min-h-[360px] flex flex-col justify-between overflow-hidden shadow-xl">
              <div className="flex items-center justify-between z-10">
                <span className="text-[10px] font-bold text-slate-400 font-mono">SYSTEM: ACTIVE GEOLOCATION</span>
                <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/20">SATELLITE ONLINE</span>
              </div>

              {/* Grid abstract drawing */}
              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] [background-size:20px_20px]"></div>

              {/* Simulated Map Coordinates curves */}
              <svg className="absolute inset-0 w-full h-full text-slate-800 stroke-current opacity-20 stroke-2 fill-none">
                <path d="M50,80 Q150,140 250,50 T450,150 T650,80" />
                <path d="M100,180 Q250,220 400,100 T700,240" />
              </svg>

              {/* Map Pins Display */}
              <div className="relative w-full h-[220px] my-4">
                {MAP_PINS.map((pin) => (
                  <button
                    key={pin.id}
                    onClick={() => setActiveMapPin(pin.id)}
                    className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 hover:scale-120 focus:outline-none"
                    style={{ left: pin.x, top: pin.y }}
                  >
                    <div className="relative flex items-center justify-center">
                      <span className={`animate-ping absolute inline-flex h-6 w-6 rounded-full opacity-65 ${
                        activeMapPin === pin.id 
                          ? 'bg-blue-400' 
                          : pin.status === 'Selesai'
                          ? 'bg-emerald-400'
                          : 'bg-amber-400'
                      }`}></span>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs border shadow-md relative ${
                        activeMapPin === pin.id 
                          ? 'bg-blue-600 border-blue-200 scale-115 z-20 shadow-blue-500/30' 
                          : pin.status === 'Selesai'
                          ? 'bg-emerald-600 border-emerald-300'
                          : 'bg-amber-500 border-amber-300'
                      }`}>
                        <Droplet className="w-3.5 h-3.5 fill-current" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="text-[10px] text-slate-500 text-left z-10 font-mono">
                *Klik pada pin peta untuk menginspeksi detail armada dan pengiriman di sektor tersebut.
              </div>
            </div>

            {/* Map Panel Details Right */}
            <div className="lg:col-span-4 bg-slate-50 rounded-3xl p-6 border border-slate-200 text-left flex flex-col justify-between space-y-6">
              {(() => {
                const pin = MAP_PINS.find(p => p.id === activeMapPin) || MAP_PINS[0];
                return (
                  <>
                    <div className="space-y-4">
                      <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-bold">
                        <Map className="w-3 h-3" />
                        <span>INFORMASI PIN TERPILIH</span>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-black text-slate-900">{pin.name}</h4>
                        <p className="text-xs text-slate-500 mt-1">Koordinat Terverifikasi Satelit BNPB RI</p>
                      </div>

                      <div className="space-y-3.5 pt-2 text-xs">
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="text-slate-500">Kapasitas Tangki:</span>
                          <span className="font-bold text-slate-800">{pin.volume} Air Bersih</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="text-slate-500">Status Pengiriman:</span>
                          <span className={`font-extrabold uppercase text-[10px] px-2 py-0.5 rounded ${
                            pin.status === 'Selesai' 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                              : 'bg-blue-50 text-blue-700 border border-blue-200'
                          }`}>{pin.status}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="text-slate-500">Sektor Logistik:</span>
                          <span className="font-bold text-slate-800">Jabodetabek Wilayah Sektor {pin.id}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-800 space-y-3">
                      <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold">
                        <Activity className="w-4 h-4" />
                        <span>Tindakan Sistem Terintegrasi</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        Data distribusi ini sinkron secara langsung dengan panel kontrol supir SIMPATI Mobile untuk menjamin transparansi penyaluran.
                      </p>
                    </div>
                  </>
                );
              })()}
            </div>

          </div>

        </div>
      </section>

      {/* ==================== HUBUNGI KAMI & DUKUNGAN TEKNIS ==================== */}
      <section id="hubungi" className="w-full bg-[#F8FAFC] px-6 sm:px-12 xl:px-20 py-16 border-b border-slate-200/50">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left info column */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-xs font-bold text-blue-600 tracking-wider uppercase font-mono">LAYANAN BANTUAN</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">Hubungi Kami & Dukungan Teknis BNPB</h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Memiliki pertanyaan seputar penggunaan aplikasi SIMPATI, kendala integrasi GPS armada, atau ingin mendaftarkan wilayah kelurahan Anda yang mengalami krisis air? Hubungi kami langsung.
            </p>

            <div className="space-y-4 pt-3 text-xs">
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 text-blue-600 shrink-0">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-extrabold text-slate-900 block">Badan Nasional Penanggulangan Bencana (BNPB)</span>
                  <p className="text-slate-500 mt-1">Gedung Graha BNPB, Jl. Pramuka No.38, Jakarta Timur, DKI Jakarta 13120</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 text-blue-600 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-extrabold text-slate-900 block">Kontak Bantuan & Panggilan Darurat</span>
                  <p className="text-slate-500 mt-1">Hotline BNPB: 117 (Bebas Pulsa) / Kantor Pusat: (021) 29828700</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 text-blue-600 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-extrabold text-slate-900 block">Surat Elektronik (Email) Resmi</span>
                  <p className="text-slate-500 mt-1">support@bnpb.go.id / dumas@bnpb.go.id</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Support Form Column */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs text-left">
            <h3 className="text-base font-extrabold text-slate-900 mb-2">Kirim Formulir Dukungan Langsung</h3>
            <p className="text-xs text-slate-500 mb-6">Pesan Anda akan masuk ke antrean helpdesk sistem informasi BNPB.</p>

            <form onSubmit={handleSupportSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase">Nama Lengkap / Instansi</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Contoh: Kelurahan Bekasi Timur"
                    value={supportName}
                    onChange={(e) => setSupportName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase">Alamat Email Aktif</label>
                  <input 
                    type="email" 
                    required
                    placeholder="Contoh: admin@bekasitimur.go.id"
                    value={supportEmail}
                    onChange={(e) => setSupportEmail(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase">Isi Pesan / Laporan Kendala</label>
                <textarea 
                  rows={4}
                  required
                  placeholder="Deskripsikan secara detail permohonan bantuan air atau kendala teknis masuk sistem yang Anda alami..."
                  value={supportMessage}
                  onChange={(e) => setSupportMessage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition resize-none"
                />
              </div>

              <button
                type="submit"
                id="support-submit-btn"
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-md cursor-pointer transition"
              >
                <span>Kirim Pesan Layanan</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* ==================== ROW 6: NEW FULL-WIDTH FOOTER SECTION (MULTI-COLUMN) ==================== */}
      <footer className="w-full bg-[#0F172A] text-slate-400 text-xs pt-16 pb-8 border-t border-slate-800 px-6 sm:px-12 xl:px-20 text-left">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-slate-800 pb-12 mb-8">
          
          {/* Column 1 (Left): Brand and Core Intro */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="text-blue-500 font-black flex items-center justify-center p-1.5 rounded-xl bg-slate-800 border border-slate-700 shadow-xs">
                <Droplet className="w-5 h-5 fill-blue-500 text-blue-500" />
              </div>
              <span className="text-base font-black text-white tracking-tight">SIMPATI</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Sistem Informasi Monitoring Pengiriman Air Tangki (SIMPATI) merupakan platform resmi penanggulangan bencana penyaluran air bersih darurat di bawah koordinasi Deputi Logistik & Peralatan BNPB RI.
            </p>
            <div className="flex space-x-3 text-slate-500 pt-1">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-blue-500 transition">LinkedIn</a>
              <span>•</span>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-blue-500 transition">Twitter</a>
              <span>•</span>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-blue-500 transition">Facebook</a>
            </div>
          </div>

          {/* Column 2 (Middle-Left): Quick Links Navigation */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">Tautan Cepat</h4>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#fitur" className="hover:text-white transition">Tentang Kami & Layanan</a></li>
              <li><a href="#dashboard-logistik" className="hover:text-white transition">Indikator Pasokan Real-time</a></li>
              <li><a href="#alur" className="hover:text-white transition">Sistem Kerja & SOP</a></li>
              <li><a href="#peta-interaktif" className="hover:text-white transition">Peta Geospasial Sektor</a></li>
              <li><a href="#hubungi" className="hover:text-white transition">Layanan Pengaduan Masyarakat</a></li>
            </ul>
          </div>

          {/* Column 3 (Middle-Right): Resources & API */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">Sumber Informasi</h4>
            <ul className="space-y-2 text-[11px]">
              <li><a href="https://bnpb.go.id" target="_blank" rel="noreferrer" className="hover:text-white transition flex items-center space-x-1.5"><span>Situs Resmi BNPB</span><ExternalLink className="w-3 h-3 text-slate-600" /></a></li>
              <li><a href="https://kemkes.go.id" target="_blank" rel="noreferrer" className="hover:text-white transition flex items-center space-x-1.5"><span>SOP Sanitasi Kemenkes</span><ExternalLink className="w-3 h-3 text-slate-600" /></a></li>
              <li><span className="text-slate-600 cursor-not-allowed">Dokumentasi API Terbuka (Segera)</span></li>
              <li><span className="text-slate-600 cursor-not-allowed">Unduh SDK SIMPATI Android (Segera)</span></li>
            </ul>
          </div>

          {/* Column 4 (Right): Contact & Help desk Support summary */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">Peta Situs & Hubungi Bantuan</h4>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Jika terjadi bencana kekeringan parah atau masalah operasional kritis, hubungi Command Center BNPB melalui sambungan telepon darurat 24 jam.
            </p>
            <div className="pt-2">
              <span className="text-[11px] font-bold text-white block">Posko Utama Siaga Bencana:</span>
              <span className="text-amber-500 font-extrabold text-sm block mt-0.5">Hotline 117</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright notice */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-medium">
          <span>© 2026 Badan Nasional Penanggulangan Bencana (BNPB). Seluruh hak cipta dilindungi.</span>
          <div className="flex space-x-4">
            <span className="hover:text-slate-400 transition">Kebijakan Privasi</span>
            <span>•</span>
            <span className="hover:text-slate-400 transition">Syarat & Ketentuan Penggunaan</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
