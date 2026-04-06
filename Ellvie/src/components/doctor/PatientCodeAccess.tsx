import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Search, AlertCircle } from 'lucide-react';
export function PatientCodeAccess({
  onClose
}: {
  onClose: () => void;
}) {
  const [patientCode, setPatientCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const {
    patients,
    switchToPatient
  } = useApp();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    // Simuler un délai de recherche
    setTimeout(() => {
      // Vérifier si le code patient existe
      // Pour ce prototype, on utilise l'ID comme code patient
      const patient = patients.find(p => p.id === patientCode);
      if (patient) {
        // Accéder au dossier du patient
        switchToPatient(patient.id);
        navigate('/admin');
        onClose();
      } else {
        setError('Code patient invalide. Veuillez vérifier et réessayer.');
      }
      setLoading(false);
    }, 500);
  };
  return <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-5 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-[#1E40AF]">
            Accès par code patient
          </h2>
          <button onClick={onClose} className="text-gray-500">
            ✕
          </button>
        </div>
        <p className="text-gray-600 mb-4">
          Entrez le code patient pour accéder rapidement à son dossier et
          ajouter des données médicales.
        </p>
        {error && <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4 flex items-start">
            <AlertCircle size={18} className="text-red-500 mr-2 mt-0.5" />
            <p className="text-red-600 text-sm">{error}</p>
          </div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Code patient
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input type="text" value={patientCode} onChange={e => setPatientCode(e.target.value)} className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Exemple: 1, 2, 3..." required />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Le code patient se trouve sur la carte de suivi ou dans le dossier
              du patient.
            </p>
          </div>
          <button type="submit" className="w-full bg-[#3B82F6] text-white py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center" disabled={loading}>
            {loading ? <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span> : null}
            {loading ? 'Recherche en cours...' : 'Accéder au dossier patient'}
          </button>
        </form>
      </div>
    </div>;
}