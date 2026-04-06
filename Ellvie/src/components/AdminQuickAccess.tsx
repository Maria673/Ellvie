import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Shield, User, Stethoscope } from 'lucide-react';

export function AdminQuickAccess() {
  const navigate = useNavigate();
  const { switchToAdmin, switchToDoctor, switchToPatient } = useApp();

  const handleAdminAccess = () => {
    switchToAdmin('3');
    navigate('/admin');
  };

  const handleDoctorAccess = () => {
    switchToDoctor('2');
    navigate('/doctor');
  };

  const handlePatientAccess = () => {
    switchToPatient('1');
    navigate('/');
  };

  return (
    <div className="fixed bottom-24 right-4 z-20 flex flex-col gap-2">
      {/* Bouton Patient */}
      <button 
        onClick={handlePatientAccess} 
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-3 shadow-lg transition-colors" 
        aria-label="Accès patient" 
        title="Accès patient"
      >
        <User size={20} />
      </button>
      
      {/* Bouton Médecin */}
      <button 
        onClick={handleDoctorAccess} 
        className="bg-green-600 hover:bg-green-700 text-white rounded-full p-3 shadow-lg transition-colors" 
        aria-label="Accès médecin" 
        title="Accès médecin"
      >
        <Stethoscope size={20} />
      </button>
      
      {/* Bouton Admin */}
      <button 
        onClick={handleAdminAccess} 
        className="bg-purple-600 hover:bg-purple-700 text-white rounded-full p-3 shadow-lg transition-colors" 
        aria-label="Accès administrateur" 
        title="Accès administrateur"
      >
        <Shield size={20} />
      </button>
    </div>
  );
}