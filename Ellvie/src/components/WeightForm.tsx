import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
export function WeightForm({
  onClose
}: {
  onClose: () => void;
}) {
  const {
    patientData,
    addWeightRecord
  } = useApp();
  const [weight, setWeight] = useState(patientData?.weight?.toString() || '');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const weightValue = parseFloat(weight);
    if (!isNaN(weightValue)) {
      addWeightRecord(weightValue);
      onClose();
    }
  };
  return <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-5 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-[#1E40AF]">
            Mettre à jour le poids
          </h2>
          <button onClick={onClose} className="text-gray-500">
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Poids actuel (kg)
            </label>
            <input type="number" value={weight} onChange={e => setWeight(e.target.value)} step="0.1" min="30" max="200" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <button type="submit" className="w-full bg-[#3B82F6] text-white py-2 rounded-md hover:bg-blue-600 transition-colors">
            Enregistrer
          </button>
        </form>
      </div>
    </div>;
}