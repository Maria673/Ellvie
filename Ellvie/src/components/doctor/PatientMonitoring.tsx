import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AlertTriangle, Search, Filter, ChevronDown, Bell, CheckCircle, Eye, Plus } from 'lucide-react';

export function PatientMonitoring() {
  const {
    patients,
    doctorData,
    medicalRecords,
    switchToPatient
  } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'high-risk' | 'normal'>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [trimesterFilter, setTrimesterFilter] = useState<number | null>(null);

  // Filtrer les patients du médecin
  const doctorPatients = patients.filter(p => doctorData?.patients?.includes(p.id));

  // Appliquer les filtres et la recherche
  const filteredPatients = doctorPatients.filter(patient => {
    // Filtre de recherche
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase());
    // Filtre de statut
    const matchesStatus = filterStatus === 'all' || 
      (filterStatus === 'high-risk' && patient.isHighRisk) || 
      (filterStatus === 'normal' && !patient.isHighRisk);
    // Filtre de trimestre
    const patientTrimester = patient.weeksPregant ? 
      patient.weeksPregant <= 13 ? 1 : 
      patient.weeksPregant <= 26 ? 2 : 3 : null;
    const matchesTrimester = trimesterFilter === null || patientTrimester === trimesterFilter;
    return matchesSearch && matchesStatus && matchesTrimester;
  });

  // Déterminer les alertes pour chaque patiente
  const getPatientAlerts = (patientId: string) => {
    const alerts = [];
    // Vérifier si la patiente a des facteurs de risque élevés
    const patient = patients.find(p => p.id === patientId);
    if (patient?.isHighRisk) {
      const highSeverityFactors = patient.highRiskFactors?.filter(f => f.severity === 'high') || [];
      if (highSeverityFactors.length > 0) {
        alerts.push({
          type: 'high-risk',
          message: `${highSeverityFactors.length} facteur(s) de risque élevé`
        });
      }
    }
    return alerts;
  };

  // Obtenir la date de dernière consultation
  const getLastConsultationDate = (patientId: string) => {
    const patientRecords = medicalRecords
      .filter(r => r.patientId === patientId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return patientRecords.length > 0 ? patientRecords[0].date : null;
  };

  const handleViewPatient = (patientId: string) => {
    switchToPatient(patientId);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-[#1E40AF]">
          Suivi des patientes ({doctorPatients.length})
        </h2>
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => setShowFilters(!showFilters)} 
            className="flex items-center bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
          >
            <Filter size={16} className="mr-1" />
            Filtres
            <ChevronDown size={16} className="ml-1" />
          </button>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Rechercher une patiente..." 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)} 
              className="pl-9 pr-3 py-1.5 border border-gray-200 rounded-lg text-sm w-64 focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent" 
            />
          </div>
        </div>
      </div>

      {showFilters && (
        <div className="bg-gray-50 p-4 rounded-lg flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Statut
            </label>
            <select 
              value={filterStatus} 
              onChange={e => setFilterStatus(e.target.value as any)} 
              className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
            >
              <option value="all">Toutes les patientes</option>
              <option value="high-risk">Grossesses à risque</option>
              <option value="normal">Grossesses normales</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Trimestre
            </label>
            <select 
              value={trimesterFilter || ''} 
              onChange={e => setTrimesterFilter(e.target.value ? parseInt(e.target.value) : null)} 
              className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
            >
              <option value="">Tous les trimestres</option>
              <option value="1">1er trimestre</option>
              <option value="2">2ème trimestre</option>
              <option value="3">3ème trimestre</option>
            </select>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Patiente
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Statut
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Progression
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Dernière consultation
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Alertes
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredPatients.length > 0 ? (
              filteredPatients.map(patient => {
                const alerts = getPatientAlerts(patient.id);
                const lastConsultation = getLastConsultationDate(patient.id);
                const trimester = patient.weeksPregant ? 
                  patient.weeksPregant <= 13 ? 1 : 
                  patient.weeksPregant <= 26 ? 2 : 3 : null;
                
                return (
                  <tr key={patient.id} className="hover:bg-gray-50 cursor-pointer">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3 font-bold">
                          {patient.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">
                            {patient.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {patient.phone || patient.email || 'Pas de contact'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {patient.isHighRisk ? (
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                          <AlertTriangle size={12} className="mr-1" /> À risque
                        </span>
                      ) : (
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          <CheckCircle size={12} className="mr-1" /> Normal
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {patient.weeksPregant} semaines{' '}
                        {trimester && `(${trimester}e trimestre)`}
                      </div>
                      <div className="text-xs text-gray-500">
                        {patient.dueDate ? 
                          `DPA: ${new Date(patient.dueDate).toLocaleDateString('fr-FR')}` : 
                          'Date non définie'
                        }
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {lastConsultation ? 
                        new Date(lastConsultation).toLocaleDateString('fr-FR') : 
                        'Aucune consultation'
                      }
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {alerts.length > 0 ? (
                        <div className="flex items-center">
                          <Bell size={16} className="text-orange-500 mr-1" />
                          <span className="text-sm text-orange-600 font-medium">
                            {alerts.length} alerte(s)
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-500">
                          Aucune alerte
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button 
                        onClick={() => handleViewPatient(patient.id)}
                        className="text-blue-600 hover:text-blue-900 mr-3 flex items-center"
                      >
                        <Eye size={16} className="mr-1" />
                        Voir dossier
                      </button>
                      <button className="text-green-600 hover:text-green-900 flex items-center">
                        <Plus size={16} className="mr-1" />
                        Prescrire
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                  {searchTerm || filterStatus !== 'all' || trimesterFilter !== null
                    ? 'Aucune patiente ne correspond aux critères de recherche'
                    : 'Aucune patiente assignée'
                  }
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {filteredPatients.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-5 w-5 text-blue-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">
                Résumé du suivi
              </h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>
                  {filteredPatients.length} patiente(s) - 
                  {filteredPatients.filter(p => p.isHighRisk).length} à risque - 
                  {filteredPatients.filter(p => !p.isHighRisk).length} normale(s)
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}