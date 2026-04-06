import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Save, X } from 'lucide-react';
interface QuickDataEntryProps {
  patientId: string;
  onClose: () => void;
}
export function QuickDataEntry({
  patientId,
  onClose
}: QuickDataEntryProps) {
  const {
    getPatientById,
    updatePatientData,
    addMedicalNote
  } = useApp();
  const patient = getPatientById(patientId);
  const [formData, setFormData] = useState({
    weight: patient?.weight?.toString() || '',
    bloodPressure: '',
    notes: '',
    recordType: 'Consultation'
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mise à jour du poids si modifié
    if (formData.weight && parseFloat(formData.weight) !== patient?.weight) {
      updatePatientData({
        weight: parseFloat(formData.weight)
      });
    }
    // Ajout d'une note médicale
    const today = new Date().toISOString().split('T')[0];
    let notesContent = formData.notes;
    if (formData.bloodPressure) {
      notesContent = `Tension artérielle: ${formData.bloodPressure}\n${notesContent}`;
    }
    addMedicalNote({
      patientId,
      date: today,
      type: formData.recordType,
      notes: notesContent,
      doctorId: '2' // ID du médecin (à améliorer avec l'ID du médecin connecté)
    });
    onClose();
  };
  return <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-5 w-full max-w-md max-h-[90vh] overflow-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-[#1E40AF]">
            Saisie rapide - {patient?.name}
          </h2>
          <button onClick={onClose} className="text-gray-500">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Type de consultation
            </label>
            <select name="recordType" value={formData.recordType} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="Consultation">Consultation standard</option>
              <option value="Échographie">Échographie</option>
              <option value="Analyse de sang">Analyse de sang</option>
              <option value="Suivi mensuel">Suivi mensuel</option>
              <option value="Urgence">Consultation d'urgence</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Poids actuel (kg)
            </label>
            <input type="number" name="weight" value={formData.weight} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Poids en kg" step="0.1" />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tension artérielle
            </label>
            <input type="text" name="bloodPressure" value={formData.bloodPressure} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ex: 120/80" />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes et observations
            </label>
            <textarea name="notes" value={formData.notes} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" rows={4} placeholder="Observations, traitements prescrits, recommandations..."></textarea>
          </div>
          <button type="submit" className="w-full bg-[#3B82F6] text-white py-2 rounded-md hover:bg-blue-600 transition-colors flex items-center justify-center">
            <Save size={18} className="mr-2" />
            Enregistrer les données
          </button>
        </form>
      </div>
    </div>;
}