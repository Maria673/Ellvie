import React from 'react';
import { useApp } from '../context/AppContext';
export function WeightCalendar() {
  const {
    patientData
  } = useApp();
  // Formatage des données pour l'affichage
  const weightHistory = patientData?.weightHistory || [];
  const sortedHistory = [...weightHistory].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  // Calcul des variations de poids
  const getWeightVariation = (index: number) => {
    if (index === 0) return 0;
    return sortedHistory[index].weight - sortedHistory[index - 1].weight;
  };
  // Formater la date pour l'affichage
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };
  // Recommandations de prise de poids par trimestre
  const weightRecommendations = [{
    trimester: '1er trimestre',
    gain: '1-2 kg'
  }, {
    trimester: '2ème trimestre',
    gain: '4-5 kg'
  }, {
    trimester: '3ème trimestre',
    gain: '5-7 kg'
  }];
  return <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
      <h2 className="text-lg font-semibold text-[#C026D3] mb-4">
        Calendrier de pesée
      </h2>
      {sortedHistory.length > 0 ? <>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                    Date
                  </th>
                  <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                    Poids (kg)
                  </th>
                  <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                    Variation
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedHistory.map((record, index) => <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-2 px-4 text-sm">
                      {formatDate(record.date)}
                    </td>
                    <td className="py-2 px-4 text-sm font-medium">
                      {record.weight} kg
                    </td>
                    <td className="py-2 px-4 text-sm">
                      {index > 0 && <span className={getWeightVariation(index) > 0 ? 'text-green-600' : getWeightVariation(index) < 0 ? 'text-red-600' : 'text-gray-500'}>
                          {getWeightVariation(index) > 0 ? '+' : ''}
                          {getWeightVariation(index).toFixed(1)} kg
                        </span>}
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
          <div className="mt-4 pt-4 border-t">
            <h3 className="font-medium text-gray-700 mb-2">Gain total</h3>
            <div className="bg-[#F5D0FE] p-3 rounded-lg flex justify-between items-center">
              <span>Poids initial: {sortedHistory[0]?.weight} kg</span>
              <span className="font-bold text-[#C026D3]">
                {(patientData?.weight || 0) - (sortedHistory[0]?.weight || 0) > 0 ? '+' : ''}
                {((patientData?.weight || 0) - (sortedHistory[0]?.weight || 0)).toFixed(1)}{' '}
                kg
              </span>
              <span>Poids actuel: {patientData?.weight} kg</span>
            </div>
          </div>
        </> : <div className="text-center py-4 text-gray-500">
          Aucune donnée de poids disponible
        </div>}
      <div className="mt-4 pt-4 border-t">
        <h3 className="font-medium text-gray-700 mb-2">
          Recommandations de prise de poids
        </h3>
        <div className="bg-gray-50 p-3 rounded-lg">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">
                  Période
                </th>
                <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">
                  Gain recommandé
                </th>
              </tr>
            </thead>
            <tbody>
              {weightRecommendations.map((rec, index) => <tr key={index} className="border-t border-gray-200">
                  <td className="py-2 px-3 text-sm">{rec.trimester}</td>
                  <td className="py-2 px-3 text-sm">{rec.gain}</td>
                </tr>)}
              <tr className="border-t border-gray-200 font-medium">
                <td className="py-2 px-3 text-sm">Total grossesse</td>
                <td className="py-2 px-3 text-sm">11-16 kg</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>;
}