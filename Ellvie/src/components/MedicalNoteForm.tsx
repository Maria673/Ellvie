import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
interface MedicalNoteFormProps {
  patientId: string;
  onClose: () => void;
}
export function MedicalNoteForm({
  patientId,
  onClose
}: MedicalNoteFormProps) {
  const {
    addMedicalNote,
    doctorData
  } = useApp();
  const [formData, setFormData] = useState({
    type: 'Consultation',
    notes: '',
    date: new Date().toISOString().split('T')[0]
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
    addMedicalNote({
      patientId,
      doctorId: doctorData?.id,
      date: formData.date,
      type: formData.type,
      notes: formData.notes,
      attachments: []
    });
    onClose();
  };
  return <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-5 w-full max-w-md max-h-[90vh] overflow-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-[#1E40AF]">
            Nouvelle note médicale
          </h2>
          <button onClick={onClose} className="text-gray-500">
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Type de note
            </label>
            <select name="type" value={formData.type} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required>
              <option value="Consultation">Consultation</option>
              <option value="Échographie">Échographie</option>
              <option value="Analyse de sang">Analyse de sang</option>
              <option value="Examen">Examen</option>
              <option value="Autre">Autre</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea name="notes" value={formData.notes} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" rows={5} required></textarea>
          </div>
          <button type="submit" className="w-full bg-[#3B82F6] text-white py-2 rounded-md hover:bg-blue-600 transition-colors">
            Enregistrer
          </button>
        </form>
      </div>
    </div>;
}