import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { HighRiskFactors } from '../components/HighRiskFactors';
import { HighRiskAdvice } from '../components/HighRiskAdvice';
import { WeightForm } from '../components/WeightForm';
import { AudioPlayer } from '../components/AudioPlayer';
import { WeightCalendar } from '../components/WeightCalendar';
import { VaccinationCalendar } from '../components/VaccinationCalendar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
export function Medical() {
  const {
    patientData,
    medicalRecords
  } = useApp();
  const [showWeightForm, setShowWeightForm] = useState(false);
  // Sort records by date (newest first)
  const sortedRecords = [...medicalRecords].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
  // Format date for display
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };
  return <div className="px-4 pt-2 pb-6">
      <h1 className="text-2xl font-bold text-[#C026D3] mb-6 mt-2">
        Suivi médical
      </h1>
      <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-[#C026D3]">
            Mes informations
          </h2>
          <button onClick={() => setShowWeightForm(true)} className="text-[#E879F9] text-sm">
            Mettre à jour
          </button>
        </div>
        <div className="space-y-4">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-[#F5D0FE] flex items-center justify-center">
              <span className="text-[#C026D3]">🩸</span>
            </div>
            <div className="ml-3">
              <p className="text-gray-500 text-sm">Groupe sanguin</p>
              <p className="font-medium">
                {patientData?.bloodType || 'Non renseigné'}
              </p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-[#F5D0FE] flex items-center justify-center">
              <span className="text-[#C026D3]">⚖️</span>
            </div>
            <div className="ml-3">
              <p className="text-gray-500 text-sm">Poids actuel</p>
              <p className="font-medium">{patientData?.weight} kg</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-[#F5D0FE] flex items-center justify-center">
              <span className="text-[#C026D3]">📏</span>
            </div>
            <div className="ml-3">
              <p className="text-gray-500 text-sm">Taille</p>
              <p className="font-medium">{patientData?.height} cm</p>
            </div>
          </div>
        </div>
      </div>
      <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-4.mp3" title="Écouter les informations sur vos données médicales" />
      <Tabs defaultValue="weight" className="mb-6">
        <TabsList className="grid grid-cols-2 mb-4">
          <TabsTrigger value="weight" className="rounded-l-lg">
            Suivi de poids
          </TabsTrigger>
          <TabsTrigger value="calendar" className="rounded-r-lg">
            Calendriers
          </TabsTrigger>
        </TabsList>
        <TabsContent value="weight">
          <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
            <h2 className="text-lg font-semibold text-[#C026D3] mb-4">
              Suivi de poids
            </h2>
            {patientData?.weightHistory && patientData.weightHistory.length > 0 ? <>
                <div className="h-40 bg-[#F5D0FE] rounded-xl flex items-end justify-between p-3">
                  {patientData.weightHistory.map((record, index) => {
                const minWeight = Math.min(...patientData.weightHistory.map(r => r.weight)) - 5;
                const height = (record.weight - minWeight) * 4;
                return <div key={index} className="flex flex-col items-center">
                        <div className="w-6 bg-[#E879F9] rounded-t-md" style={{
                    height: `${height}px`
                  }}></div>
                        <span className="text-xs mt-1">
                          {new Date(record.date).toLocaleDateString('fr-FR', {
                      month: 'short'
                    }).substring(0, 3)}
                        </span>
                      </div>;
              })}
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-gray-500 text-sm">
                    Début: {patientData.weightHistory[0].weight}kg
                  </span>
                  <span className="text-[#C026D3] font-medium">
                    {patientData.weight - patientData.weightHistory[0].weight > 0 ? '+' : ''}
                    {(patientData.weight - patientData.weightHistory[0].weight).toFixed(1)}
                    kg
                  </span>
                  <span className="text-gray-500 text-sm">
                    Actuel: {patientData.weight}kg
                  </span>
                </div>
              </> : <div className="text-center py-4 text-gray-500">
                Aucune donnée de poids disponible
              </div>}
          </div>
          <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-5.mp3" title="Écouter les informations sur l'évolution de votre poids" />
        </TabsContent>
        <TabsContent value="calendar">
          <WeightCalendar />
          <VaccinationCalendar />
          <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-20.mp3" title="Écouter les informations sur vos calendriers médicaux" />
        </TabsContent>
      </Tabs>
      {patientData?.isHighRisk && <>
          <div className="mb-6">
            <HighRiskFactors />
            <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-6.mp3" title="Écouter les informations sur vos facteurs de risque" />
          </div>
          <HighRiskAdvice />
        </>}
      <h2 className="text-xl font-semibold text-[#C026D3] mb-4">
        Historique médical
      </h2>
      {sortedRecords.length === 0 ? <div className="bg-gray-100 rounded-2xl p-4 text-center">
          <p className="text-gray-500">Aucun historique médical</p>
        </div> : <div className="space-y-3">
          {sortedRecords.map(record => <div key={record.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium">{record.type}</h3>
                  <p className="text-gray-500 text-sm">
                    {formatDate(record.date)}
                  </p>
                </div>
                {record.doctorId && <span className="bg-[#F5D0FE] text-[#C026D3] px-2 py-0.5 rounded-full text-xs">
                    Médecin
                  </span>}
              </div>
              <div className="mt-2 bg-gray-50 p-3 rounded-lg">
                <p className="text-sm">{record.notes}</p>
              </div>
            </div>)}
        </div>}
      <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-7.mp3" title="Écouter les informations sur votre historique médical" />
      {showWeightForm && <WeightForm onClose={() => setShowWeightForm(false)} />}
    </div>;
}