import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, ChevronRight, Clock, Calendar as CalendarIcon, User, Plus, X } from 'lucide-react';
export function DoctorCalendar() {
  const {
    appointments,
    patients,
    doctorData
  } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  // Filtrer les rendez-vous du médecin
  const doctorAppointments = appointments.filter(a => a.doctorId === doctorData?.id);
  // Navigation dans le calendrier
  const navigatePrevious = () => {
    const newDate = new Date(currentDate);
    if (view === 'day') {
      newDate.setDate(newDate.getDate() - 1);
    } else if (view === 'week') {
      newDate.setDate(newDate.getDate() - 7);
    } else if (view === 'month') {
      newDate.setMonth(newDate.getMonth() - 1);
    }
    setCurrentDate(newDate);
  };
  const navigateNext = () => {
    const newDate = new Date(currentDate);
    if (view === 'day') {
      newDate.setDate(newDate.getDate() + 1);
    } else if (view === 'week') {
      newDate.setDate(newDate.getDate() + 7);
    } else if (view === 'month') {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };
  const navigateToday = () => {
    setCurrentDate(new Date());
  };
  // Formatage des dates
  const formatMonthYear = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      month: 'long',
      year: 'numeric'
    });
  };
  const formatDateRange = () => {
    if (view === 'day') {
      return currentDate.toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
      });
    } else if (view === 'week') {
      const startOfWeek = new Date(currentDate);
      startOfWeek.setDate(currentDate.getDate() - currentDate.getDay() + 1);
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      const startMonth = startOfWeek.toLocaleDateString('fr-FR', {
        month: 'long'
      });
      const endMonth = endOfWeek.toLocaleDateString('fr-FR', {
        month: 'long'
      });
      return `${startOfWeek.getDate()} ${startMonth} - ${endOfWeek.getDate()} ${endMonth} ${endOfWeek.getFullYear()}`;
    } else {
      return formatMonthYear(currentDate);
    }
  };
  // Génération des jours de la semaine
  const getDaysOfWeek = () => {
    const days = [];
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay() + 1);
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      days.push(day);
    }
    return days;
  };
  // Heures de travail (8h-18h)
  const workHours = Array.from({
    length: 11
  }, (_, i) => i + 8);
  // Vérifier si un créneau horaire contient un rendez-vous
  const getAppointmentForTimeSlot = (date: Date, hour: number) => {
    const dateString = date.toISOString().split('T')[0];
    return doctorAppointments.find(a => {
      const appointmentHour = parseInt(a.time.split(':')[0]);
      return a.date === dateString && appointmentHour === hour;
    });
  };
  // Ouvrir le modal pour ajouter un rendez-vous
  const openAppointmentModal = (date: Date, hour: number) => {
    const formattedDate = date.toISOString().split('T')[0];
    const formattedHour = `${hour}:00`;
    setSelectedTimeSlot(`${formattedDate}T${formattedHour}`);
    setShowAppointmentModal(true);
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-[#1E40AF]">
          Calendrier des consultations
        </h2>
        <div className="flex items-center space-x-2">
          <button onClick={() => setView('day')} className={`px-3 py-1 rounded-md text-sm ${view === 'day' ? 'bg-blue-100 text-blue-800 font-medium' : 'bg-gray-100 text-gray-600'}`}>
            Jour
          </button>
          <button onClick={() => setView('week')} className={`px-3 py-1 rounded-md text-sm ${view === 'week' ? 'bg-blue-100 text-blue-800 font-medium' : 'bg-gray-100 text-gray-600'}`}>
            Semaine
          </button>
          <button onClick={() => setView('month')} className={`px-3 py-1 rounded-md text-sm ${view === 'month' ? 'bg-blue-100 text-blue-800 font-medium' : 'bg-gray-100 text-gray-600'}`}>
            Mois
          </button>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-2">
            <button onClick={navigatePrevious} className="p-1 rounded-full hover:bg-gray-100">
              <ChevronLeft size={20} />
            </button>
            <h3 className="text-lg font-medium">{formatDateRange()}</h3>
            <button onClick={navigateNext} className="p-1 rounded-full hover:bg-gray-100">
              <ChevronRight size={20} />
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={navigateToday} className="px-3 py-1 text-sm border border-gray-200 rounded-md hover:bg-gray-50">
              Aujourd'hui
            </button>
            <button onClick={() => setShowAppointmentModal(true)} className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center">
              <Plus size={16} className="mr-1" />
              Rendez-vous
            </button>
          </div>
        </div>
        {view === 'week' && <div className="overflow-auto">
            <div className="min-w-[800px]">
              {/* En-têtes des jours */}
              <div className="grid grid-cols-8 border-b">
                <div className="p-2 text-center text-gray-500 font-medium"></div>
                {getDaysOfWeek().map((day, index) => {
              const isToday = day.toDateString() === new Date().toDateString();
              return <div key={index} className={`p-2 text-center font-medium ${isToday ? 'bg-blue-50 text-blue-800' : 'text-gray-700'}`}>
                      <div>
                        {day.toLocaleDateString('fr-FR', {
                    weekday: 'short'
                  })}
                      </div>
                      <div className={`text-lg ${isToday ? 'bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto' : ''}`}>
                        {day.getDate()}
                      </div>
                    </div>;
            })}
              </div>
              {/* Grille des heures */}
              {workHours.map(hour => <div key={hour} className="grid grid-cols-8 border-b">
                  <div className="p-2 text-right text-gray-500 border-r">
                    {hour}:00
                  </div>
                  {getDaysOfWeek().map((day, dayIndex) => {
              const appointment = getAppointmentForTimeSlot(day, hour);
              const patient = appointment ? patients.find(p => p.id === appointment.patientId) : null;
              return <div key={dayIndex} className={`p-1 border-r relative min-h-[60px] ${day.toDateString() === new Date().toDateString() ? 'bg-blue-50' : ''}`} onClick={() => !appointment && openAppointmentModal(day, hour)}>
                        {appointment ? <div className={`p-1 rounded-md h-full ${appointment.type === 'checkup' ? 'bg-green-100' : appointment.type === 'ultrasound' ? 'bg-blue-100' : appointment.type === 'test' ? 'bg-purple-100' : 'bg-gray-100'}`}>
                            <div className="text-xs font-medium">
                              {appointment.time}
                            </div>
                            <div className="text-sm font-medium truncate">
                              {appointment.title}
                            </div>
                            {patient && <div className="text-xs text-gray-600 flex items-center">
                                <User size={10} className="mr-1" />
                                {patient.name}
                              </div>}
                          </div> : <div className="h-full w-full cursor-pointer hover:bg-gray-50 flex items-center justify-center">
                            <div className="w-6 h-6 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 opacity-0 hover:opacity-100">
                              <Plus size={14} />
                            </div>
                          </div>}
                      </div>;
            })}
                </div>)}
            </div>
          </div>}
        {view === 'day' && <div className="space-y-2">
            <div className="text-center mb-4">
              <h3 className="text-lg font-medium capitalize">
                {currentDate.toLocaleDateString('fr-FR', {
              weekday: 'long',
              day: 'numeric',
              month: 'long'
            })}
              </h3>
            </div>
            {workHours.map(hour => {
          const appointment = getAppointmentForTimeSlot(currentDate, hour);
          const patient = appointment ? patients.find(p => p.id === appointment.patientId) : null;
          return <div key={hour} className={`flex border rounded-lg overflow-hidden ${appointment ? 'border-blue-200' : 'border-gray-200'}`} onClick={() => !appointment && openAppointmentModal(currentDate, hour)}>
                  <div className="w-20 p-3 bg-gray-50 text-center border-r">
                    <div className="font-medium">{hour}:00</div>
                  </div>
                  {appointment ? <div className="flex-1 p-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium">{appointment.title}</div>
                          {patient && <div className="text-sm text-gray-600 flex items-center">
                              <User size={14} className="mr-1" />
                              {patient.name}
                            </div>}
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs ${appointment.type === 'checkup' ? 'bg-green-100 text-green-800' : appointment.type === 'ultrasound' ? 'bg-blue-100 text-blue-800' : appointment.type === 'test' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'}`}>
                          {appointment.type === 'checkup' ? 'Consultation' : appointment.type === 'ultrasound' ? 'Échographie' : appointment.type === 'test' ? 'Analyse' : appointment.type === 'class' ? 'Cours' : 'Autre'}
                        </span>
                      </div>
                    </div> : <div className="flex-1 p-3 text-gray-400 hover:bg-gray-50 cursor-pointer">
                      <div className="flex items-center justify-center h-full">
                        <Plus size={18} className="mr-1" />
                        <span>Ajouter un rendez-vous</span>
                      </div>
                    </div>}
                </div>;
        })}
          </div>}
        {view === 'month' && <div className="grid grid-cols-7 gap-1">
            {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(day => <div key={day} className="text-center font-medium text-gray-500 p-2">
                {day}
              </div>)}
            {/* Génération du calendrier mensuel - version simplifiée pour l'exemple */}
            {Array.from({
          length: 35
        }, (_, i) => {
          const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), i - currentDate.getDay() + 2);
          const isCurrentMonth = date.getMonth() === currentDate.getMonth();
          const isToday = date.toDateString() === new Date().toDateString();
          const dateString = date.toISOString().split('T')[0];
          const dayAppointments = doctorAppointments.filter(a => a.date === dateString);
          return <div key={i} className={`min-h-[80px] p-1 border rounded ${isCurrentMonth ? 'bg-white' : 'bg-gray-50 text-gray-400'} ${isToday ? 'border-blue-400' : 'border-gray-200'}`}>
                    <div className={`text-right ${isToday ? 'bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center ml-auto' : ''}`}>
                      {date.getDate()}
                    </div>
                    <div className="mt-1 space-y-1">
                      {dayAppointments.slice(0, 3).map(appointment => <div key={appointment.id} className={`text-xs p-1 rounded truncate ${appointment.type === 'checkup' ? 'bg-green-100 text-green-800' : appointment.type === 'ultrasound' ? 'bg-blue-100 text-blue-800' : appointment.type === 'test' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'}`}>
                          {appointment.time} - {appointment.title}
                        </div>)}
                      {dayAppointments.length > 3 && <div className="text-xs text-center text-gray-500">
                          +{dayAppointments.length - 3} autres
                        </div>}
                    </div>
                  </div>;
        })}
          </div>}
      </div>
      {/* Modal pour ajouter un rendez-vous */}
      {showAppointmentModal && <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-5 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-[#1E40AF]">
                Nouveau rendez-vous
              </h3>
              <button onClick={() => setShowAppointmentModal(false)} className="text-gray-500 hover:bg-gray-100 p-1 rounded-full">
                <X size={20} />
              </button>
            </div>
            <form className="space-y-4">
              {selectedTimeSlot && <div className="bg-blue-50 p-3 rounded-lg flex items-center mb-4">
                  <CalendarIcon size={20} className="text-blue-600 mr-2" />
                  <div>
                    <p className="font-medium">Créneau sélectionné</p>
                    <p className="text-sm text-gray-600">
                      {new Date(selectedTimeSlot).toLocaleDateString('fr-FR', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long'
                })}{' '}
                      à {new Date(selectedTimeSlot).getHours()}:00
                    </p>
                  </div>
                </div>}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Type de rendez-vous
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="checkup">Consultation</option>
                  <option value="ultrasound">Échographie</option>
                  <option value="test">Analyse/Test</option>
                  <option value="other">Autre</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Patiente
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Sélectionner une patiente</option>
                  {patients.map(patient => <option key={patient.id} value={patient.id}>
                      {patient.name}
                    </option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Titre
                </label>
                <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ex: Consultation mensuelle" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Durée
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">1 heure</option>
                  <option value="90">1 heure 30</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Notes
                </label>
                <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" rows={3} placeholder="Notes pour ce rendez-vous"></textarea>
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={() => setShowAppointmentModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                  Annuler
                </button>
                <button type="button" className="px-4 py-2 bg-[#3B82F6] text-white rounded-lg hover:bg-blue-600">
                  Planifier
                </button>
              </div>
            </form>
          </div>
        </div>}
    </div>;
}