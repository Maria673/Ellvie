import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Check, X } from 'lucide-react';
export function VaccinationRecord({
  patientId
}: {
  patientId: string;
}) {
  const {
    getPatientVaccinations,
    addVaccination,
    updateVaccination
  } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newVaccination, setNewVaccination] = useState({
    name: '',
    date: new Date().toISOString().split('T')[0],
    doseNumber: 1,
    notes: ''
  });
  const vaccinations = getPatientVaccinations(patientId);
  const handleAddVaccination = () => {
    addVaccination(patientId, {
      ...newVaccination,
      id: Date.now().toString(),
      status: 'completed'
    });
    setNewVaccination({
      name: '',
      date: new Date().toISOString().split('T')[0],
      doseNumber: 1,
      notes: ''
    });
    setShowAddForm(false);
  };
  const handleMarkCompleted = (vaccinationId: string) => {
    updateVaccination(patientId, vaccinationId, {
      status: 'completed'
    });
  };
  // Liste des vaccins recommandés selon l'âge
  const recommendedVaccines = [{
    name: 'BCG',
    age: 'Naissance'
  }, {
    name: 'Hépatite B (dose 1)',
    age: 'Naissance'
  }, {
    name: 'Hépatite B (dose 2)',
    age: '1 mois'
  }, {
    name: 'DTP-Coqueluche-Hib-Hépatite B (dose 1)',
    age: '2 mois'
  }, {
    name: 'Pneumocoque (dose 1)',
    age: '2 mois'
  }, {
    name: 'DTP-Coqueluche-Hib-Hépatite B (dose 2)',
    age: '4 mois'
  }, {
    name: 'Pneumocoque (dose 2)',
    age: '4 mois'
  }, {
    name: 'DTP-Coqueluche-Hib-Hépatite B (dose 3)',
    age: '11 mois'
  }, {
    name: 'Pneumocoque (dose 3)',
    age: '11 mois'
  }, {
    name: 'ROR (dose 1)',
    age: '12 mois'
  }, {
    name: 'Méningocoque C',
    age: '12 mois'
  }, {
    name: 'ROR (dose 2)',
    age: '16-18 mois'
  }, {
    name: 'DTP-Coqueluche (rappel)',
    age: '6 ans'
  }];
  return <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-[#1E40AF]">
          Carnet de vaccination
        </h2>
        <button onClick={() => setShowAddForm(!showAddForm)} className="bg-[#3B82F6] text-white px-3 py-1 rounded-full text-sm flex items-center">
          {showAddForm ? <>
              <X size={16} className="mr-1" /> Annuler
            </> : <>
              <Plus size={16} className="mr-1" /> Ajouter
            </>}
        </button>
      </div>
      {showAddForm && <div className="mb-4 bg-blue-50 p-4 rounded-xl">
          <h3 className="font-medium text-blue-800 mb-3">
            Ajouter une vaccination
          </h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Vaccin
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value={newVaccination.name} onChange={e => setNewVaccination({
            ...newVaccination,
            name: e.target.value
          })} required>
                <option value="">Sélectionner un vaccin</option>
                {recommendedVaccines.map((vaccine, index) => <option key={index} value={vaccine.name}>
                    {vaccine.name} ({vaccine.age})
                  </option>)}
                <option value="autre">Autre (spécifier dans les notes)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date d'administration
              </label>
              <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value={newVaccination.date} onChange={e => setNewVaccination({
            ...newVaccination,
            date: e.target.value
          })} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Numéro de dose
              </label>
              <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value={newVaccination.doseNumber} onChange={e => setNewVaccination({
            ...newVaccination,
            doseNumber: parseInt(e.target.value)
          })} min="1" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value={newVaccination.notes} onChange={e => setNewVaccination({
            ...newVaccination,
            notes: e.target.value
          })} rows={2}></textarea>
            </div>
            <button onClick={handleAddVaccination} className="w-full bg-[#3B82F6] text-white py-2 rounded-md hover:bg-blue-600 transition-colors">
              Enregistrer la vaccination
            </button>
          </div>
        </div>}
      {vaccinations.length === 0 ? <div className="text-center py-6 bg-gray-50 rounded-xl">
          <p className="text-gray-500">Aucune vaccination enregistrée</p>
          <button onClick={() => setShowAddForm(true)} className="mt-2 text-[#3B82F6] font-medium">
            Ajouter la première vaccination
          </button>
        </div> : <div className="space-y-3">
          {vaccinations.map(vaccination => <div key={vaccination.id} className={`p-3 rounded-xl border ${vaccination.status === 'completed' ? 'border-green-200 bg-green-50' : 'border-yellow-200 bg-yellow-50'}`}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium">{vaccination.name}</h3>
                  <p className="text-sm text-gray-500">
                    {new Date(vaccination.date).toLocaleDateString('fr-FR')} •{' '}
                    Dose {vaccination.doseNumber}
                  </p>
                </div>
                {vaccination.status === 'pending' ? <button onClick={() => handleMarkCompleted(vaccination.id)} className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-sm flex items-center">
                    <Check size={16} className="mr-1" /> Valider
                  </button> : <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-sm flex items-center">
                    <Check size={16} className="mr-1" /> Effectué
                  </span>}
              </div>
              {vaccination.notes && <div className="mt-2 text-sm bg-white/80 p-2 rounded-lg">
                  <p>{vaccination.notes}</p>
                </div>}
            </div>)}
        </div>}
      <div className="mt-4 pt-4 border-t">
        <h3 className="font-medium text-gray-700 mb-2">
          Calendrier vaccinal recommandé
        </h3>
        <div className="bg-gray-50 p-3 rounded-xl">
          <table className="min-w-full text-sm">
            <thead>
              <tr>
                <th className="text-left py-2 px-3">Vaccin</th>
                <th className="text-left py-2 px-3">Âge recommandé</th>
              </tr>
            </thead>
            <tbody>
              {recommendedVaccines.map((vaccine, index) => <tr key={index} className="border-t border-gray-200">
                  <td className="py-2 px-3">{vaccine.name}</td>
                  <td className="py-2 px-3">{vaccine.age}</td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
}