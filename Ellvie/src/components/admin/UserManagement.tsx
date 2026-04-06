import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { User, Patient, Doctor } from '../../utils/localStorage';
export function UserManagement() {
  const {
    patients,
    doctors
  } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddUserForm, setShowAddUserForm] = useState(false);
  const [selectedUserType, setSelectedUserType] = useState<'all' | 'patients' | 'doctors'>('all');
  const [editingUser, setEditingUser] = useState<User | null>(null);
  // Combine patients and doctors
  const allUsers: User[] = [...patients, ...doctors];
  // Filter users based on search and type
  const filteredUsers = allUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email && user.email.toLowerCase().includes(searchTerm.toLowerCase());
    if (selectedUserType === 'all') return matchesSearch;
    if (selectedUserType === 'patients') return user.role === 'patient' && matchesSearch;
    if (selectedUserType === 'doctors') return user.role === 'doctor' && matchesSearch;
    return matchesSearch;
  });
  const handleAddUser = () => {
    setShowAddUserForm(true);
    setEditingUser(null);
  };
  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setShowAddUserForm(true);
  };
  const handleDeleteUser = (userId: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ? Cette action est irréversible.')) {
      // Implement delete functionality here
      alert('Fonctionnalité de suppression à implémenter');
    }
  };
  const handleCloseForm = () => {
    setShowAddUserForm(false);
    setEditingUser(null);
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-[#1E40AF]">
          Gestion des utilisateurs
        </h2>
        <button onClick={handleAddUser} className="bg-[#3B82F6] text-white px-4 py-2 rounded-lg flex items-center">
          <Plus size={18} className="mr-1" />
          Ajouter un utilisateur
        </button>
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <div className="flex justify-between mb-4">
          <div className="flex items-center relative w-64">
            <input type="text" placeholder="Rechercher un utilisateur..." className="pl-9 pr-4 py-2 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            <Search size={18} className="absolute left-3 text-gray-400" />
          </div>
          <div className="flex border rounded-lg overflow-hidden">
            <button className={`px-4 py-2 ${selectedUserType === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-100'}`} onClick={() => setSelectedUserType('all')}>
              Tous
            </button>
            <button className={`px-4 py-2 ${selectedUserType === 'patients' ? 'bg-blue-500 text-white' : 'bg-gray-100'}`} onClick={() => setSelectedUserType('patients')}>
              Patients
            </button>
            <button className={`px-4 py-2 ${selectedUserType === 'doctors' ? 'bg-blue-500 text-white' : 'bg-gray-100'}`} onClick={() => setSelectedUserType('doctors')}>
              Médecins
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nom
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rôle
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Détails
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map(user => <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-[#DBEAFE] flex items-center justify-center text-[#3B82F6] font-bold mr-3">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="text-sm font-medium text-gray-900">
                        {user.name}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.email || 'Non renseigné'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === 'patient' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                      {user.role === 'patient' ? 'Patient' : 'Médecin'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.role === 'patient' ? (user as Patient).isHighRisk ? '⚠️ À risque' : 'Normal' : (user as Doctor).specialty || 'Spécialité non définie'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleEditUser(user)} className="text-indigo-600 hover:text-indigo-900 mr-3">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => handleDeleteUser(user.id)} className="text-red-600 hover:text-red-900">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
        {filteredUsers.length === 0 && <div className="text-center py-10 text-gray-500">
            Aucun utilisateur trouvé
          </div>}
      </div>
      {showAddUserForm && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-[#1E40AF] mb-4">
              {editingUser ? 'Modifier un utilisateur' : 'Ajouter un utilisateur'}
            </h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom
                </label>
                <input type="text" className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" defaultValue={editingUser?.name || ''} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input type="email" className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" defaultValue={editingUser?.email || ''} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Rôle
                </label>
                <select className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" defaultValue={editingUser?.role || 'patient'}>
                  <option value="patient">Patient</option>
                  <option value="doctor">Médecin</option>
                </select>
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={handleCloseForm} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                  Annuler
                </button>
                <button type="button" className="px-4 py-2 bg-[#3B82F6] text-white rounded-lg hover:bg-blue-600">
                  {editingUser ? 'Mettre à jour' : 'Ajouter'}
                </button>
              </div>
            </form>
          </div>
        </div>}
    </div>;
}