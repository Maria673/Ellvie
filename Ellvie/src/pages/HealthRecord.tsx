import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PatientSearch } from '../components/admin/PatientSearch';
import { VaccinationRecord } from '../components/admin/VaccinationRecord';
import { GrowthRecord } from '../components/admin/GrowthRecord';
import { ArrowLeft, User, BookOpen, Activity, Shield, X, Plus } from 'lucide-react';
import { AudioPlayer } from '../components/AudioPlayer';
export function HealthRecord() {
  const navigate = useNavigate();
  const {
    currentUser,
    switchToDoctor,
    getPatientById
  } = useApp();
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('info');
  const selectedPatient = selectedPatientId ? getPatientById(selectedPatientId) : null;
  const handleBackToDoctor = () => {
    // Si l'utilisateur actuel est le superadmin, rester sur l'ID '3'
    // Sinon, revenir au médecin régulier (ID '2')
    const doctorId = currentUser?.id === '3' ? '3' : '2';
    switchToDoctor(doctorId);
    navigate('/admin');
  };
  const handlePatientSelect = (patientId: string) => {
    setSelectedPatientId(patientId);
    setActiveTab('info');
  };
  const handleClosePatient = () => {
    setSelectedPatientId(null);
  };
  return <div className="px-4 pt-2 pb-6">
      <div className="flex items-center justify-between mb-6 mt-2">
        <div className="flex items-center">
          <button onClick={handleBackToDoctor} className="mr-3 bg-gray-100 p-2 rounded-full" aria-label="Retour">
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold text-[#1E40AF]">
            Carnet de santé numérique
          </h1>
        </div>
        {selectedPatient && <button onClick={handleClosePatient} className="bg-gray-100 p-2 rounded-full" aria-label="Fermer le dossier">
            <X size={20} className="text-gray-600" />
          </button>}
      </div>
      {!selectedPatient ? <>
          <PatientSearch onPatientSelect={handlePatientSelect} />
          <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
            <h2 className="text-lg font-semibold text-[#1E40AF] mb-4">
              Carnet de santé numérique
            </h2>
            <p className="text-gray-600 mb-4">
              Le carnet de santé numérique permet de suivre les informations
              médicales importantes des femmes enceintes et des enfants jusqu'à
              8 ans.
            </p>
            <div className="space-y-3">
              <div className="bg-blue-50 p-4 rounded-xl">
                <h3 className="font-medium text-blue-800 mb-2">
                  Pour les femmes enceintes
                </h3>
                <ul className="list-disc list-inside text-blue-700 space-y-1">
                  <li>Suivi de grossesse</li>
                  <li>Examens prénataux</li>
                  <li>Suivi de poids</li>
                  <li>Facteurs de risque</li>
                </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-xl">
                <h3 className="font-medium text-green-800 mb-2">
                  Pour les enfants (0-8 ans)
                </h3>
                <ul className="list-disc list-inside text-green-700 space-y-1">
                  <li>Vaccinations</li>
                  <li>Courbe de croissance</li>
                  <li>Développement</li>
                  <li>Visites médicales</li>
                </ul>
              </div>
            </div>
          </div>
          <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-18.mp3" title="Écouter les instructions pour le carnet de santé" />
        </> : <>
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-6 flex items-center">
            <div className="w-12 h-12 rounded-full bg-[#DBEAFE] flex items-center justify-center text-[#3B82F6] font-bold mr-3">
              {selectedPatient.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1">
              <h2 className="font-semibold">{selectedPatient.name}</h2>
              <p className="text-gray-500 text-sm">
                {selectedPatient.weeksPregant ? `${selectedPatient.weeksPregant} semaines de grossesse` : 'Dossier patient'}
                {selectedPatient.isHighRisk && ' • ⚠️ Grossesse à risque'}
              </p>
            </div>
            <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              ID: {selectedPatient.id}
            </div>
          </div>
          <div className="flex border-b mb-6 overflow-x-auto">
            <button className={`py-2 px-4 font-medium flex items-center whitespace-nowrap ${activeTab === 'info' ? 'text-[#3B82F6] border-b-2 border-[#3B82F6]' : 'text-gray-500'}`} onClick={() => setActiveTab('info')}>
              <User size={18} className="mr-1" /> Informations
            </button>
            <button className={`py-2 px-4 font-medium flex items-center whitespace-nowrap ${activeTab === 'growth' ? 'text-[#3B82F6] border-b-2 border-[#3B82F6]' : 'text-gray-500'}`} onClick={() => setActiveTab('growth')}>
              <Activity size={18} className="mr-1" /> Croissance
            </button>
            <button className={`py-2 px-4 font-medium flex items-center whitespace-nowrap ${activeTab === 'vaccination' ? 'text-[#3B82F6] border-b-2 border-[#3B82F6]' : 'text-gray-500'}`} onClick={() => setActiveTab('vaccination')}>
              <Shield size={18} className="mr-1" /> Vaccinations
            </button>
            <button className={`py-2 px-4 font-medium flex items-center whitespace-nowrap ${activeTab === 'notes' ? 'text-[#3B82F6] border-b-2 border-[#3B82F6]' : 'text-gray-500'}`} onClick={() => setActiveTab('notes')}>
              <BookOpen size={18} className="mr-1" /> Notes
            </button>
          </div>
          {activeTab === 'info' && <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
              <h2 className="text-lg font-semibold text-[#1E40AF] mb-4">
                Informations patient
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <div className="text-gray-500">Date de naissance</div>
                  <div className="font-medium">
                    {selectedPatient.birthDate ? new Date(selectedPatient.birthDate).toLocaleDateString('fr-FR') : 'Non renseignée'}
                  </div>
                </div>
                {selectedPatient.weeksPregant && <div className="flex justify-between">
                    <div className="text-gray-500">Semaines de grossesse</div>
                    <div className="font-medium">
                      {selectedPatient.weeksPregant} semaines
                    </div>
                  </div>}
                {selectedPatient.dueDate && <div className="flex justify-between">
                    <div className="text-gray-500">
                      Date d'accouchement prévue
                    </div>
                    <div className="font-medium">
                      {new Date(selectedPatient.dueDate).toLocaleDateString('fr-FR')}
                    </div>
                  </div>}
                <div className="flex justify-between">
                  <div className="text-gray-500">Groupe sanguin</div>
                  <div className="font-medium">
                    {selectedPatient.bloodType || 'Non renseigné'}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="text-gray-500">Poids actuel</div>
                  <div className="font-medium">{selectedPatient.weight} kg</div>
                </div>
                <div className="flex justify-between">
                  <div className="text-gray-500">Taille</div>
                  <div className="font-medium">{selectedPatient.height} cm</div>
                </div>
                {selectedPatient.isHighRisk !== undefined && <div className="flex justify-between">
                    <div className="text-gray-500">Statut</div>
                    <div className={`font-medium ${selectedPatient.isHighRisk ? 'text-red-600' : 'text-green-600'}`}>
                      {selectedPatient.isHighRisk ? 'Grossesse à risque' : 'Grossesse normale'}
                    </div>
                  </div>}
                <div className="flex justify-between">
                  <div className="text-gray-500">Contact</div>
                  <div className="font-medium">
                    {selectedPatient.phone || selectedPatient.email || 'Non renseigné'}
                  </div>
                </div>
              </div>
            </div>}
          {activeTab === 'growth' && <GrowthRecord patientId={selectedPatient.id} />}
          {activeTab === 'vaccination' && <VaccinationRecord patientId={selectedPatient.id} />}
          {activeTab === 'notes' && <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-[#1E40AF]">
                  Notes médicales
                </h2>
                <button className="bg-[#3B82F6] text-white px-3 py-1 rounded-full text-sm flex items-center">
                  <Plus size={16} className="mr-1" /> Ajouter
                </button>
              </div>
              <div className="text-center py-6 bg-gray-50 rounded-xl">
                <p className="text-gray-500">
                  Aucune note médicale enregistrée
                </p>
                <button className="mt-2 text-[#3B82F6] font-medium">
                  Ajouter une note
                </button>
              </div>
            </div>}
          <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-19.mp3" title="Écouter les informations sur ce dossier patient" />
        </>}
    </div>;
}