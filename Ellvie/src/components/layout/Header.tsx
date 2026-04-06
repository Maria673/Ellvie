import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { LogOut, FileText, Settings } from 'lucide-react';

interface HeaderProps {
  onLogout: () => void;
}

export function Header({
  onLogout
}: HeaderProps) {
  const navigate = useNavigate();
  const {
    currentUser,
    isAdmin
  } = useApp();

  const goToAdminDashboard = () => {
    navigate('/admin');
  };

  const goToHealthRecord = () => {
    navigate('/admin/health-record');
  };

  const getRoleDisplay = () => {
    if (!currentUser) return '';
    switch (currentUser.role) {
      case 'admin':
        return 'Admin';
      case 'doctor':
        return 'Médecin';
      case 'patient':
        return 'Patient';
      default:
        return '';
    }
  };

  const getRoleColor = () => {
    if (!currentUser) return 'text-[#3B82F6]';
    switch (currentUser.role) {
      case 'admin':
        return 'text-purple-600';
      case 'doctor':
        return 'text-green-600';
      case 'patient':
        return 'text-[#3B82F6]';
      default:
        return 'text-[#3B82F6]';
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-10 bg-transparent flex justify-between items-center p-4">
      <div className={`font-bold text-2xl ${getRoleColor()}`}>
        Ellevie{' '}
        {getRoleDisplay() && <span className="text-sm font-normal">({getRoleDisplay()})</span>}
      </div>
      
      <div className="flex items-center gap-2">
        {isAdmin && (
          <>
            <button 
              onClick={goToHealthRecord} 
              className="bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-colors" 
              aria-label="Carnet de santé"
            >
              <FileText size={20} className="text-gray-600" />
            </button>
            <button 
              onClick={goToAdminDashboard} 
              className="bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-colors" 
              aria-label="Administration"
            >
              <Settings size={20} className="text-gray-600" />
            </button>
          </>
        )}
        
        <button 
          onClick={onLogout} 
          className="text-gray-500 hover:text-red-500 p-2 rounded-full hover:bg-gray-100 transition-colors" 
          aria-label="Se déconnecter"
        >
          <LogOut size={20} />
        </button>
        
        <div className={`h-10 w-10 rounded-full ${getRoleColor().replace('text-', 'bg-')} bg-opacity-20 flex items-center justify-center border-2 ${getRoleColor().replace('text-', 'border-')}`}>
          <span className={`${getRoleColor()} font-semibold text-sm`}>
            {currentUser ? currentUser.name.split(' ').map(n => n[0]).join('') : 'U'}
          </span>
        </div>
      </div>
    </header>
  );
}