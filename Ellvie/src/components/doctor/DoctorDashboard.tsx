import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Calendar, AlertTriangle, Activity, Clock, UserCheck, QrCode } from 'lucide-react';
import { PatientCodeAccess } from './PatientCodeAccess';
export function DoctorDashboard() {
  const {
    patients,
    appointments,
    doctorData
  } = useApp();
  const [showPatientCodeAccess, setShowPatientCodeAccess] = useState(false);
  // Filtrer les patients du médecin
  const doctorPatients = patients.filter(p => doctorData?.patients?.includes(p.id));
  // Statistiques
  const totalPatients = doctorPatients.length;
  const highRiskPatients = doctorPatients.filter(p => p.isHighRisk).length;
  const upcomingAppointments = appointments.filter(a => a.doctorId === doctorData?.id && new Date(a.date) >= new Date()).length;
  // Rendez-vous du jour
  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(a => a.doctorId === doctorData?.id && a.date === today);
  // Patientes à surveiller (à risque ou avec rendez-vous récent)
  const patientsToMonitor = doctorPatients.filter(p => p.isHighRisk || appointments.some(a => a.patientId === p.id && new Date(a.date) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000))).slice(0, 5); // Limiter à 5 patientes
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-[#1E40AF]">
          Tableau de bord médical
        </h2>
        <button onClick={() => setShowPatientCodeAccess(true)} className="bg-[#3B82F6] text-white px-3 py-1.5 rounded-lg text-sm flex items-center">
          <QrCode size={16} className="mr-2" />
          Accès par code patient
        </button>
      </div>
      {/* Statistiques */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
              <Users size={20} />
            </div>
            <div>
              <p className="text-sm text-blue-600">Patientes</p>
              <p className="text-2xl font-bold text-blue-800">
                {totalPatients}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-red-50 p-4 rounded-xl border border-red-100">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 mr-3">
              <AlertTriangle size={20} />
            </div>
            <div>
              <p className="text-sm text-red-600">À risque</p>
              <p className="text-2xl font-bold text-red-800">
                {highRiskPatients}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mr-3">
              <Calendar size={20} />
            </div>
            <div>
              <p className="text-sm text-purple-600">Rendez-vous</p>
              <p className="text-2xl font-bold text-purple-800">
                {upcomingAppointments}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-green-50 p-4 rounded-xl border border-green-100">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-3">
              <Activity size={20} />
            </div>
            <div>
              <p className="text-sm text-green-600">Activité</p>
              <p className="text-2xl font-bold text-green-800">
                {todayAppointments.length > 0 ? todayAppointments.length : '-'}
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Rendez-vous du jour */}
      <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-[#1E40AF] flex items-center">
            <Clock size={18} className="mr-2" />
            Rendez-vous aujourd'hui
          </h3>
          <span className="text-sm text-gray-500">
            {new Date().toLocaleDateString('fr-FR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long'
          })}
          </span>
        </div>
        {todayAppointments.length > 0 ? <div className="space-y-3">
            {todayAppointments.map(appointment => {
          const patient = patients.find(p => p.id === appointment.patientId);
          return <div key={appointment.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3 font-bold">
                    {patient?.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{patient?.name}</p>
                    <p className="text-sm text-gray-500">
                      {appointment.title} - {appointment.time}
                    </p>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs ${appointment.type === 'checkup' ? 'bg-green-100 text-green-800' : appointment.type === 'ultrasound' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                    {appointment.type === 'checkup' ? 'Consultation' : appointment.type === 'ultrasound' ? 'Échographie' : appointment.type === 'test' ? 'Analyse' : appointment.type === 'class' ? 'Cours' : 'Autre'}
                  </div>
                </div>;
        })}
          </div> : <div className="text-center py-6 bg-gray-50 rounded-lg">
            <p className="text-gray-500">Aucun rendez-vous aujourd'hui</p>
          </div>}
      </div>
      {/* Patientes à surveiller */}
      <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-[#1E40AF] flex items-center">
            <UserCheck size={18} className="mr-2" />
            Patientes à surveiller
          </h3>
          <button className="text-blue-600 text-sm">Voir toutes</button>
        </div>
        {patientsToMonitor.length > 0 ? <div className="space-y-3">
            {patientsToMonitor.map(patient => <div key={patient.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3 font-bold">
                    {patient.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center">
                      <p className="font-medium">{patient.name}</p>
                      {patient.isHighRisk && <span className="ml-2 bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded-full">
                          À risque
                        </span>}
                    </div>
                    <p className="text-sm text-gray-500">
                      {patient.weeksPregant} semaines •{' '}
                      {patient.dueDate ? `DPA: ${new Date(patient.dueDate).toLocaleDateString('fr-FR')}` : 'Date non définie'}
                    </p>
                  </div>
                  <button className="text-blue-600 text-sm">Détails</button>
                </div>
                {patient.isHighRisk && patient.highRiskFactors && patient.highRiskFactors.length > 0 && <div className="mt-2 pl-13">
                      <div className="text-xs text-gray-500 mb-1">
                        Facteurs de risque:
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {patient.highRiskFactors.map(factor => <span key={factor.id} className={`text-xs px-2 py-0.5 rounded-full ${factor.severity === 'high' ? 'bg-red-100 text-red-800' : factor.severity === 'medium' ? 'bg-orange-100 text-orange-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {factor.name}
                          </span>)}
                      </div>
                    </div>}
              </div>)}
          </div> : <div className="text-center py-6 bg-gray-50 rounded-lg">
            <p className="text-gray-500">
              Aucune patiente à surveiller actuellement
            </p>
          </div>}
      </div>
      {showPatientCodeAccess && <PatientCodeAccess onClose={() => setShowPatientCodeAccess(false)} />}
    </div>;
}