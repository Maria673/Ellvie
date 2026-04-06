import React, { useState, memo } from 'react';
import { useApp } from '../../context/AppContext';
import { UserPlus, Settings, Shield, Activity, Bell, Database, Server, Package } from 'lucide-react';
import { UserManager } from './UserManager';
import { AppointmentManager } from './AppointmentManager';
import { ChatbotManager } from './ChatbotManager';
import { AdviceManager } from './AdviceManager';
import { SystemStats } from './SystemStats';

export function SuperAdminPanel() {
  const {
    currentUser
  } = useApp();
  const [activeTab, setActiveTab] = useState<'stats' | 'users' | 'appointments' | 'chatbot' | 'advice'>('stats');

  const tabs = [
    { id: 'stats', label: 'Statistiques', icon: '📊' },
    { id: 'users', label: 'Utilisateurs', icon: '👥' },
    { id: 'appointments', label: 'Rendez-vous', icon: '📅' },
    { id: 'chatbot', label: 'Chatbot', icon: '🤖' },
    { id: 'advice', label: 'Conseils', icon: '💡' }
  ];

  // Si l'utilisateur n'est pas admin, ne pas afficher ce composant
  if (currentUser?.role !== 'admin') return null;
  return <div className="p-6">
      <h1 className="text-2xl font-bold text-[#1E40AF] mb-6">
        Administration Système
      </h1>

      {/* Navigation des onglets */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-[#1E40AF] shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Contenu des onglets */}
      <div className="bg-white rounded-lg shadow-sm">
        {activeTab === 'stats' && <SystemStats />}
        {activeTab === 'users' && <UserManager />}
        {activeTab === 'appointments' && <AppointmentManager />}
        {activeTab === 'chatbot' && <ChatbotManager />}
        {activeTab === 'advice' && <AdviceManager />}
      </div>
    </div>;
}