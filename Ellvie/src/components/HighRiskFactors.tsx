import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { HighRiskFactor } from '../utils/localStorage';
export function HighRiskFactors() {
  const {
    patientData,
    addHighRiskFactor,
    removeHighRiskFactor,
    isAdmin
  } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [newFactor, setNewFactor] = useState({
    name: '',
    severity: 'medium' as 'low' | 'medium' | 'high',
    notes: '',
    monitoringFrequency: 'weekly' as 'daily' | 'weekly' | 'monthly',
    monitoringInstructions: ''
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addHighRiskFactor(newFactor);
    setNewFactor({
      name: '',
      severity: 'medium',
      notes: '',
      monitoringFrequency: 'weekly',
      monitoringInstructions: ''
    });
    setShowForm(false);
  };
  const handleRemove = (factorId: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce facteur de risque ?')) {
      removeHighRiskFactor(factorId);
    }
  };
  if (!patientData) return null;
  const highRiskFactors = patientData.highRiskFactors || [];
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'medium':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'high':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };
  const getFrequencyText = (frequency: string) => {
    switch (frequency) {
      case 'daily':
        return 'Suivi quotidien';
      case 'weekly':
        return 'Suivi hebdomadaire';
      case 'monthly':
        return 'Suivi mensuel';
      default:
        return 'Suivi régulier';
    }
  };
  return <div className="bg-white rounded-2xl p-5 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-[#1E40AF]">
          Facteurs de risque
        </h2>
        {isAdmin && <button onClick={() => setShowForm(!showForm)} className="bg-[#3B82F6] text-white px-3 py-1 rounded-full text-sm">
            {showForm ? 'Annuler' : 'Ajouter'}
          </button>}
      </div>
      {showForm && isAdmin && <form onSubmit={handleSubmit} className="mb-4 bg-gray-50 p-3 rounded-xl">
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Facteur de risque
            </label>
            <input type="text" value={newFactor.name} onChange={e => setNewFactor({
          ...newFactor,
          name: e.target.value
        })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sévérité
            </label>
            <select value={newFactor.severity} onChange={e => setNewFactor({
          ...newFactor,
          severity: e.target.value as any
        })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="low">Faible</option>
              <option value="medium">Moyenne</option>
              <option value="high">Élevée</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fréquence de suivi
            </label>
            <select value={newFactor.monitoringFrequency} onChange={e => setNewFactor({
          ...newFactor,
          monitoringFrequency: e.target.value as any
        })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="daily">Quotidien</option>
              <option value="weekly">Hebdomadaire</option>
              <option value="monthly">Mensuel</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Instructions de suivi
            </label>
            <textarea value={newFactor.monitoringInstructions} onChange={e => setNewFactor({
          ...newFactor,
          monitoringInstructions: e.target.value
        })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" rows={2}></textarea>
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes supplémentaires
            </label>
            <textarea value={newFactor.notes} onChange={e => setNewFactor({
          ...newFactor,
          notes: e.target.value
        })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" rows={2}></textarea>
          </div>
          <button type="submit" className="w-full bg-[#3B82F6] text-white py-2 rounded-md hover:bg-blue-600 transition-colors">
            Ajouter ce facteur
          </button>
        </form>}
      {highRiskFactors.length === 0 ? <div className="text-center py-4 text-gray-500">
          Aucun facteur de risque identifié
        </div> : <div className="space-y-3">
          {highRiskFactors.map((factor: HighRiskFactor) => <div key={factor.id} className={`p-3 rounded-xl border ${getSeverityColor(factor.severity)}`}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium">{factor.name}</h3>
                  <p className="text-sm mt-1">
                    {getFrequencyText(factor.monitoringFrequency || '')}
                  </p>
                </div>
                {isAdmin && <button onClick={() => handleRemove(factor.id)} className="text-gray-400 hover:text-red-500">
                    ✕
                  </button>}
              </div>
              {factor.monitoringInstructions && <div className="mt-2 text-sm bg-white/50 p-2 rounded-lg">
                  <p className="font-medium">Instructions:</p>
                  <p>{factor.monitoringInstructions}</p>
                </div>}
              {factor.notes && <div className="mt-2 text-sm">
                  <p className="italic">{factor.notes}</p>
                </div>}
            </div>)}
        </div>}
    </div>;
}