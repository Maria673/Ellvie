import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PatientList } from '../components/admin/PatientList';
import { AppointmentList } from '../components/admin/AppointmentList';
import { MedicalRecordList } from '../components/admin/MedicalRecordList';
import { HighRiskFactors } from '../components/HighRiskFactors';
import { AudioPlayer } from '../components/AudioPlayer';
import { ArrowLeft, Users, Calendar, FileText, Activity, Plus } from 'lucide-react';
import { DoctorDashboard } from '../components/doctor/DoctorDashboard';
import { PatientMonitoring } from '../components/doctor/PatientMonitoring';
import { DoctorCalendar } from '../components/doctor/DoctorCalendar';
import { TreatmentPlanForm } from '../components/doctor/TreatmentPlanForm';
import { QuickDataEntry } from '../components/doctor/QuickDataEntry';
export function Admin() {
  const navigate = useNavigate();
  const {
    doctorData,
    patientData,
    switchToDoctor
  } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showTreatmentPlanForm, setShowTreatmentPlanForm] = useState(false);
  const [showQuickDataEntry, setShowQuickDataEntry] = useState(false);
  // Handle switching back to doctor view
  const handleBackToDoctor = () => {
    if (doctorData) {
      switchToDoctor(doctorData.id);
    }
  };
  const handleSaveTreatmentPlan = (plan: any) => {
    // Dans une application réelle, cela enverrait le plan à une API
    console.log('Treatment plan saved:', plan);
  };
  // If viewing a specific patient
  if (patientData) {
    return <div className="px-4 pt-2 pb-6">
        <div className="flex items-center mb-6 mt-2">
          <button onClick={handleBackToDoctor} className="mr-3 bg-gray-100 p-2 rounded-full" aria-label="Retour">
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold text-[#1E40AF]">
            Dossier: {patientData.name}
          </h1>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-[#1E40AF]">
              Informations patient
            </h2>
            <div className="flex space-x-2">
              <button onClick={() => setShowQuickDataEntry(true)} className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm flex items-center">
                <Plus size={16} className="mr-1" />
                Saisie rapide
              </button>
              <button onClick={() => setShowTreatmentPlanForm(true)} className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm">
                Créer un plan de suivi
              </button>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <div className="text-gray-500">Semaines de grossesse</div>
              <div className="font-medium">
                {patientData.weeksPregant} semaines
              </div>
            </div>
            <div className="flex justify-between">
              <div className="text-gray-500">Date d'accouchement prévue</div>
              <div className="font-medium">
                {patientData.dueDate ? new Date(patientData.dueDate).toLocaleDateString('fr-FR') : 'Non définie'}
              </div>
            </div>
            <div className="flex justify-between">
              <div className="text-gray-500">Groupe sanguin</div>
              <div className="font-medium">
                {patientData.bloodType || 'Non renseigné'}
              </div>
            </div>
            <div className="flex justify-between">
              <div className="text-gray-500">Poids actuel</div>
              <div className="font-medium">{patientData.weight} kg</div>
            </div>
            <div className="flex justify-between">
              <div className="text-gray-500">Taille</div>
              <div className="font-medium">{patientData.height} cm</div>
            </div>
            <div className="flex justify-between">
              <div className="text-gray-500">Statut</div>
              <div className={`font-medium ${patientData.isHighRisk ? 'text-red-600' : 'text-green-600'}`}>
                {patientData.isHighRisk ? 'Grossesse à risque' : 'Grossesse normale'}
              </div>
            </div>
          </div>
        </div>
        <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-11.mp3" title="Écouter le résumé du dossier patient" />
        {patientData.isHighRisk && <div className="mb-6">
            <HighRiskFactors />
            <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-12.mp3" title="Écouter les détails sur les facteurs de risque" />
          </div>}
        <div className="mb-6">
          <AppointmentList />
          <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-13.mp3" title="Écouter les informations sur les rendez-vous" />
        </div>
        <div>
          <MedicalRecordList patientId={patientData.id} />
          <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-14.mp3" title="Écouter l'historique médical" />
        </div>
        {showTreatmentPlanForm && <TreatmentPlanForm patientId={patientData.id} onClose={() => setShowTreatmentPlanForm(false)} onSave={handleSaveTreatmentPlan} />}
        {showQuickDataEntry && <QuickDataEntry patientId={patientData.id} onClose={() => setShowQuickDataEntry(false)} />}
      </div>;
  }
  // Doctor dashboard view
  return <div className="px-4 pt-2 pb-6">
      <h1 className="text-2xl font-bold text-[#1E40AF] mb-6 mt-2">
        Tableau de bord médical
      </h1>
      <div className="bg-white rounded-2xl p-4 shadow-sm mb-6 flex items-center">
        <div className="w-12 h-12 rounded-full bg-[#DBEAFE] flex items-center justify-center text-[#3B82F6] font-bold mr-3">
          {doctorData?.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <h2 className="font-semibold">{doctorData?.name}</h2>
          <p className="text-gray-500 text-sm">{doctorData?.specialty}</p>
        </div>
      </div>
      <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-15.mp3" title="Écouter les instructions pour le tableau de bord médical" />
      <div className="flex border-b mb-6 overflow-x-auto">
        <button className={`py-2 px-4 font-medium flex items-center ${activeTab === 'dashboard' ? 'text-[#3B82F6] border-b-2 border-[#3B82F6]' : 'text-gray-500'}`} onClick={() => setActiveTab('dashboard')}>
          <Activity size={18} className="mr-2" />
          Tableau de bord
        </button>
        <button className={`py-2 px-4 font-medium flex items-center ${activeTab === 'patients' ? 'text-[#3B82F6] border-b-2 border-[#3B82F6]' : 'text-gray-500'}`} onClick={() => setActiveTab('patients')}>
          <Users size={18} className="mr-2" />
          Patientes
        </button>
        <button className={`py-2 px-4 font-medium flex items-center ${activeTab === 'calendar' ? 'text-[#3B82F6] border-b-2 border-[#3B82F6]' : 'text-gray-500'}`} onClick={() => setActiveTab('calendar')}>
          <Calendar size={18} className="mr-2" />
          Calendrier
        </button>
        <button className={`py-2 px-4 font-medium flex items-center ${activeTab === 'appointments' ? 'text-[#3B82F6] border-b-2 border-[#3B82F6]' : 'text-gray-500'}`} onClick={() => setActiveTab('appointments')}>
          <FileText size={18} className="mr-2" />
          Rendez-vous
        </button>
      </div>
      {activeTab === 'dashboard' && <>
          <DoctorDashboard />
          <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-16.mp3" title="Écouter les informations sur votre tableau de bord" />
        </>}
      {activeTab === 'patients' && <>
          <PatientMonitoring />
          <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-16.mp3" title="Écouter les informations sur vos patientes" />
        </>}
      {activeTab === 'calendar' && <>
          <DoctorCalendar />
          <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-17.mp3" title="Écouter les informations sur votre calendrier" />
        </>}
      {activeTab === 'appointments' && <>
          <AppointmentList />
          <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-17.mp3" title="Écouter les informations sur les rendez-vous à venir" />
        </>}
    </div>;
}