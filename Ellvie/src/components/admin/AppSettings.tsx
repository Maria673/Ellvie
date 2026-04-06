import React, { useState } from 'react';
import { Save, X } from 'lucide-react';
export function AppSettings() {
  const [settings, setSettings] = useState({
    appointmentReminders: true,
    autoConfirmAppointments: false,
    allowPatientRegistration: true,
    highRiskNotifications: true,
    dataRetentionDays: 365,
    appointmentTimeSlotMinutes: 30,
    systemMaintenanceMode: false
  });
  const handleToggle = (setting: string) => {
    setSettings({
      ...settings,
      [setting]: !settings[setting as keyof typeof settings]
    });
  };
  const handleInputChange = (setting: string, value: string | number) => {
    setSettings({
      ...settings,
      [setting]: value
    });
  };
  const handleSaveSettings = () => {
    // In a real application, this would save to a database or local storage
    alert('Paramètres enregistrés avec succès!');
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-[#1E40AF]">
          Paramètres de l'application
        </h2>
        <button onClick={handleSaveSettings} className="bg-[#3B82F6] text-white px-4 py-2 rounded-lg flex items-center">
          <Save size={18} className="mr-1" />
          Enregistrer les modifications
        </button>
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h3 className="text-lg font-semibold text-[#1E40AF] mb-4">
          Paramètres généraux
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2 border-b">
            <div>
              <h4 className="font-medium">Rappels de rendez-vous</h4>
              <p className="text-sm text-gray-500">
                Envoyer des rappels automatiques pour les rendez-vous
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.appointmentReminders} onChange={() => handleToggle('appointmentReminders')} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between py-2 border-b">
            <div>
              <h4 className="font-medium">Confirmation automatique</h4>
              <p className="text-sm text-gray-500">
                Confirmer automatiquement les rendez-vous créés par les médecins
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.autoConfirmAppointments} onChange={() => handleToggle('autoConfirmAppointments')} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between py-2 border-b">
            <div>
              <h4 className="font-medium">Inscription des patients</h4>
              <p className="text-sm text-gray-500">
                Autoriser les patients à s'inscrire eux-mêmes
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.allowPatientRegistration} onChange={() => handleToggle('allowPatientRegistration')} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between py-2 border-b">
            <div>
              <h4 className="font-medium">Notifications de risque</h4>
              <p className="text-sm text-gray-500">
                Envoyer des notifications pour les patients à risque
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.highRiskNotifications} onChange={() => handleToggle('highRiskNotifications')} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between py-2 border-b">
            <div>
              <h4 className="font-medium">Mode maintenance</h4>
              <p className="text-sm text-gray-500">
                Activer le mode maintenance (seuls les administrateurs peuvent
                se connecter)
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.systemMaintenanceMode} onChange={() => handleToggle('systemMaintenanceMode')} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between py-2 border-b">
            <div>
              <h4 className="font-medium">Conservation des données (jours)</h4>
              <p className="text-sm text-gray-500">
                Durée de conservation des données inactives
              </p>
            </div>
            <input type="number" className="w-24 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" value={settings.dataRetentionDays} onChange={e => handleInputChange('dataRetentionDays', parseInt(e.target.value))} min="30" max="3650" />
          </div>
          <div className="flex items-center justify-between py-2 border-b">
            <div>
              <h4 className="font-medium">Durée des créneaux (minutes)</h4>
              <p className="text-sm text-gray-500">
                Durée par défaut des créneaux de rendez-vous
              </p>
            </div>
            <select className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" value={settings.appointmentTimeSlotMinutes} onChange={e => handleInputChange('appointmentTimeSlotMinutes', parseInt(e.target.value))}>
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="45">45 minutes</option>
              <option value="60">60 minutes</option>
            </select>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h3 className="text-lg font-semibold text-[#1E40AF] mb-4">
          Actions système
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="p-3 border border-orange-200 bg-orange-50 rounded-xl text-orange-700 hover:bg-orange-100 transition-colors">
            Vider le cache système
          </button>
          <button className="p-3 border border-blue-200 bg-blue-50 rounded-xl text-blue-700 hover:bg-blue-100 transition-colors">
            Sauvegarder la base de données
          </button>
          <button className="p-3 border border-green-200 bg-green-50 rounded-xl text-green-700 hover:bg-green-100 transition-colors">
            Générer un rapport d'activité
          </button>
          <button className="p-3 border border-red-200 bg-red-50 rounded-xl text-red-700 hover:bg-red-100 transition-colors">
            Réinitialiser l'application
          </button>
        </div>
      </div>
    </div>;
}