import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { UserManagement } from '../components/admin/UserManagement';
import { SystemStats } from '../components/admin/SystemStats';
import { AppSettings } from '../components/admin/AppSettings';
import { SuperAdminPanel } from '../components/admin/SuperAdminPanel';
import { ChatbotManager } from '../components/admin/ChatbotManager';
import { Settings, Users, BarChart2, ArrowLeft, Shield, MessageCircle } from 'lucide-react';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
export function AdminDashboard() {
  const navigate = useNavigate();
  const {
    currentUser,
    switchToDoctor,
    switchToAdmin
  } = useApp();
  const [activeTab, setActiveTab] = useState(currentUser?.role === 'admin' ? 'superadmin' : 'users');
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const handleBackToDoctor = () => {
    setShowExitConfirm(true);
  };
  const confirmBackToDoctor = () => {
    // Si l'utilisateur actuel est un admin, rester sur l'ID '3'
    // Sinon, revenir au médecin régulier (ID '2')
    if (currentUser?.role === 'admin') {
      switchToAdmin('3');
      navigate('/admin');
    } else {
      switchToDoctor('2');
      navigate('/admin');
    }
    setShowExitConfirm(false);
  };
  return <div className="px-4 pt-2 pb-6">
      <div className="flex items-center justify-between mb-6 mt-2">
        <div className="flex items-center">
          <button onClick={handleBackToDoctor} className="mr-3 bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-colors" aria-label="Retour">
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold text-[#1E40AF]">
            {currentUser?.role === 'admin' ? 'Administration Système' : 'Tableau de bord médecin'}
          </h1>
        </div>
        <div className={`${currentUser?.role === 'admin' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'} px-3 py-1 rounded-full text-sm font-medium`}>
          {currentUser?.role === 'admin' ? 'Mode Admin' : 'Mode Médecin'}
        </div>
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-[#1E40AF]">
            Tableau de bord administrateur
          </h2>
          <span className="text-sm text-gray-500">
            {new Date().toLocaleDateString('fr-FR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })}
          </span>
        </div>
        <p className="text-gray-600 mb-4">
          Bienvenue dans l'interface d'administration. Vous pouvez gérer les
          utilisateurs, consulter les statistiques et configurer l'application.
        </p>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-100 transition-colors" onClick={() => setActiveTab('users')}>
            <Users size={24} className="text-blue-600 mb-2" />
            <span className="font-medium text-blue-800">Utilisateurs</span>
          </div>
          <div className="bg-green-50 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-green-100 transition-colors" onClick={() => setActiveTab('stats')}>
            <BarChart2 size={24} className="text-green-600 mb-2" />
            <span className="font-medium text-green-800">Statistiques</span>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-purple-100 transition-colors" onClick={() => setActiveTab('settings')}>
            <Settings size={24} className="text-purple-600 mb-2" />
            <span className="font-medium text-purple-800">Paramètres</span>
          </div>
        </div>
        {currentUser?.role === 'admin' && (
          <>
            <div className="mt-4 bg-purple-50 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-purple-100 transition-colors" onClick={() => setActiveTab('superadmin')}>
              <Shield size={24} className="text-purple-600 mb-2" />
              <span className="font-medium text-purple-800">
                Administration Système
              </span>
            </div>
            <div className="mt-4 bg-orange-50 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-orange-100 transition-colors" onClick={() => setActiveTab('chatbot')}>
              <MessageCircle size={24} className="text-orange-600 mb-2" />
              <span className="font-medium text-orange-800">
                Gestion Chatbot
              </span>
            </div>
          </>
        )}
      </div>
      <div className="flex border-b mb-6 overflow-x-auto">
        <button className={`py-2 px-4 font-medium ${activeTab === 'users' ? 'text-[#3B82F6] border-b-2 border-[#3B82F6]' : 'text-gray-500'}`} onClick={() => setActiveTab('users')}>
          <div className="flex items-center">
            <Users size={16} className="mr-1" />
            Utilisateurs
          </div>
        </button>
        <button className={`py-2 px-4 font-medium ${activeTab === 'stats' ? 'text-[#3B82F6] border-b-2 border-[#3B82F6]' : 'text-gray-500'}`} onClick={() => setActiveTab('stats')}>
          <div className="flex items-center">
            <BarChart2 size={16} className="mr-1" />
            Statistiques
          </div>
        </button>
        <button className={`py-2 px-4 font-medium ${activeTab === 'settings' ? 'text-[#3B82F6] border-b-2 border-[#3B82F6]' : 'text-gray-500'}`} onClick={() => setActiveTab('settings')}>
          <div className="flex items-center">
            <Settings size={16} className="mr-1" />
            Paramètres
          </div>
        </button>
        {currentUser?.role === 'admin' && <button className={`py-2 px-4 font-medium ${activeTab === 'superadmin' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-500'}`} onClick={() => setActiveTab('superadmin')}>
            <div className="flex items-center">
              <Shield size={16} className="mr-1" />
              Admin
            </div>
          </button>}
        {currentUser?.role === 'admin' && <button className={`py-2 px-4 font-medium ${activeTab === 'chatbot' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-500'}`} onClick={() => setActiveTab('chatbot')}>
            <div className="flex items-center">
              <MessageCircle size={16} className="mr-1" />
              Chatbot
            </div>
          </button>}
      </div>
      {activeTab === 'users' && <UserManagement />}
      {activeTab === 'stats' && <SystemStats />}
      {activeTab === 'settings' && <AppSettings />}
      {activeTab === 'superadmin' && <SuperAdminPanel />}
      {activeTab === 'chatbot' && <ChatbotManager />}
      <ConfirmDialog isOpen={showExitConfirm} onClose={() => setShowExitConfirm(false)} onConfirm={confirmBackToDoctor} title="Quitter le mode administrateur" message="Voulez-vous quitter le mode administrateur ?" confirmText="Quitter" cancelText="Annuler" confirmButtonClass="bg-blue-500 hover:bg-blue-600" />
    </div>;
}