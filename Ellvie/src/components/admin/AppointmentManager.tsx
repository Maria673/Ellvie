import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, Calendar, Clock, User, CheckCircle, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getAppointments, getPatients, getDoctors, type Appointment, type Patient, type Doctor } from '../../utils/localStorage';

export function AppointmentManager() {
  const { appointments, patients, doctors } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'confirmed' | 'pending'>('all');
  const [dateFilter, setDateFilter] = useState('');

  const getFilteredAppointments = () => {
    return appointments.filter(appointment => {
      const matchesSearch = 
        appointment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        getPatientName(appointment.patientId)?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        getDoctorName(appointment.doctorId)?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || 
        (statusFilter === 'confirmed' && appointment.confirmed) ||
        (statusFilter === 'pending' && !appointment.confirmed);
      
      const matchesDate = !dateFilter || appointment.date === dateFilter;
      
      return matchesSearch && matchesStatus && matchesDate;
    });
  };

  const getPatientName = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    return patient?.name || 'Patient inconnu';
  };

  const getDoctorName = (doctorId?: string) => {
    if (!doctorId) return 'Non assigné';
    const doctor = doctors.find(d => d.id === doctorId);
    return doctor?.name || 'Médecin inconnu';
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'ultrasound': return '🔍';
      case 'checkup': return '🏥';
      case 'class': return '📚';
      default: return '📅';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'ultrasound': return 'Échographie';
      case 'checkup': return 'Consultation';
      case 'class': return 'Cours';
      default: return type;
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-[#1E40AF]">
          Gestion des Rendez-vous
        </h2>
        <button className="bg-[#3B82F6] text-white px-4 py-2 rounded-lg hover:bg-[#2563EB] transition-colors flex items-center">
          <Plus size={16} className="mr-2" />
          Nouveau rendez-vous
        </button>
      </div>

      {/* Filtres */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
        >
          <option value="all">Tous les statuts</option>
          <option value="confirmed">Confirmés</option>
          <option value="pending">En attente</option>
        </select>
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
        />
        <div className="text-sm text-gray-500 flex items-center">
          <Calendar size={16} className="mr-2" />
          {appointments.length} rendez-vous
        </div>
      </div>

      {/* Liste des rendez-vous */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rendez-vous
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Médecin
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Heure
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {getFilteredAppointments().map(appointment => (
                <tr key={appointment.id}>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {appointment.title}
                      </div>
                      <div className="text-sm text-gray-500">
                        ID: {appointment.id}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <User size={16} className="text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">
                        {getPatientName(appointment.patientId)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <User size={16} className="text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">
                        {getDoctorName(appointment.doctorId)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm text-gray-900">
                        {formatDate(appointment.date)}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center">
                        <Clock size={12} className="mr-1" />
                        {appointment.time}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="mr-2">{getTypeIcon(appointment.type)}</span>
                      <span className="text-sm text-gray-900">
                        {getTypeLabel(appointment.type)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      {appointment.confirmed ? (
                        <CheckCircle size={16} className="text-green-500 mr-2" />
                      ) : (
                        <XCircle size={16} className="text-yellow-500 mr-2" />
                      )}
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        appointment.confirmed 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {appointment.confirmed ? 'Confirmé' : 'En attente'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">
                    <button className="text-[#3B82F6] hover:text-[#2563EB] mr-3">
                      <Edit size={16} />
                    </button>
                    <button className="text-red-600 hover:text-red-800">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {getFilteredAppointments().length === 0 && (
        <div className="text-center py-8">
          <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">
            {searchTerm || statusFilter !== 'all' || dateFilter
              ? 'Aucun rendez-vous ne correspond à vos critères'
              : 'Aucun rendez-vous disponible'
            }
          </p>
        </div>
      )}
    </div>
  );
} 