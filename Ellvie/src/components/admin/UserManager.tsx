import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, User, Shield } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getPatients, getDoctors, getAdmins } from '../../utils/localStorage';
import type { Patient, Doctor, User as UserType } from '../../utils/localStorage';

export function UserManager() {
  const { currentUser } = useApp();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [admins, setAdmins] = useState<UserType[]>([]);
  const [activeTab, setActiveTab] = useState<'patients' | 'doctors' | 'admins'>('patients');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setPatients(getPatients());
    setDoctors(getDoctors());
    setAdmins(getAdmins());
  };

  const getFilteredUsers = () => {
    const users = activeTab === 'patients' ? patients : activeTab === 'doctors' ? doctors : admins;
    return users.filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'patient': return '👤';
      case 'doctor': return '👨‍⚕️';
      case 'admin': return '🛡️';
      default: return '👤';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'patient': return 'bg-blue-100 text-blue-800';
      case 'doctor': return 'bg-green-100 text-green-800';
      case 'admin': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-[#1E40AF]">
          Gestion des Utilisateurs
        </h2>
        <button className="bg-[#3B82F6] text-white px-4 py-2 rounded-lg hover:bg-[#2563EB] transition-colors flex items-center">
          <Plus size={16} className="mr-2" />
          Nouvel utilisateur
        </button>
      </div>

      {/* Onglets */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('patients')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'patients'
              ? 'bg-white text-[#1E40AF] shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          <User size={16} />
          <span>Patients ({patients.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('doctors')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'doctors'
              ? 'bg-white text-[#1E40AF] shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          <Shield size={16} />
          <span>Médecins ({doctors.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('admins')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'admins'
              ? 'bg-white text-[#1E40AF] shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          <Shield size={16} />
          <span>Administrateurs ({admins.length})</span>
        </button>
      </div>

      {/* Recherche */}
      <div className="mb-6">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un utilisateur..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
          />
        </div>
      </div>

      {/* Liste des utilisateurs */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilisateur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rôle
                </th>
                {activeTab === 'patients' && (
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Semaine de grossesse
                  </th>
                )}
                {activeTab === 'doctors' && (
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Spécialité
                  </th>
                )}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {getFilteredUsers().map(user => (
                <tr key={user.id}>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold mr-3">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {user.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          ID: {user.id}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {user.email || 'Non renseigné'}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="mr-2">{getRoleIcon(user.role)}</span>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(user.role)}`}>
                        {user.role === 'patient' ? 'Patient' : user.role === 'doctor' ? 'Médecin' : 'Admin'}
                      </span>
                    </div>
                  </td>
                  {activeTab === 'patients' && (
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {(user as Patient).weeksPregant || 'Non renseigné'} semaines
                    </td>
                  )}
                  {activeTab === 'doctors' && (
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {(user as Doctor).specialty || 'Non renseigné'}
                    </td>
                  )}
                  <td className="px-6 py-4 text-sm font-medium">
                    <button className="text-[#3B82F6] hover:text-[#2563EB] mr-3">
                      <Edit size={16} />
                    </button>
                    {user.id !== currentUser?.id && (
                      <button className="text-red-600 hover:text-red-800">
                        <Trash2 size={16} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {getFilteredUsers().length === 0 && (
        <div className="text-center py-8">
          <User size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">
            {searchTerm 
              ? 'Aucun utilisateur ne correspond à votre recherche'
              : `Aucun ${activeTab === 'patients' ? 'patient' : activeTab === 'doctors' ? 'médecin' : 'administrateur'} disponible`
            }
          </p>
        </div>
      )}
    </div>
  );
} 