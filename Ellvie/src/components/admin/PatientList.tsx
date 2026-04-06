import React from 'react';
import { useApp } from '../../context/AppContext';
import { Patient } from '../../utils/localStorage';
export function PatientList() {
  const {
    patients,
    switchToPatient
  } = useApp();
  const viewPatient = (patientId: string) => {
    switchToPatient(patientId);
  };
  return <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h2 className="text-xl font-semibold text-[#1E40AF] mb-4">
        Mes patientes
      </h2>
      {patients.length === 0 ? <div className="text-center py-4 text-gray-500">Aucune patiente</div> : <div className="space-y-3">
          {patients.map((patient: Patient) => <div key={patient.id} className="bg-gray-50 rounded-xl p-4 flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => viewPatient(patient.id)}>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-[#DBEAFE] flex items-center justify-center text-[#3B82F6] font-bold">
                  {patient.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="ml-3">
                  <h3 className="font-medium">{patient.name}</h3>
                  <p className="text-sm text-gray-500">
                    {patient.weeksPregant} semaines •{' '}
                    {patient.isHighRisk ? '⚠️ À risque' : 'Normal'}
                  </p>
                </div>
              </div>
              <div className="text-[#3B82F6]">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>)}
        </div>}
    </div>;
}