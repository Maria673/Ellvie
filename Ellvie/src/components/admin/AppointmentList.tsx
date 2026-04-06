import React from 'react';
import { useApp } from '../../context/AppContext';
import { Appointment } from '../../utils/localStorage';
export function AppointmentList() {
  const {
    appointments,
    cancelAppointment,
    confirmAppointment,
    doctorData
  } = useApp();
  const handleConfirm = (appointmentId: string) => {
    if (doctorData) {
      confirmAppointment(appointmentId, doctorData.id);
    }
  };
  const handleCancel = (appointmentId: string) => {
    if (confirm('Êtes-vous sûr de vouloir annuler ce rendez-vous ?')) {
      cancelAppointment(appointmentId);
    }
  };
  // Sort appointments by date
  const sortedAppointments = [...appointments].sort((a, b) => {
    return new Date(a.date + 'T' + a.time).getTime() - new Date(b.date + 'T' + b.time).getTime();
  });
  // Group appointments by date
  const groupedAppointments: Record<string, Appointment[]> = {};
  sortedAppointments.forEach(appointment => {
    if (!groupedAppointments[appointment.date]) {
      groupedAppointments[appointment.date] = [];
    }
    groupedAppointments[appointment.date].push(appointment);
  });
  // Format date for display
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };
  // Get appointment type icon
  const getAppointmentTypeIcon = (type: string) => {
    switch (type) {
      case 'ultrasound':
        return '🔊';
      case 'checkup':
        return '👩‍⚕️';
      case 'test':
        return '🧪';
      case 'class':
        return '📚';
      default:
        return '📋';
    }
  };
  return <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h2 className="text-xl font-semibold text-[#1E40AF] mb-4">
        Rendez-vous à venir
      </h2>
      {Object.keys(groupedAppointments).length === 0 ? <div className="text-center py-4 text-gray-500">
          Aucun rendez-vous prévu
        </div> : <div className="space-y-6">
          {Object.entries(groupedAppointments).map(([date, appointments]) => <div key={date}>
              <h3 className="text-md font-medium text-gray-700 mb-2 border-b pb-1">
                {formatDate(date)}
              </h3>
              <div className="space-y-3">
                {appointments.map(appointment => <div key={appointment.id} className={`p-3 rounded-xl border ${appointment.confirmed ? 'border-green-200 bg-green-50' : 'border-yellow-200 bg-yellow-50'}`}>
                    <div className="flex justify-between">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xl mr-3">
                          {getAppointmentTypeIcon(appointment.type)}
                        </div>
                        <div>
                          <h4 className="font-medium">{appointment.title}</h4>
                          <p className="text-sm text-gray-600">
                            {appointment.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {!appointment.confirmed && <button onClick={() => handleConfirm(appointment.id)} className="text-green-600 bg-green-100 px-2 py-1 rounded-md text-sm">
                            Confirmer
                          </button>}
                        <button onClick={() => handleCancel(appointment.id)} className="text-red-600 bg-red-100 px-2 py-1 rounded-md text-sm">
                          Annuler
                        </button>
                      </div>
                    </div>
                    {appointment.notes && <div className="mt-2 text-sm bg-white p-2 rounded-lg">
                        <p>{appointment.notes}</p>
                      </div>}
                  </div>)}
              </div>
            </div>)}
        </div>}
    </div>;
}