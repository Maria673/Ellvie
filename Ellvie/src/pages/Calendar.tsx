import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AppointmentForm } from '../components/AppointmentForm';
import { AudioPlayer } from '../components/AudioPlayer';
export function Calendar() {
  const {
    appointments,
    cancelAppointment
  } = useApp();
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  const currentDate = new Date();
  const currentDay = currentDate.getDate();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  // Generate calendar days for current month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const calendarDays = Array.from({
    length: daysInMonth
  }, (_, i) => i + 1);
  // Get appointments for current month
  const monthAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.date);
    return aptDate.getMonth() === currentMonth && aptDate.getFullYear() === currentYear;
  });
  // Sort appointments by date
  const sortedAppointments = [...monthAppointments].sort((a, b) => {
    return new Date(a.date + 'T' + a.time).getTime() - new Date(b.date + 'T' + b.time).getTime();
  });
  // Format month name
  const monthName = new Date(currentYear, currentMonth).toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric'
  });
  // Handle appointment cancellation
  const handleCancel = (appointmentId: string) => {
    if (confirm('Êtes-vous sûr de vouloir annuler ce rendez-vous ?')) {
      cancelAppointment(appointmentId);
    }
  };
  // Get appointment type styles
  const getAppointmentTypeStyles = (type: string) => {
    switch (type) {
      case 'ultrasound':
        return 'bg-[#DBEAFE]';
      case 'checkup':
        return 'bg-[#E0F2FE]';
      case 'test':
        return 'bg-[#F0FDF4]';
      case 'class':
        return 'bg-[#DCFCE7]';
      default:
        return 'bg-[#F9FAFB]';
    }
  };
  return <div className="px-4 pt-2 pb-6">
      <div className="flex justify-between items-center mb-6 mt-2">
        <h1 className="text-2xl font-bold text-[#1E40AF]">Calendrier</h1>
        <button onClick={() => setShowAppointmentForm(true)} className="bg-[#3B82F6] text-white px-3 py-1 rounded-full text-sm">
          Nouveau
        </button>
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
        <h2 className="text-lg font-semibold text-[#1E40AF] mb-4">
          {monthName}
        </h2>
        <div className="grid grid-cols-7 gap-1 mb-2">
          {days.map(day => <div key={day} className="text-center text-gray-500 text-xs">
              {day}
            </div>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map(day => {
          const hasAppointment = monthAppointments.some(apt => new Date(apt.date).getDate() === day);
          return <div key={day} className={`aspect-square rounded-full flex items-center justify-center text-sm
                  ${day === currentDay ? 'bg-[#3B82F6] text-white' : ''}
                  ${hasAppointment && day !== currentDay ? 'font-bold text-[#3B82F6]' : ''}
                `}>
                {day}
              </div>;
        })}
        </div>
      </div>
      <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-8.mp3" title="Écouter les informations sur votre calendrier" />
      <h2 className="text-xl font-semibold text-[#1E40AF] mb-4">
        Rendez-vous à venir
      </h2>
      {sortedAppointments.length === 0 ? <div className="bg-gray-100 rounded-2xl p-4 text-center">
          <p className="text-gray-500">Aucun rendez-vous ce mois-ci</p>
          <button onClick={() => setShowAppointmentForm(true)} className="mt-2 text-[#3B82F6] font-medium">
            Planifier un rendez-vous
          </button>
        </div> : <div className="space-y-3">
          {sortedAppointments.map(apt => <div key={apt.id} className={`rounded-2xl p-4 shadow-sm ${getAppointmentTypeStyles(apt.type)}`}>
              <div className="flex justify-between items-start">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mr-4">
                    <span className="text-lg font-bold">
                      {new Date(apt.date).getDate()}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold">{apt.title}</h3>
                    <p className="text-gray-500 text-sm">{apt.time}</p>
                    {apt.confirmed ? <span className="inline-block mt-1 bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full">
                        Confirmé
                      </span> : <span className="inline-block mt-1 bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full">
                        En attente
                      </span>}
                  </div>
                </div>
                <button onClick={() => handleCancel(apt.id)} className="text-red-500 text-sm bg-white/50 px-2 py-1 rounded-md">
                  Annuler
                </button>
              </div>
              {apt.notes && <div className="mt-3 bg-white/70 p-3 rounded-lg text-sm">
                  <p>{apt.notes}</p>
                </div>}
            </div>)}
        </div>}
      <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-9.mp3" title="Écouter les informations sur vos rendez-vous" />
      {showAppointmentForm && <AppointmentForm onClose={() => setShowAppointmentForm(false)} />}
    </div>;
}