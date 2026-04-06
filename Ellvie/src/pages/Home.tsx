import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PregnancyTracker } from '../components/PregnancyTracker';
import { HighRiskFactors } from '../components/HighRiskFactors';
import { AppointmentForm } from '../components/AppointmentForm';
import { WeightForm } from '../components/WeightForm';
import { AudioPlayer } from '../components/AudioPlayer';
export function Home() {
  const {
    patientData,
    appointments
  } = useApp();
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [showWeightForm, setShowWeightForm] = useState(false);
  // Get upcoming appointments
  const today = new Date().toISOString().split('T')[0];
  const upcomingAppointments = appointments.filter(a => a.date >= today).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const nextAppointment = upcomingAppointments[0];
  // Calculate days until next appointment
  const calculateDaysUntil = (dateString: string) => {
    const appointmentDate = new Date(dateString);
    const currentDate = new Date();
    const timeDiff = appointmentDate.getTime() - currentDate.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
  };
  return <div className="px-4 pt-2 pb-6">
      <div className="flex justify-between items-center mb-4 mt-2">
        <h1 className="text-2xl font-bold text-[#1E40AF]">
          Bonjour, {patientData?.name.split(' ')[0]}
        </h1>
        <button onClick={() => setShowWeightForm(true)} className="flex items-center bg-white px-3 py-1 rounded-full shadow-sm">
          <span className="text-[#3B82F6] mr-1">⚖️</span>
          <span className="font-bold text-[#1E40AF]">
            {patientData?.weight} kg
          </span>
        </button>
      </div>
      <PregnancyTracker />
      <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-0.mp3" title="Écouter les informations sur votre grossesse" />
      {patientData?.isHighRisk && <>
          <div className="mt-6">
            <HighRiskFactors />
            <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-1.mp3" title="Écouter les recommandations pour grossesse à risque" />
          </div>
          <HighRiskAdvice />
        </>}
      <div className="mt-6">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-semibold text-[#1E40AF]">
            Prochain rendez-vous
          </h2>
          <button onClick={() => setShowAppointmentForm(true)} className="bg-[#3B82F6] text-white px-3 py-1 rounded-full text-sm">
            Planifier
          </button>
        </div>
        {nextAppointment ? <div className="bg-[#3B82F6] rounded-2xl p-4 shadow-sm">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
                <span className="text-white font-bold text-lg">
                  {new Date(nextAppointment.date).getDate()}
                </span>
              </div>
              <div className="ml-4">
                <div className="flex items-center">
                  <h3 className="font-semibold text-white">
                    {nextAppointment.title}
                  </h3>
                  {nextAppointment.confirmed ? <span className="ml-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                      Confirmé
                    </span> : <span className="ml-2 bg-yellow-500 text-white text-xs px-2 py-0.5 rounded-full">
                      En attente
                    </span>}
                </div>
                <p className="text-white/80 flex items-center">
                  <span className="mr-1">📅</span>
                  {new Date(nextAppointment.date).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long'
              })}{' '}
                  - {nextAppointment.time}
                </p>
                <div className="mt-1 flex items-center">
                  <span className="text-white/80 text-sm bg-white/20 px-2 py-0.5 rounded-full">
                    Dans {calculateDaysUntil(nextAppointment.date)} jours
                  </span>
                </div>
              </div>
            </div>
          </div> : <div className="bg-gray-100 rounded-2xl p-4 text-center">
            <p className="text-gray-500">Aucun rendez-vous planifié</p>
            <button onClick={() => setShowAppointmentForm(true)} className="mt-2 text-[#3B82F6] font-medium">
              Planifier un rendez-vous
            </button>
          </div>}
        <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-2.mp3" title="Écouter les détails de votre rendez-vous" />
      </div>
      <div className="mt-6">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-semibold text-[#1E40AF]">
            Suivi médical
          </h2>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-[#DBEAFE] flex items-center justify-center">
                <span className="text-[#3B82F6]">🩸</span>
              </div>
              <div className="ml-3">
                <p className="text-gray-500 text-sm">Groupe sanguin</p>
                <p className="font-medium">
                  {patientData?.bloodType || 'Non renseigné'}
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-[#DBEAFE] flex items-center justify-center">
                <span className="text-[#3B82F6]">⚖️</span>
              </div>
              <div className="ml-3">
                <p className="text-gray-500 text-sm">Poids actuel</p>
                <p className="font-medium">{patientData?.weight} kg</p>
              </div>
              <button onClick={() => setShowWeightForm(true)} className="ml-auto text-[#3B82F6] text-sm">
                Mettre à jour
              </button>
            </div>
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-[#DBEAFE] flex items-center justify-center">
                <span className="text-[#3B82F6]">📏</span>
              </div>
              <div className="ml-3">
                <p className="text-gray-500 text-sm">Taille</p>
                <p className="font-medium">{patientData?.height} cm</p>
              </div>
            </div>
          </div>
        </div>
        <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-3.mp3" title="Écouter les informations sur votre suivi médical" />
      </div>
      {showAppointmentForm && <AppointmentForm onClose={() => setShowAppointmentForm(false)} />}
      {showWeightForm && <WeightForm onClose={() => setShowWeightForm(false)} />}
    </div>;
}