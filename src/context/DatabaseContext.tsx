/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, ReactNode, useRef } from 'react';
import { Submission, Distribution, Driver, Vehicle, SubmissionStatus, DistributionStatus } from '../types';
import { 
  INITIAL_DRIVERS, 
  INITIAL_VEHICLES, 
  INITIAL_SUBMISSIONS, 
  INITIAL_DISTRIBUTIONS 
} from '../data';

interface DatabaseContextType {
  submissions: Submission[];
  distributions: Distribution[];
  drivers: Driver[];
  vehicles: Vehicle[];
  isLiveSyncActive: boolean;
  setIsLiveSyncActive: (active: boolean) => void;
  setSubmissions: React.Dispatch<React.SetStateAction<Submission[]>>;
  setDistributions: React.Dispatch<React.SetStateAction<Distribution[]>>;
  setDrivers: React.Dispatch<React.SetStateAction<Driver[]>>;
  setVehicles: React.Dispatch<React.SetStateAction<Vehicle[]>>;
  addSubmission: (submission: Omit<Submission, 'id' | 'status' | 'timestamp'>) => void;
  reviewSubmission: (
    submissionId: string, 
    status: SubmissionStatus, 
    notes: string, 
    assignedDriverId?: string, 
    assignedVehicleId?: string
  ) => void;
  updateDistributionStatus: (
    distributionId: string, 
    newStatus: DistributionStatus, 
    documentationPhoto?: string
  ) => void;
  simulateLiveEvent: () => void;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export function DatabaseProvider({ children }: { children: ReactNode }) {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [distributions, setDistributions] = useState<Distribution[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLiveSyncActive, setIsLiveSyncActive] = useState<boolean>(true);

  const submissionsRef = useRef<Submission[]>([]);
  const distributionsRef = useRef<Distribution[]>([]);
  const driversRef = useRef<Driver[]>([]);
  const vehiclesRef = useRef<Vehicle[]>([]);

  useEffect(() => {
    submissionsRef.current = submissions;
  }, [submissions]);

  useEffect(() => {
    distributionsRef.current = distributions;
  }, [distributions]);

  useEffect(() => {
    driversRef.current = drivers;
  }, [drivers]);

  useEffect(() => {
    vehiclesRef.current = vehicles;
  }, [vehicles]);

  // Initialize data
  useEffect(() => {
    const savedSubmissions = localStorage.getItem('simpati_submissions');
    const savedDistributions = localStorage.getItem('simpati_distributions');
    const savedDrivers = localStorage.getItem('simpati_drivers');
    const savedVehicles = localStorage.getItem('simpati_vehicles');

    if (savedSubmissions) {
      try { setSubmissions(JSON.parse(savedSubmissions)); } catch (e) { setSubmissions(INITIAL_SUBMISSIONS); }
    } else {
      setSubmissions(INITIAL_SUBMISSIONS);
    }

    if (savedDistributions) {
      try { setDistributions(JSON.parse(savedDistributions)); } catch (e) { setDistributions(INITIAL_DISTRIBUTIONS); }
    } else {
      setDistributions(INITIAL_DISTRIBUTIONS);
    }

    if (savedDrivers) {
      try { setDrivers(JSON.parse(savedDrivers)); } catch (e) { setDrivers(INITIAL_DRIVERS); }
    } else {
      setDrivers(INITIAL_DRIVERS);
    }

    if (savedVehicles) {
      try { setVehicles(JSON.parse(savedVehicles)); } catch (e) { setVehicles(INITIAL_VEHICLES); }
    } else {
      setVehicles(INITIAL_VEHICLES);
    }
  }, []);

  // Save states to local storage and sync
  useEffect(() => {
    if (submissions.length > 0) {
      localStorage.setItem('simpati_submissions', JSON.stringify(submissions));
    }
  }, [submissions]);

  useEffect(() => {
    if (distributions.length > 0) {
      localStorage.setItem('simpati_distributions', JSON.stringify(distributions));
    }
  }, [distributions]);

  useEffect(() => {
    if (drivers.length > 0) {
      localStorage.setItem('simpati_drivers', JSON.stringify(drivers));
    }
  }, [drivers]);

  useEffect(() => {
    if (vehicles.length > 0) {
      localStorage.setItem('simpati_vehicles', JSON.stringify(vehicles));
    }
  }, [vehicles]);

  // Real-time synchronization across multiple browser tabs / sessions
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'simpati_submissions' && e.newValue) {
        try { setSubmissions(JSON.parse(e.newValue)); } catch (err) {}
      }
      if (e.key === 'simpati_distributions' && e.newValue) {
        try { setDistributions(JSON.parse(e.newValue)); } catch (err) {}
      }
      if (e.key === 'simpati_drivers' && e.newValue) {
        try { setDrivers(JSON.parse(e.newValue)); } catch (err) {}
      }
      if (e.key === 'simpati_vehicles' && e.newValue) {
        try { setVehicles(JSON.parse(e.newValue)); } catch (err) {}
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Mutator helper 1: Add new submission
  const addSubmission = (reqData: Omit<Submission, 'id' | 'status' | 'timestamp'>) => {
    const nextIdNum = submissions.length + 1;
    const newId = `SUB-${nextIdNum < 10 ? '00' : nextIdNum < 100 ? '0' : ''}${nextIdNum}`;
    
    const newSubmission: Submission = {
      ...reqData,
      id: newId,
      status: 'Menunggu Validasi',
      timestamp: new Date().toISOString().slice(0, 16).replace('T', ' ')
    };

    setSubmissions(prev => [newSubmission, ...prev]);
  };

  // Mutator helper 2: Review submission
  const reviewSubmission = (
    submissionId: string, 
    status: SubmissionStatus, 
    notes: string, 
    assignedDriverId?: string, 
    assignedVehicleId?: string
  ) => {
    setSubmissions(prev => prev.map(sub => {
      if (sub.id === submissionId) {
        return {
          ...sub,
          status,
          notes,
          assignedDriverId,
          assignedVehicleId
        };
      }
      return sub;
    }));

    if (status === 'Disetujui' && assignedDriverId && assignedVehicleId) {
      const matchSub = submissions.find(s => s.id === submissionId);
      if (matchSub) {
        const dIdNum = distributions.length + 1;
        const distId = `DIST-${dIdNum + 100}`;
        
        const targetDrv = drivers.find(d => d.id === assignedDriverId);
        const targetTrk = vehicles.find(v => v.id === assignedVehicleId);

        const newDistribution: Distribution = {
          id: distId,
          submissionId: submissionId,
          locationName: matchSub.locationName,
          region: matchSub.region,
          waterVolume: matchSub.waterVolume,
          driverId: assignedDriverId,
          driverName: targetDrv ? targetDrv.name : 'Supir Cadangan',
          vehicleId: assignedVehicleId,
          vehiclePlate: targetTrk ? targetTrk.plateNumber : 'B 9000 XX',
          status: 'Persiapan',
          statusHistory: [
            { 
              status: 'Persiapan', 
              timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
              note: notes || 'Tugas distribusi air bersih diinisialisasi oleh Admin BNPB.'
            }
          ],
          initiatedAt: new Date().toISOString().slice(0, 16).replace('T', ' ')
        };

        setDrivers(prev => prev.map(d => {
          if (d.id === assignedDriverId) {
            return { ...d, status: 'Bertugas' };
          }
          return d;
        }));

        setVehicles(prev => prev.map(v => {
          if (v.id === assignedVehicleId) {
            return { ...v, status: 'Beroperasi' };
          }
          return v;
        }));

        setDistributions(prev => [newDistribution, ...prev]);
      }
    }
  };

  // Mutator helper 3: Update distribution status
  const updateDistributionStatus = (
    distributionId: string, 
    newStatus: DistributionStatus, 
    documentationPhoto?: string
  ) => {
    let completedTimestamp: string | undefined = undefined;
    if (newStatus === 'Bantuan Diserahkan') {
      completedTimestamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
    }

    setDistributions(prev => prev.map(dist => {
      if (dist.id === distributionId) {
        const updatedHistory = [...dist.statusHistory, {
          status: newStatus,
          timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
          note: `Transisi status ke ${newStatus}.`
        }];

        return {
          ...dist,
          status: newStatus,
          statusHistory: updatedHistory,
          documentationPhoto: documentationPhoto || dist.documentationPhoto,
          completedAt: completedTimestamp || dist.completedAt
        };
      }
      return dist;
    }));

    if (newStatus === 'Bantuan Diserahkan') {
      const matchDist = distributionsRef.current.find(d => d.id === distributionId);
      if (matchDist) {
        setDrivers(prev => prev.map(d => {
          if (d.id === matchDist.driverId) {
            return { ...d, status: 'Tersedia' };
          }
          return d;
        }));

        setVehicles(prev => prev.map(v => {
          if (v.id === matchDist.vehicleId) {
            return { ...v, status: 'Tersedia' };
          }
          return v;
        }));
      }
    }
  };

  // WebSocket Simulation: Randomly updates tanker statuses to simulate live GPS tracking
  const simulateLiveEvent = () => {
    // 50% chance to update an active distribution status, 50% chance to submit a new request
    const choice = Math.random() > 0.45;
    
    if (choice) {
      // Find an active distribution that is not 'Bantuan Diserahkan'
      const activeDists = distributionsRef.current.filter(d => d.status !== 'Bantuan Diserahkan');
      if (activeDists.length > 0) {
        // Pick random active distribution
        const randomDist = activeDists[Math.floor(Math.random() * activeDists.length)];
        const statuses: DistributionStatus[] = ['Persiapan', 'Dalam Perjalanan', 'Tiba di Lokasi', 'Bantuan Diserahkan'];
        const currentIdx = statuses.indexOf(randomDist.status);
        if (currentIdx < statuses.length - 1) {
          const nextStatus = statuses[currentIdx + 1];
          updateDistributionStatus(randomDist.id, nextStatus);
        }
      }
    } else {
      // Add a simulated new water request submission
      const locations = [
        { name: 'Puskesmas Kebayoran Baru', region: 'Jakarta' },
        { name: 'Posko Pengungsian Ciputat', region: 'Tangerang' },
        { name: 'Dapur Umum Babelan', region: 'Bekasi' },
        { name: 'Masjid Agung Margonda', region: 'Depok' }
      ] as const;
      
      const loc = locations[Math.floor(Math.random() * locations.length)];
      const volume = [3000, 4000, 5000, 6000, 8000][Math.floor(Math.random() * 5)];
      
      const nextIdNum = submissionsRef.current.length + 1;
      const newId = `SUB-${nextIdNum < 10 ? '00' : nextIdNum < 100 ? '0' : ''}${nextIdNum}`;
      
      const newSub: Submission = {
        id: newId,
        authorityName: ['Roni Wijaya', 'Siti Aminah', 'Budi Santoso', 'Lusi Lestari'][Math.floor(Math.random() * 4)],
        contactPhone: '0812' + Math.floor(10000000 + Math.random() * 90000000),
        locationName: loc.name,
        region: loc.region,
        waterVolume: volume,
        desiredDate: new Date().toISOString().slice(0, 10),
        status: 'Menunggu Validasi',
        timestamp: new Date().toISOString().slice(0, 16).replace('T', ' ')
      };

      setSubmissions(prev => [newSub, ...prev]);
    }
  };

  // Background interval simulation if enabled
  useEffect(() => {
    if (!isLiveSyncActive) return;

    // Run simulation tick every 10 seconds automatically for responsive real-time data sync
    const interval = setInterval(() => {
      simulateLiveEvent();
    }, 10000);

    return () => clearInterval(interval);
  }, [isLiveSyncActive]);

  return (
    <DatabaseContext.Provider value={{
      submissions,
      distributions,
      drivers,
      vehicles,
      isLiveSyncActive,
      setIsLiveSyncActive,
      setSubmissions,
      setDistributions,
      setDrivers,
      setVehicles,
      addSubmission,
      reviewSubmission,
      updateDistributionStatus,
      simulateLiveEvent
    }}>
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
}
