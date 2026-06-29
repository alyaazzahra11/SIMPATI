/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Truck, 
  Users, 
  Plus, 
  Settings, 
  Wrench, 
  CheckCircle, 
  AlertTriangle, 
  SlidersHorizontal,
  FolderMinus,
  Briefcase
} from 'lucide-react';
import { Driver, Vehicle } from '../types';

interface ArmadaViewProps {
  drivers: Driver[];
  vehicles: Vehicle[];
  onToggleDriverStatus: (driverId: string) => void;
  onToggleVehicleStatus: (vehicleId: string) => void;
  onAddNewVehicle: (vehicleData: Omit<Vehicle, 'id'>) => void;
}

export default function ArmadaView({
  drivers,
  vehicles,
  onToggleDriverStatus,
  onToggleVehicleStatus,
  onAddNewVehicle
}: ArmadaViewProps) {
  const [showAddVehiclePanel, setShowAddVehiclePanel] = useState(false);
  const [newPlate, setNewPlate] = useState('');
  const [newCapacity, setNewCapacity] = useState(5000);
  const [newType, setNewType] = useState<'Hino Dutro' | 'Mitsubishi Fuso' | 'Isuzu Elf'>('Hino Dutro');
  const [newStatus, setNewStatus] = useState<'Tersedia' | 'Beroperasi' | 'Dalam Perbaikan'>('Tersedia');

  const handleCreateVehicleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlate) return;
    onAddNewVehicle({
      plateNumber: newPlate,
      capacity: newCapacity,
      status: newStatus,
      type: newType
    });
    setNewPlate('');
    setShowAddVehiclePanel(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Overview stats bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        
        <div className="bg-white border border-slate-200 p-4.5 rounded-xl flex items-center space-x-3.5 shadow-sm">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-200 shadow-sm">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-500 font-bold block">Total Aset Tangki</span>
            <p className="text-2xl font-black text-slate-800 mt-1">{vehicles.length} Truk Air</p>
            <span className="text-xs text-slate-400">{vehicles.filter(v => v.status === 'Beroperasi').length} Truk sedang beroperasi aktif</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4.5 rounded-xl flex items-center space-x-3.5 shadow-sm">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-200 shadow-sm">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-500 font-bold block">Aset Supir Lapangan</span>
            <p className="text-2xl font-black text-slate-800 mt-1">{drivers.length} Personel</p>
            <span className="text-xs text-slate-400">{drivers.filter(d => d.status === 'Bertugas').length} Personel sedang bertugas</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4.5 rounded-xl flex items-center space-x-3.5 shadow-sm">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl border border-amber-200 shadow-sm">
            <Wrench className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-500 font-bold block">Armada Maintenance</span>
            <p className="text-2xl font-black text-slate-800 mt-1">
              {vehicles.filter(v => v.status === 'Dalam Perbaikan').length} Tangki
            </p>
            <span className="text-xs text-slate-400">Masa perbaikan kompresor air</span>
          </div>
        </div>

      </div>

      {/* Main layout split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Vehicles list (takes 2/3 of space) */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-slate-100">
            <div className="flex items-center space-x-2.5">
              <Truck className="text-blue-600 w-5 h-5" />
              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  Inventaris Mobil Tangki Air Bersih
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Sistem integrasi kapasitas katup tangki.</p>
              </div>
            </div>
            
            <button
              id="admin-add-vehicle-collapse-btn"
              onClick={() => setShowAddVehiclePanel(!showAddVehiclePanel)}
              className="flex items-center space-x-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded-lg transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Aset</span>
            </button>
          </div>

          {/* Collapsible form to add vehicle */}
          {showAddVehiclePanel && (
            <form onSubmit={handleCreateVehicleSubmit} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3.5 animate-in slide-in-from-top-3 duration-200 shadow-inner">
              <h4 className="text-xs font-semibold text-slate-700">Detail Mobil Tangki Baru</h4>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {/* Plate */}
                <div>
                  <label className="text-[10px] font-bold text-slate-600 block mb-1">Nomor Polisi</label>
                  <input
                    type="text"
                    required
                    value={newPlate}
                    onChange={(e) => setNewPlate(e.target.value)}
                    placeholder="B 9012 XP"
                    className="w-full text-xs bg-white border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:border-blue-600 uppercase"
                  />
                </div>

                {/* Capacity */}
                <div>
                  <label className="text-[10px] font-bold text-slate-600 block mb-1">Kapasitas (L)</label>
                  <select
                    value={newCapacity}
                    onChange={(e) => setNewCapacity(Number(e.target.value))}
                    className="w-full text-xs bg-white border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:border-blue-600"
                  >
                    <option value={5000}>5.000 Liter</option>
                    <option value={8000}>8.000 Liter</option>
                    <option value={10000}>10.000 Liter</option>
                  </select>
                </div>

                {/* Model */}
                <div>
                  <label className="text-[10px] font-bold text-slate-600 block mb-1">Model / Merk</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full text-xs bg-white border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:border-blue-600"
                  >
                    <option value="Hino Dutro">Hino Dutro</option>
                    <option value="Mitsubishi Fuso">Mitsubishi Fuso</option>
                    <option value="Isuzu Elf">Isuzu Elf</option>
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="text-[10px] font-bold text-slate-600 block mb-1">Status Awal</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as any)}
                    className="w-full text-xs bg-white border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:border-blue-600"
                  >
                    <option value="Tersedia">Tersedia</option>
                    <option value="Beroperasi">Beroperasi</option>
                    <option value="Dalam Perbaikan">Dalam Perbaikan</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddVehiclePanel(false)}
                  className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-semibold rounded cursor-pointer animate-pulse-once"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded cursor-pointer"
                >
                  Simpan Truk
                </button>
              </div>
            </form>
          )}

          {/* Table list */}
          <div className="overflow-x-auto">
            <table className="w-full text-left" id="vehicles-list-table">
              <thead className="bg-[#F8FAFC] text-slate-500 text-xs font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-4">ID Aset</th>
                  <th className="py-2.5 px-4">Tipe Karoseri</th>
                  <th className="py-2.5 px-4">Nomor Polisi</th>
                  <th className="py-2.5 px-4">Kapasitas Maksimal</th>
                  <th className="py-2.5 px-4">Status Aset</th>
                  <th className="py-2.5 px-4 text-center">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {vehicles.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4 font-mono font-bold text-slate-500">{v.id}</td>
                    <td className="py-3 px-4 font-bold text-slate-855">{v.type}</td>
                    <td className="py-3 px-4 text-blue-600 font-mono font-extrabold">{v.plateNumber}</td>
                    <td className="py-3 px-4 font-bold text-slate-655">
                      {v.capacity.toLocaleString('id-ID')} Liter Air
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        v.status === 'Tersedia' 
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                          : v.status === 'Beroperasi'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {v.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        id={`toggle-vehicle-status-${v.id.toLowerCase()}`}
                        onClick={() => onToggleVehicleStatus(v.id)}
                        className="px-3.5 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-bold rounded-lg transition cursor-pointer shadow-sm"
                        title="Ubah Status Armada"
                      >
                        Ubah Status
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Drivers list (takes 1/3 of space) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="pb-3 border-b border-slate-100 flex items-center space-x-2">
            <Users className="text-blue-600 w-5 h-5" />
            <h3 className="text-sm font-semibold text-slate-800">
              Ketersediaan Supir Tangki
            </h3>
          </div>

          <div className="space-y-3.5">
            {drivers.map((drv) => (
              <div 
                key={drv.id} 
                className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between shadow-xs hover:bg-slate-100/50 transition"
              >
                <div className="flex items-center space-x-3">
                  <img 
                    src={drv.avatar} 
                    alt={drv.name} 
                    className="w-10 h-10 object-cover rounded-full border border-slate-200 ring-2 ring-slate-100" 
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">{drv.name}</h5>
                    <span className="text-[10px] text-slate-400 mr-2 font-mono">SIM: {drv.licenseNumber}</span>
                    <span className="text-[10px] text-amber-600 font-extrabold">★ {drv.rating}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end space-y-1.5">
                  <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-extrabold border ${
                    drv.status === 'Tersedia' 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                      : drv.status === 'Bertugas'
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    {drv.status}
                  </span>
                  <button
                    id={`toggle-driver-sched-${drv.id.toLowerCase()}`}
                    onClick={() => onToggleDriverStatus(drv.id)}
                    className="text-[10px] text-blue-600 hover:text-blue-700 font-bold cursor-pointer"
                  >
                    Ubah Shift
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}
