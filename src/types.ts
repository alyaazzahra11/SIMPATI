/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'ADMIN_BNPB' | 'SUPIR_TANGKI' | 'OTORITAS_SETEMPAT';

export interface User {
  email: string;
  name: string;
  role: UserRole;
  location?: string; // especially for Local Authority
  driverId?: string; // associated driver ID for Drivers
}

export type SubmissionStatus = 'Menunggu Validasi' | 'Disetujui' | 'Ditolak';

export interface Submission {
  id: string; // e.g., "SUB-041"
  authorityName: string; // authorized contact person card
  contactPhone: string;
  locationName: string; // detailed address
  region: 'Jakarta' | 'Tangerang' | 'Bekasi' | 'Depok';
  waterVolume: number; // in liters
  desiredDate: string; // date string
  status: SubmissionStatus;
  notes?: string;
  assignedDriverId?: string;
  assignedVehicleId?: string;
  timestamp: string; // creation date
}

export type DistributionStatus = 'Persiapan' | 'Dalam Perjalanan' | 'Tiba di Lokasi' | 'Bantuan Diserahkan';

export interface StatusHistoryEntry {
  status: DistributionStatus;
  timestamp: string;
  note?: string;
}

export interface Distribution {
  id: string; // e.g., "DIST-902"
  submissionId: string;
  locationName: string;
  region: 'Jakarta' | 'Tangerang' | 'Bekasi' | 'Depok';
  waterVolume: number;
  driverId: string;
  driverName: string;
  vehicleId: string;
  vehiclePlate: string;
  status: DistributionStatus;
  statusHistory: StatusHistoryEntry[];
  documentationPhoto?: string; // base64 or placeholder URL
  initiatedAt: string;
  completedAt?: string;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  licenseNumber: string;
  rating: number;
  status: 'Tersedia' | 'Bertugas' | 'Istirahat';
}

export interface Vehicle {
  id: string;
  plateNumber: string;
  capacity: number; // in Liters
  status: 'Tersedia' | 'Beroperasi' | 'Dalam Perbaikan';
  type: 'Hino Dutro' | 'Mitsubishi Fuso' | 'Isuzu Elf';
}

export interface MapRegionCenter {
  name: string;
  x: number; // custom SVG map coordinate X
  y: number; // custom SVG map coordinate Y
}
