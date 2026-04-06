import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search } from 'lucide-react';
export function PatientSearch({
  onPatientSelect
}: {
  onPatientSelect: (patientId: string) => void;
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const {
    patients
  } = useApp();
  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    // Recherche par numéro (ID), nom ou email
    const results = patients.filter(patient => patient.id.includes(searchQuery) || patient.name.toLowerCase().includes(searchQuery.toLowerCase()) || patient.email && patient.email.toLowerCase().includes(searchQuery.toLowerCase()) || patient.phone && patient.phone.includes(searchQuery));
    setSearchResults(results);
  };
  return <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
      <h2 className="text-lg font-semibold text-[#1E40AF] mb-4">
        Rechercher un patient
      </h2>
      <div className="flex mb-4">
        <input type="text" className="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Numéro de patient, nom ou email..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSearch()} />
        <button className="bg-[#3B82F6] text-white px-4 py-2 rounded-r-lg" onClick={handleSearch}>
          <Search size={20} />
        </button>
      </div>
      {searchResults.length > 0 ? <div className="space-y-2 max-h-60 overflow-y-auto">
          {searchResults.map(patient => <div key={patient.id} className="bg-gray-50 rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => onPatientSelect(patient.id)}>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-[#DBEAFE] flex items-center justify-center text-[#3B82F6] font-bold">
                  {patient.name.split(' ').map((n: string) => n[0]).join('')}
                </div>
                <div className="ml-3">
                  <h3 className="font-medium">{patient.name}</h3>
                  <p className="text-sm text-gray-500">
                    ID: {patient.id} {patient.email ? `• ${patient.email}` : ''}
                  </p>
                </div>
              </div>
              <span className="text-[#3B82F6] text-sm font-medium">
                Sélectionner
              </span>
            </div>)}
        </div> : searchQuery ? <div className="text-center py-4 text-gray-500">
          Aucun patient trouvé
        </div> : null}
    </div>;
}