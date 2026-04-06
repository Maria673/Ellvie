import React from 'react';
import { useApp } from '../context/AppContext';
import { AlertTriangle, Heart, Activity, Droplet, Scale } from 'lucide-react';
export function PregnancyTracker() {
  const {
    patientData
  } = useApp();
  // Calculate pregnancy progress
  const progress = patientData?.weeksPregant || 24;
  const totalWeeks = 40;
  const progressPercentage = progress / totalWeeks * 100;
  // Données des constantes médicales importantes (simulées)
  const medicalConstants = {
    bloodPressure: patientData?.bloodPressure || '120/80',
    heartRate: patientData?.heartRate || '85',
    glycemia: patientData?.glycemia || '0.92',
    weight: patientData?.weight || '68'
  };
  return <div className="bg-[#EFF6FF] rounded-3xl p-6 shadow-md relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-[#BFDBFE]/30 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-16 h-16 bg-[#BFDBFE]/30 rounded-full translate-y-1/2 -translate-x-1/2"></div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-[#1E40AF]">Votre grossesse</h2>
        <div className="bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-[#1E40AF] font-bold text-xl animate-pulse">
            {progress} semaines
          </span>
        </div>
      </div>
      {/* Jauge de progression simplifiée */}
      <div className="relative h-6 bg-white/50 rounded-full overflow-hidden mb-4">
        <div className="absolute top-0 left-0 h-full bg-[#3B82F6] rounded-full" style={{
        width: `${progressPercentage}%`
      }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-medium text-white drop-shadow-sm">
            {Math.round(progressPercentage)}% de votre grossesse
          </span>
        </div>
      </div>
      {/* Constantes médicales importantes */}
      <div className="mt-4 grid grid-cols-2 gap-3 bg-white/50 backdrop-blur-sm p-3 rounded-2xl">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-[#93C5FD] flex items-center justify-center">
            <Heart size={18} className="text-[#1E40AF]" />
          </div>
          <div className="ml-3">
            <p className="text-[#1E40AF]/70 text-xs">Tension artérielle</p>
            <p className="text-[#1E40AF] font-bold">
              {medicalConstants.bloodPressure} mmHg
            </p>
          </div>
        </div>
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-[#93C5FD] flex items-center justify-center">
            <Activity size={18} className="text-[#1E40AF]" />
          </div>
          <div className="ml-3">
            <p className="text-[#1E40AF]/70 text-xs">Fréquence cardiaque</p>
            <p className="text-[#1E40AF] font-bold">
              {medicalConstants.heartRate} bpm
            </p>
          </div>
        </div>
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-[#93C5FD] flex items-center justify-center">
            <Droplet size={18} className="text-[#1E40AF]" />
          </div>
          <div className="ml-3">
            <p className="text-[#1E40AF]/70 text-xs">Glycémie</p>
            <p className="text-[#1E40AF] font-bold">
              {medicalConstants.glycemia} g/L
            </p>
          </div>
        </div>
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-[#93C5FD] flex items-center justify-center">
            <Scale size={18} className="text-[#1E40AF]" />
          </div>
          <div className="ml-3">
            <p className="text-[#1E40AF]/70 text-xs">Poids actuel</p>
            <p className="text-[#1E40AF] font-bold">
              {medicalConstants.weight} kg
            </p>
          </div>
        </div>
      </div>
      {patientData?.isHighRisk && <div className="mt-4 bg-red-100 p-3 rounded-2xl border border-red-300">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white mr-2">
              <AlertTriangle size={16} />
            </div>
            <div>
              <p className="text-red-700 font-medium">Grossesse à risque</p>
              <p className="text-red-600 text-sm">
                Suivi médical renforcé nécessaire
              </p>
            </div>
          </div>
        </div>}
    </div>;
}