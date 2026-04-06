import React from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Calendar, Check } from 'lucide-react';
export function VaccinationCalendar() {
  const {
    patientData
  } = useApp();
  // Calendrier de vaccination recommandé pour les femmes enceintes et nouveau-nés
  const recommendedVaccines = [{
    id: 1,
    period: 'Grossesse (14-28 semaines)',
    name: 'Coqueluche (dTpa)',
    description: 'Protège le nouveau-né contre la coqueluche pendant ses premiers mois',
    status: 'pending'
  }, {
    id: 2,
    period: 'Grossesse (Chaque saison grippale)',
    name: 'Grippe saisonnière',
    description: 'Recommandé quel que soit le stade de la grossesse pendant la saison grippale',
    status: 'pending'
  }, {
    id: 3,
    period: 'Naissance',
    name: 'Hépatite B (1ère dose)',
    description: "Première dose du vaccin contre l'hépatite B",
    status: 'scheduled'
  }, {
    id: 4,
    period: 'Naissance',
    name: 'BCG',
    description: 'Protection contre la tuberculose (selon pays/régions)',
    status: 'scheduled'
  }, {
    id: 5,
    period: '2 mois',
    name: 'Hexavalent (DTP-Coqueluche-Hib-Hépatite B)',
    description: 'Première dose du vaccin combiné 6-en-1',
    status: 'scheduled'
  }, {
    id: 6,
    period: '2 mois',
    name: 'Pneumocoque',
    description: 'Première dose du vaccin contre les infections à pneumocoque',
    status: 'scheduled'
  }, {
    id: 7,
    period: '4 mois',
    name: 'Hexavalent (DTP-Coqueluche-Hib-Hépatite B)',
    description: 'Deuxième dose du vaccin combiné 6-en-1',
    status: 'scheduled'
  }, {
    id: 8,
    period: '4 mois',
    name: 'Pneumocoque',
    description: 'Deuxième dose du vaccin contre les infections à pneumocoque',
    status: 'scheduled'
  }];
  // Vérifier si un vaccin est déjà administré
  const isVaccineAdministered = (vaccineName: string) => {
    const vaccinations = patientData?.vaccinations || [];
    return vaccinations.some(v => v.name.includes(vaccineName) && v.status === 'completed');
  };
  // Mise à jour du statut des vaccins en fonction des vaccinations déjà effectuées
  const vaccinesWithStatus = recommendedVaccines.map(vaccine => ({
    ...vaccine,
    status: isVaccineAdministered(vaccine.name) ? 'completed' : vaccine.status
  }));
  return <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-[#C026D3]">
          Calendrier vaccinal
        </h2>
        <div className="bg-[#F5D0FE] text-[#C026D3] px-3 py-1 rounded-full text-sm flex items-center">
          <Shield size={16} className="mr-1" /> Prénatal & Néonatal
        </div>
      </div>
      <div className="space-y-4">
        {vaccinesWithStatus.map(vaccine => <div key={vaccine.id} className={`p-3 rounded-xl border ${vaccine.status === 'completed' ? 'border-green-200 bg-green-50' : vaccine.status === 'pending' ? 'border-[#F5D0FE] bg-[#FCE7F3]' : 'border-[#D8B4FE] bg-[#F3E8FF]'}`}>
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center">
                  <h3 className="font-medium">{vaccine.name}</h3>
                  {vaccine.status === 'completed' && <span className="ml-2 bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs flex items-center">
                      <Check size={12} className="mr-1" /> Effectué
                    </span>}
                </div>
                <p className="text-sm text-gray-500 flex items-center mt-1">
                  <Calendar size={14} className="mr-1" /> {vaccine.period}
                </p>
              </div>
              {vaccine.status === 'pending' && <span className="bg-[#F5D0FE] text-[#C026D3] px-2 py-0.5 rounded-full text-xs">
                  À faire
                </span>}
              {vaccine.status === 'scheduled' && <span className="bg-[#D8B4FE] text-[#9333EA] px-2 py-0.5 rounded-full text-xs">
                  Planifié
                </span>}
            </div>
            <p className="mt-2 text-sm text-gray-600 bg-white/80 p-2 rounded-lg">
              {vaccine.description}
            </p>
          </div>)}
      </div>
      <div className="mt-4 pt-4 border-t">
        <p className="text-sm text-gray-500">
          Ce calendrier présente les vaccinations recommandées pendant la
          grossesse et pour le nouveau-né jusqu'à 4 mois. Consultez votre
          médecin pour un calendrier personnalisé.
        </p>
      </div>
    </div>;
}