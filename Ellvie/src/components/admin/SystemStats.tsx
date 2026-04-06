import React from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Calendar, FileText, AlertTriangle } from 'lucide-react';
export function SystemStats() {
  const {
    patients,
    doctors,
    appointments,
    medicalRecords
  } = useApp();
  // Calculate stats
  const totalUsers = patients.length + doctors.length;
  const totalAppointments = appointments.length;
  const totalMedicalRecords = medicalRecords.length;
  const highRiskPatients = patients.filter(p => p.isHighRisk).length;
  // Calculate upcoming appointments (next 7 days)
  const today = new Date();
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);
  const upcomingAppointments = appointments.filter(a => {
    const appointmentDate = new Date(a.date);
    return appointmentDate >= today && appointmentDate <= nextWeek;
  }).length;
  // Calculate confirmed vs pending appointments
  const confirmedAppointments = appointments.filter(a => a.confirmed).length;
  const pendingAppointments = appointments.filter(a => !a.confirmed).length;
  // Calculate percentages for chart
  const confirmedPercentage = Math.round(confirmedAppointments / totalAppointments * 100) || 0;
  const pendingPercentage = 100 - confirmedPercentage;
  return <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#1E40AF]">
        Statistiques du système
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-xl p-4 flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-2">
            <Users size={24} className="text-blue-600" />
          </div>
          <span className="text-2xl font-bold text-blue-800">{totalUsers}</span>
          <span className="text-sm text-blue-600">Utilisateurs</span>
        </div>
        <div className="bg-green-50 rounded-xl p-4 flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-2">
            <Calendar size={24} className="text-green-600" />
          </div>
          <span className="text-2xl font-bold text-green-800">
            {totalAppointments}
          </span>
          <span className="text-sm text-green-600">Rendez-vous</span>
        </div>
        <div className="bg-purple-50 rounded-xl p-4 flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-2">
            <FileText size={24} className="text-purple-600" />
          </div>
          <span className="text-2xl font-bold text-purple-800">
            {totalMedicalRecords}
          </span>
          <span className="text-sm text-purple-600">Dossiers médicaux</span>
        </div>
        <div className="bg-red-50 rounded-xl p-4 flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-2">
            <AlertTriangle size={24} className="text-red-600" />
          </div>
          <span className="text-2xl font-bold text-red-800">
            {highRiskPatients}
          </span>
          <span className="text-sm text-red-600">Patients à risque</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-[#1E40AF] mb-4">
            Répartition des utilisateurs
          </h3>
          <div className="flex items-center justify-center h-64">
            <div className="w-full max-w-xs">
              <div className="flex justify-between mb-2">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                  <span className="text-sm text-gray-600">Médecins</span>
                </div>
                <span className="text-sm font-medium">{doctors.length}</span>
              </div>
              <div className="h-4 w-full bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{
                width: `${doctors.length / totalUsers * 100}%`
              }}></div>
              </div>
              <div className="flex justify-between mt-4 mb-2">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                  <span className="text-sm text-gray-600">Patients</span>
                </div>
                <span className="text-sm font-medium">{patients.length}</span>
              </div>
              <div className="h-4 w-full bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-green-500" style={{
                width: `${patients.length / totalUsers * 100}%`
              }}></div>
              </div>
              <div className="flex justify-between mt-4 mb-2">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                  <span className="text-sm text-gray-600">
                    Patients à risque
                  </span>
                </div>
                <span className="text-sm font-medium">{highRiskPatients}</span>
              </div>
              <div className="h-4 w-full bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-red-500" style={{
                width: `${highRiskPatients / totalUsers * 100}%`
              }}></div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-[#1E40AF] mb-4">
            Rendez-vous
          </h3>
          <div className="flex items-center justify-center h-64">
            <div className="w-full max-w-xs">
              <div className="relative pt-1">
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-[#3B82F6]">
                    {upcomingAppointments}
                  </div>
                  <div className="text-sm text-gray-600">
                    Rendez-vous dans les 7 prochains jours
                  </div>
                </div>
                <div className="flex justify-between mb-2">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                    <span className="text-sm text-gray-600">Confirmés</span>
                  </div>
                  <span className="text-sm font-medium">
                    {confirmedAppointments}
                  </span>
                </div>
                <div className="h-4 w-full bg-gray-200 rounded-full">
                  <div className="h-full bg-green-500 rounded-full" style={{
                  width: `${confirmedPercentage}%`
                }}></div>
                </div>
                <div className="flex justify-between mt-4 mb-2">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                    <span className="text-sm text-gray-600">En attente</span>
                  </div>
                  <span className="text-sm font-medium">
                    {pendingAppointments}
                  </span>
                </div>
                <div className="h-4 w-full bg-gray-200 rounded-full">
                  <div className="h-full bg-yellow-500 rounded-full" style={{
                  width: `${pendingPercentage}%`
                }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}