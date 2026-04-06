import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, BarChart2 } from 'lucide-react';
export function GrowthRecord({
  patientId
}: {
  patientId: string;
}) {
  const {
    patientData,
    addGrowthRecord
  } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRecord, setNewRecord] = useState({
    date: new Date().toISOString().split('T')[0],
    weight: '',
    height: '',
    headCircumference: '',
    notes: ''
  });
  const handleAddRecord = () => {
    addGrowthRecord(patientId, {
      id: Date.now().toString(),
      date: newRecord.date,
      weight: parseFloat(newRecord.weight) || 0,
      height: parseFloat(newRecord.height) || 0,
      headCircumference: parseFloat(newRecord.headCircumference) || 0,
      notes: newRecord.notes
    });
    setNewRecord({
      date: new Date().toISOString().split('T')[0],
      weight: '',
      height: '',
      headCircumference: '',
      notes: ''
    });
    setShowAddForm(false);
  };
  // Obtenir les données de croissance triées par date (plus récent en premier)
  const growthData = patientData?.growthRecords || [];
  const sortedGrowthData = [...growthData].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  // Formater la date pour l'affichage
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };
  return <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-[#1E40AF]">
          Suivi de croissance
        </h2>
        <button onClick={() => setShowAddForm(!showAddForm)} className="bg-[#3B82F6] text-white px-3 py-1 rounded-full text-sm flex items-center">
          {showAddForm ? <>Annuler</> : <>
              <Plus size={16} className="mr-1" /> Ajouter
            </>}
        </button>
      </div>
      {showAddForm && <div className="mb-4 bg-blue-50 p-4 rounded-xl">
          <h3 className="font-medium text-blue-800 mb-3">Ajouter une mesure</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date de la mesure
              </label>
              <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value={newRecord.date} onChange={e => setNewRecord({
            ...newRecord,
            date: e.target.value
          })} required />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Poids (kg)
                </label>
                <input type="number" step="0.1" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value={newRecord.weight} onChange={e => setNewRecord({
              ...newRecord,
              weight: e.target.value
            })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Taille (cm)
                </label>
                <input type="number" step="0.1" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value={newRecord.height} onChange={e => setNewRecord({
              ...newRecord,
              height: e.target.value
            })} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Périmètre crânien (cm)
              </label>
              <input type="number" step="0.1" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value={newRecord.headCircumference} onChange={e => setNewRecord({
            ...newRecord,
            headCircumference: e.target.value
          })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value={newRecord.notes} onChange={e => setNewRecord({
            ...newRecord,
            notes: e.target.value
          })} rows={2}></textarea>
            </div>
            <button onClick={handleAddRecord} className="w-full bg-[#3B82F6] text-white py-2 rounded-md hover:bg-blue-600 transition-colors">
              Enregistrer
            </button>
          </div>
        </div>}
      {sortedGrowthData.length > 0 && <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-medium text-gray-700">
              Graphique de croissance
            </h3>
            <button className="text-[#3B82F6] text-sm flex items-center">
              <BarChart2 size={16} className="mr-1" /> Voir en détail
            </button>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl h-40 flex items-end justify-between">
            {sortedGrowthData.slice(0, 6).reverse().map((record, index) => {
          const maxWeight = Math.max(...sortedGrowthData.map(r => r.weight)) || 1;
          const heightPercentage = record.weight / maxWeight * 100;
          return <div key={record.id} className="flex flex-col items-center">
                    <div className="w-8 bg-[#3B82F6] rounded-t-md" style={{
              height: `${heightPercentage}%`
            }}></div>
                    <span className="text-xs mt-1">
                      {new Date(record.date).toLocaleDateString('fr-FR', {
                month: 'short',
                day: 'numeric'
              })}
                    </span>
                  </div>;
        })}
          </div>
        </div>}
      {sortedGrowthData.length === 0 ? <div className="text-center py-6 bg-gray-50 rounded-xl">
          <p className="text-gray-500">
            Aucune donnée de croissance enregistrée
          </p>
          <button onClick={() => setShowAddForm(true)} className="mt-2 text-[#3B82F6] font-medium">
            Ajouter la première mesure
          </button>
        </div> : <div>
          <h3 className="font-medium text-gray-700 mb-2">
            Historique des mesures
          </h3>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {sortedGrowthData.map(record => <div key={record.id} className="p-3 rounded-xl border border-gray-200 bg-gray-50">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium">{formatDate(record.date)}</h4>
                  </div>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  <div className="bg-white p-2 rounded-lg text-center">
                    <p className="text-xs text-gray-500">Poids</p>
                    <p className="font-medium">{record.weight} kg</p>
                  </div>
                  <div className="bg-white p-2 rounded-lg text-center">
                    <p className="text-xs text-gray-500">Taille</p>
                    <p className="font-medium">{record.height} cm</p>
                  </div>
                  <div className="bg-white p-2 rounded-lg text-center">
                    <p className="text-xs text-gray-500">PC</p>
                    <p className="font-medium">{record.headCircumference} cm</p>
                  </div>
                </div>
                {record.notes && <div className="mt-2 text-sm bg-white p-2 rounded-lg">
                    <p>{record.notes}</p>
                  </div>}
              </div>)}
          </div>
        </div>}
    </div>;
}