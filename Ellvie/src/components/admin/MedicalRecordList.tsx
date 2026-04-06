import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MedicalNoteForm } from '../MedicalNoteForm';
import { TaskPrescriptionForm } from '../TaskPrescriptionForm';
import { Plus } from 'lucide-react';
interface MedicalRecordListProps {
  patientId: string;
}
export function MedicalRecordList({
  patientId
}: MedicalRecordListProps) {
  const {
    medicalRecords,
    addMedicalNote
  } = useApp();
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);
  // Filtrer les dossiers médicaux pour ce patient
  const patientRecords = medicalRecords.filter(record => record.patientId === patientId);
  // Trier par date (plus récent en premier)
  const sortedRecords = [...patientRecords].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  // Formater la date pour l'affichage
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };
  const handleAddNote = () => {
    setShowNoteForm(true);
  };
  const handlePrescribeTask = () => {
    setShowTaskForm(true);
  };
  const handlePrescribe = (task: any) => {
    // Dans une application réelle, cela enverrait la tâche à une API
    console.log('Task prescribed:', task);
    // Ajouter un message dans les dossiers médicaux
    addMedicalNote({
      patientId,
      date: new Date().toISOString().split('T')[0],
      type: 'Prescription',
      notes: `Tâche prescrite: ${task.title} - ${task.description}`,
      doctorId: task.prescribedBy
    });
  };
  return <div className="bg-white rounded-2xl p-5 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-[#1E40AF]">
          Dossier médical
        </h2>
        <div className="flex space-x-2">
          <button onClick={handlePrescribeTask} className="bg-green-500 text-white px-3 py-1 rounded-full text-sm flex items-center">
            <Plus size={16} className="mr-1" /> Prescrire
          </button>
          <button onClick={handleAddNote} className="bg-[#3B82F6] text-white px-3 py-1 rounded-full text-sm flex items-center">
            <Plus size={16} className="mr-1" /> Note
          </button>
        </div>
      </div>
      {sortedRecords.length === 0 ? <div className="text-center py-4 text-gray-500">
          Aucun historique médical
        </div> : <div className="space-y-3">
          {sortedRecords.map(record => <div key={record.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium">{record.type}</h3>
                  <p className="text-gray-500 text-sm">
                    {formatDate(record.date)}
                  </p>
                </div>
                {record.doctorId && <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs">
                    Médecin
                  </span>}
              </div>
              <div className="mt-2 bg-gray-50 p-3 rounded-lg">
                <p className="text-sm">{record.notes}</p>
              </div>
            </div>)}
        </div>}
      {showNoteForm && <MedicalNoteForm patientId={patientId} onClose={() => setShowNoteForm(false)} onPrescribe={() => {}} // Not used for notes
    />}
      {showTaskForm && <TaskPrescriptionForm patientId={patientId} onClose={() => setShowTaskForm(false)} onPrescribe={handlePrescribe} />}
    </div>;
}