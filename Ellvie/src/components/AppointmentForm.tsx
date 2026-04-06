import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
export function AppointmentForm({
  onClose
}: {
  onClose: () => void;
}) {
  const {
    scheduleAppointment,
    patientData,
    doctors
  } = useApp();
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    type: 'checkup' as 'checkup' | 'ultrasound' | 'test' | 'class' | 'other',
    notes: '',
    doctorId: ''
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
    if (patientData) {
      scheduleAppointment({
        patientId: patientData.id,
        doctorId: formData.doctorId || undefined,
        title: formData.title,
        date: formData.date,
        time: formData.time,
        type: formData.type,
        notes: formData.notes,
        confirmed: !!formData.doctorId
      });
      onClose();
    }
  };
  return <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-5 w-full max-w-md max-h-[90vh] overflow-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-[#1E40AF]">
            Nouveau rendez-vous
          </h2>
          <button onClick={onClose} className="text-gray-500">
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Titre du rendez-vous
            </label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Type de rendez-vous
            </label>
            <select name="type" value={formData.type} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required>
              <option value="checkup">Consultation</option>
              <option value="ultrasound">Échographie</option>
              <option value="test">Analyse/Test</option>
              <option value="class">Cours de préparation</option>
              <option value="other">Autre</option>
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
              Heure
            </label>
            <input type="time" name="time" value={formData.time} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Médecin (optionnel)
            </label>
            <select name="doctorId" value={formData.doctorId} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Sélectionner un médecin</option>
              {doctors.map(doctor => <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialty}
                </option>)}
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea name="notes" value={formData.notes} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" rows={3}></textarea>
          </div>
          <button type="submit" className="w-full bg-[#3B82F6] text-white py-2 rounded-md hover:bg-blue-600 transition-colors">
            Planifier le rendez-vous
          </button>
        </form>
      </div>
    </div>;
}