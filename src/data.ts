/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Submission, Distribution, Driver, Vehicle, DistributionStatus } from './types';

export const INITIAL_DRIVERS: Driver[] = [
  { id: 'DRV-001', name: 'Agus Santoso', phone: '0812-3456-7890', licenseNumber: 'A-2931-SIM', rating: 4.8, status: 'Bertugas', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' },
  { id: 'DRV-002', name: 'Bambang Wijaya', phone: '0813-8822-1144', licenseNumber: 'A-1082-SIM', rating: 4.9, status: 'Bertugas', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },
  { id: 'DRV-003', name: 'Dedi Setiadi', phone: '0811-9988-7766', licenseNumber: 'A-8472-SIM', rating: 4.7, status: 'Tersedia', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },
  { id: 'DRV-004', name: 'Eko Prasetyo', phone: '0812-1111-2222', licenseNumber: 'A-5544-SIM', rating: 4.5, status: 'Bertugas', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80' },
  { id: 'DRV-005', name: 'Feri Irawan', phone: '0813-4455-6677', licenseNumber: 'A-6712-SIM', rating: 4.6, status: 'Istirahat', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80' },
  { id: 'DRV-006', name: 'Hendra Gunawan', phone: '0812-7777-8888', licenseNumber: 'A-9012-SIM', rating: 4.9, status: 'Bertugas', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80' },
  { id: 'DRV-007', name: 'Iwan Ridwan', phone: '0813-1415-1617', licenseNumber: 'A-4431-SIM', rating: 4.7, status: 'Bertugas', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&auto=format&fit=crop&q=80' },
  { id: 'DRV-008', name: 'Joni Iskandar', phone: '0812-9876-5432', licenseNumber: 'A-1223-SIM', rating: 4.8, status: 'Bertugas', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80' },
];

export const INITIAL_VEHICLES: Vehicle[] = [
  { id: 'TRK-001', plateNumber: 'B 9102 TN', capacity: 5000, status: 'Beroperasi', type: 'Hino Dutro' },
  { id: 'TRK-002', plateNumber: 'B 9553 SX', capacity: 8000, status: 'Beroperasi', type: 'Mitsubishi Fuso' },
  { id: 'TRK-003', plateNumber: 'B 9214 UI', capacity: 5000, status: 'Tersedia', type: 'Isuzu Elf' },
  { id: 'TRK-004', plateNumber: 'B 9381 WA', capacity: 8000, status: 'Beroperasi', type: 'Mitsubishi Fuso' },
  { id: 'TRK-005', plateNumber: 'B 9444 KP', capacity: 5000, status: 'Dalam Perbaikan', type: 'Hino Dutro' },
  { id: 'TRK-006', plateNumber: 'B 9042 AB', capacity: 8000, status: 'Beroperasi', type: 'Mitsubishi Fuso' },
  { id: 'TRK-007', plateNumber: 'B 9762 YT', capacity: 5000, status: 'Beroperasi', type: 'Isuzu Elf' },
  { id: 'TRK-008', plateNumber: 'B 9115 TR', capacity: 8000, status: 'Beroperasi', type: 'Hino Dutro' },
];

export const INITIAL_SUBMISSIONS: Submission[] = [
  // 5 Pending verification: "Permohonan Menunggu Validasi"
  {
    id: 'SUB-001',
    authorityName: 'Sudin Sosial Jakarta Selatan',
    contactPhone: '0812-9900-1122',
    locationName: 'Kelurahan Pasar Minggu, RT 05/RW 03, Jakarta Selatan',
    region: 'Jakarta',
    waterVolume: 5000,
    desiredDate: '2026-06-15',
    status: 'Menunggu Validasi',
    timestamp: '2026-06-14 09:30'
  },
  {
    id: 'SUB-002',
    authorityName: 'BPBD Kota Tangerang',
    contactPhone: '0813-7722-6611',
    locationName: 'Kecamatan Periuk, Kelurahan Gebang Raya, Tangerang',
    region: 'Tangerang',
    waterVolume: 8000,
    desiredDate: '2026-06-15',
    status: 'Menunggu Validasi',
    timestamp: '2026-06-14 11:15'
  },
  {
    id: 'SUB-003',
    authorityName: 'Lurah Kranji, Bekasi Barat',
    contactPhone: '0811-4433-2211',
    locationName: 'Kelurahan Kranji, RT 02/RW 11, Bekasi',
    region: 'Bekasi',
    waterVolume: 5000,
    desiredDate: '2026-06-16',
    status: 'Menunggu Validasi',
    timestamp: '2026-06-14 14:00'
  },
  {
    id: 'SUB-004',
    authorityName: 'Otoritas Sawangan Depok',
    contactPhone: '0812-7744-8899',
    locationName: 'Jalan Raya Sawangan, RT 04/RW 01, Pancoran Mas, Depok',
    region: 'Depok',
    waterVolume: 5000,
    desiredDate: '2026-06-15',
    status: 'Menunggu Validasi',
    timestamp: '2026-06-14 15:45'
  },
  {
    id: 'SUB-005',
    authorityName: 'BPBD Kabupaten Bekasi',
    contactPhone: '0821-4455-9090',
    locationName: 'Desa Bojongmangu, RT 08/RW 04, Bekasi',
    region: 'Bekasi',
    waterVolume: 8000,
    desiredDate: '2026-06-16',
    status: 'Menunggu Validasi',
    timestamp: '2026-06-14 17:30'
  },

  // Approved submissions which became distributions
  {
    id: 'SUB-101',
    authorityName: 'Sudin Damkar Jakarta Timur',
    contactPhone: '0812-2233-4455',
    locationName: 'Kelurahan Kampung Melayu, Balai Warga RW 07, Jakarta East',
    region: 'Jakarta',
    waterVolume: 5000,
    desiredDate: '2026-06-15',
    status: 'Disetujui',
    assignedDriverId: 'DRV-001',
    assignedVehicleId: 'TRK-001',
    timestamp: '2026-06-13 08:00'
  },
  {
    id: 'SUB-102',
    authorityName: 'Lurah Margonda Depok',
    contactPhone: '0811-5500-1122',
    locationName: 'Kemiri Muka, RT 03/RW 15, Beji, Depok',
    region: 'Depok',
    waterVolume: 5000,
    desiredDate: '2026-06-15',
    status: 'Disetujui',
    assignedDriverId: 'DRV-002',
    assignedVehicleId: 'TRK-002',
    timestamp: '2026-06-13 09:30'
  }
];

export const INITIAL_DISTRIBUTIONS: Distribution[] = [
  // Total 12 active distributions today (including 8 'Dalam Perjalanan', some 'Persiapan', some 'Tiba di Lokasi')
  // We need 8 with status 'Dalam Perjalanan':
  {
    id: 'DIST-101',
    submissionId: 'SUB-101',
    locationName: 'Kampung Melayu, RW 07, Jakarta Timur',
    region: 'Jakarta',
    waterVolume: 5000,
    driverId: 'DRV-001',
    driverName: 'Agus Santoso',
    vehicleId: 'TRK-001',
    vehiclePlate: 'B 9102 TN',
    status: 'Dalam Perjalanan',
    statusHistory: [
      { status: 'Persiapan', timestamp: '2026-06-15 08:00' },
      { status: 'Dalam Perjalanan', timestamp: '2026-06-15 08:35' }
    ],
    initiatedAt: '2026-06-15 08:00'
  },
  {
    id: 'DIST-102',
    submissionId: 'SUB-102',
    locationName: 'Kemiri Muka, RT 03/RW 15, Depok',
    region: 'Depok',
    waterVolume: 5000,
    driverId: 'DRV-002',
    driverName: 'Bambang Wijaya',
    vehicleId: 'TRK-002',
    vehiclePlate: 'B 9553 SX',
    status: 'Dalam Perjalanan',
    statusHistory: [
      { status: 'Persiapan', timestamp: '2026-06-15 08:15' },
      { status: 'Dalam Perjalanan', timestamp: '2026-06-15 09:00' }
    ],
    initiatedAt: '2026-06-15 08:15'
  },
  {
    id: 'DIST-103',
    submissionId: 'SUB-EXT-03',
    locationName: 'Kelurahan Jatiasih, RW 04, Bekasi',
    region: 'Bekasi',
    waterVolume: 8000,
    driverId: 'DRV-004',
    driverName: 'Eko Prasetyo',
    vehicleId: 'TRK-004',
    vehiclePlate: 'B 9381 WA',
    status: 'Dalam Perjalanan',
    statusHistory: [
      { status: 'Persiapan', timestamp: '2026-06-15 08:30' },
      { status: 'Dalam Perjalanan', timestamp: '2026-06-15 09:12' }
    ],
    initiatedAt: '2026-06-15 08:30'
  },
  {
    id: 'DIST-104',
    submissionId: 'SUB-EXT-04',
    locationName: 'Ciledug Indah, Blok C5, Tangerang',
    region: 'Tangerang',
    waterVolume: 5000,
    driverId: 'DRV-006',
    driverName: 'Hendra Gunawan',
    vehicleId: 'TRK-006',
    vehiclePlate: 'B 9042 AB',
    status: 'Dalam Perjalanan',
    statusHistory: [
      { status: 'Persiapan', timestamp: '2026-06-15 08:45' },
      { status: 'Dalam Perjalanan', timestamp: '2026-06-15 09:20' }
    ],
    initiatedAt: '2026-06-15 08:45'
  },
  {
    id: 'DIST-105',
    submissionId: 'SUB-EXT-05',
    locationName: 'Penjaringan, RT 11/RW 04, Jakarta Utara',
    region: 'Jakarta',
    waterVolume: 8000,
    driverId: 'DRV-007',
    driverName: 'Iwan Ridwan',
    vehicleId: 'TRK-007',
    vehiclePlate: 'B 9762 YT',
    status: 'Dalam Perjalanan',
    statusHistory: [
      { status: 'Persiapan', timestamp: '2026-06-15 09:00' },
      { status: 'Dalam Perjalanan', timestamp: '2026-06-15 09:40' }
    ],
    initiatedAt: '2026-06-15 09:00'
  },
  {
    id: 'DIST-106',
    submissionId: 'SUB-EXT-06',
    locationName: 'Kedaung, RT 01/RW 07, Pamulang, Tangerang Selatan',
    region: 'Tangerang',
    waterVolume: 5000,
    driverId: 'DRV-008',
    driverName: 'Joni Iskandar',
    vehicleId: 'TRK-008',
    vehiclePlate: 'B 9115 TR',
    status: 'Dalam Perjalanan',
    statusHistory: [
      { status: 'Persiapan', timestamp: '2026-06-15 09:10' },
      { status: 'Dalam Perjalanan', timestamp: '2026-06-15 09:45' }
    ],
    initiatedAt: '2026-06-15 09:10'
  },
  // Active distributions with other statuses to reach 12 active ones:
  // Status 'Persiapan' (2 positions)
  {
    id: 'DIST-107',
    submissionId: 'SUB-EXT-07',
    locationName: 'Cimone Jaya, RT 02/RW 04, Tangerang',
    region: 'Tangerang',
    waterVolume: 5000,
    driverId: 'DRV-003',
    driverName: 'Dedi Setiadi',
    vehicleId: 'TRK-003',
    vehiclePlate: 'B 9214 UI',
    status: 'Persiapan',
    statusHistory: [
      { status: 'Persiapan', timestamp: '2026-06-15 10:00' }
    ],
    initiatedAt: '2026-06-15 10:00'
  },
  {
    id: 'DIST-108',
    submissionId: 'SUB-EXT-08',
    locationName: 'Kelurahan Rawamangun, Jatinegara, Jakarta Timur',
    region: 'Jakarta',
    waterVolume: 8000,
    driverId: 'DRV-005',
    driverName: 'Feri Irawan',
    vehicleId: 'TRK-005',
    vehiclePlate: 'B 9444 KP',
    status: 'Persiapan',
    statusHistory: [
      { status: 'Persiapan', timestamp: '2026-06-15 10:15' }
    ],
    initiatedAt: '2026-06-15 10:15'
  },
  // Status 'Tiba di Lokasi' (2 positions)
  {
    id: 'DIST-109',
    submissionId: 'SUB-EXT-09',
    locationName: 'Beji Timur, RT 05/RW 02, Depok',
    region: 'Depok',
    waterVolume: 5000,
    driverId: 'DRV-001',
    driverName: 'Agus Santoso',
    vehicleId: 'TRK-001',
    vehiclePlate: 'B 9102 TN',
    status: 'Tiba di Lokasi',
    statusHistory: [
      { status: 'Persiapan', timestamp: '2026-06-15 07:00' },
      { status: 'Dalam Perjalanan', timestamp: '2026-06-15 07:45' },
      { status: 'Tiba di Lokasi', timestamp: '2026-06-15 08:30' }
    ],
    initiatedAt: '2026-06-15 07:00'
  },
  {
    id: 'DIST-110',
    submissionId: 'SUB-EXT-10',
    locationName: 'Pondok Gede, RT 01/RW 03, Bekasi',
    region: 'Bekasi',
    waterVolume: 8000,
    driverId: 'DRV-002',
    driverName: 'Bambang Wijaya',
    vehicleId: 'TRK-002',
    vehiclePlate: 'B 9553 SX',
    status: 'Tiba di Lokasi',
    statusHistory: [
      { status: 'Persiapan', timestamp: '2026-06-15 07:15' },
      { status: 'Dalam Perjalanan', timestamp: '2026-06-15 07:55' },
      { status: 'Tiba di Lokasi', timestamp: '2026-06-15 08:45' }
    ],
    initiatedAt: '2026-06-15 07:15'
  },
  // Additional 2 in 'Dalam Perjalanan' to make exactly 8 "Tangki dalam Perjalanan"
  {
    id: 'DIST-111',
    submissionId: 'SUB-EXT-11',
    locationName: 'Kelurahan Cililitan, RT 04/RW 06, Jakarta Timur',
    region: 'Jakarta',
    waterVolume: 5000,
    driverId: 'DRV-003',
    driverName: 'Dedi Setiadi',
    vehicleId: 'TRK-003',
    vehiclePlate: 'B 9214 UI',
    status: 'Dalam Perjalanan',
    statusHistory: [
      { status: 'Persiapan', timestamp: '2026-06-15 09:30' },
      { status: 'Dalam Perjalanan', timestamp: '2026-06-15 10:05' }
    ],
    initiatedAt: '2026-06-15 09:30'
  },
  {
    id: 'DIST-112',
    submissionId: 'SUB-EXT-12',
    locationName: 'Kecamatan Neglasari, Kelurahan Selapajang Jaya, Tangerang',
    region: 'Tangerang',
    waterVolume: 8000,
    driverId: 'DRV-005',
    driverName: 'Feri Irawan',
    vehicleId: 'TRK-005',
    vehiclePlate: 'B 9444 KP',
    status: 'Dalam Perjalanan',
    statusHistory: [
      { status: 'Persiapan', timestamp: '2026-06-15 09:45' },
      { status: 'Dalam Perjalanan', timestamp: '2026-06-15 10:20' }
    ],
    initiatedAt: '2026-06-15 09:45'
  },

  // 16 Completed distributions: 'Bantuan Selesai Diserahkan'
  ...Array.from({ length: 16 }).map((_, index) => {
    const idNum = 201 + index;
    const regions: ('Jakarta' | 'Tangerang' | 'Bekasi' | 'Depok')[] = ['Jakarta', 'Tangerang', 'Bekasi', 'Depok'];
    const selectedRegion = regions[index % 4];
    const drivers = ['Agus Santoso', 'Bambang Wijaya', 'Dedi Setiadi', 'Eko Prasetyo', 'Feri Irawan', 'Hendra Gunawan', 'Iwan Ridwan', 'Joni Iskandar'];
    const driver = drivers[index % drivers.length];
    
    let locations = '';
    if (selectedRegion === 'Jakarta') {
      locations = `Pluit, RT 02/RW 03, Penjaringan, Jakarta Utara`;
    } else if (selectedRegion === 'Tangerang') {
      locations = `Batuceper, Kelurahan Poris Jaya, RT 04/RW 02, Tangerang`;
    } else if (selectedRegion === 'Bekasi') {
      locations = `Kranji, RT 09/RW 08, Bekasi Barat`;
    } else {
      locations = `Cinere, Kelurahan Gandul, RT 01/RW 05, Depok`;
    }

    const volumes = [5000, 8000];
    const capacity = volumes[index % 2];

    return {
      id: `DIST-${idNum}`,
      submissionId: `SUB-PAST-${idNum}`,
      locationName: locations,
      region: selectedRegion,
      waterVolume: capacity,
      driverId: `DRV-00${(index % 8) + 1}`,
      driverName: driver,
      vehicleId: `TRK-00${(index % 8) + 1}`,
      vehiclePlate: `B 9${101 + index} AA`,
      status: 'Bantuan Diserahkan' as DistributionStatus,
      statusHistory: [
        { status: 'Persiapan' as const, timestamp: '2026-06-14 08:00' },
        { status: 'Dalam Perjalanan' as const, timestamp: '2026-06-14 08:45' },
        { status: 'Tiba di Lokasi' as const, timestamp: '2026-06-14 09:30' },
        { status: 'Bantuan Diserahkan' as const, timestamp: '2026-06-14 10:15' }
      ],
      initiatedAt: '2026-06-14 08:00',
      completedAt: '2026-06-14 10:15',
      documentationPhoto: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&auto=format&fit=crop&q=80' // Realistic proof
    };
  })
];

export const MAP_PIN_LOCATIONS = [
  // Active/recent delivery points mapped to SVG coordinates
  { id: 'DIST-101', name: 'Kampung Melayu, Jakarta', x: 450, y: 220, region: 'Jakarta', status: 'Dalam Perjalanan' },
  { id: 'DIST-102', name: 'Kemiri Muka, Depok', x: 420, y: 440, region: 'Depok', status: 'Dalam Perjalanan' },
  { id: 'DIST-103', name: 'Kelurahan Jatiasih, Bekasi', x: 620, y: 310, region: 'Bekasi', status: 'Dalam Perjalanan' },
  { id: 'DIST-104', name: 'Ciledug Indah, Tangerang', x: 230, y: 290, region: 'Tangerang', status: 'Dalam Perjalanan' },
  { id: 'DIST-105', name: 'Penjaringan, Jakarta', x: 410, y: 110, region: 'Jakarta', status: 'Dalam Perjalanan' },
  { id: 'DIST-106', name: 'Kedaung, Pamulang', x: 240, y: 410, region: 'Tangerang', status: 'Dalam Perjalanan' },
  { id: 'DIST-107', name: 'Cimone Jaya, Tangerang', x: 180, y: 240, region: 'Tangerang', status: 'Persiapan' },
  { id: 'DIST-108', name: 'Rawamangun, Jakarta Kel.', x: 490, y: 170, region: 'Jakarta', status: 'Persiapan' },
  { id: 'DIST-109', name: 'Beji Timur, Depok', x: 430, y: 410, region: 'Depok', status: 'Tiba di Lokasi' },
  { id: 'DIST-110', name: 'Pondok Gede, Bekasi', x: 560, y: 280, region: 'Bekasi', status: 'Tiba di Lokasi' },
  { id: 'DIST-111', name: 'Cililitan, Jakarta', x: 470, y: 250, region: 'Jakarta', status: 'Dalam Perjalanan' },
  { id: 'DIST-112', name: 'Selapajang Jaya, Tangerang', x: 153, y: 190, region: 'Tangerang', status: 'Dalam Perjalanan' },
];
