import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Plus, Trash2 } from 'lucide-react';
interface TreatmentPlanFormProps {
  patientId: string;
  onClose: () => void;
  onSave: (plan: any) => void;
}
export function TreatmentPlanForm({
  patientId,
  onClose,
  onSave
}: TreatmentPlanFormProps) {
  const {
    doctorData,
    getPatientById
  } = useApp();
  const patient = getPatientById(patientId);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    objectives: [''],
    tasks: [{
      title: '',
      frequency: 'daily',
      instructions: ''
    }],
    followUpFrequency: 'weekly',
    medications: [{
      name: '',
      dosage: '',
      frequency: '',
      duration: ''
    }],
    dietaryRecommendations: '',
    activityRecommendations: '',
    additionalNotes: ''
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  const handleObjectiveChange = (index: number, value: string) => {
    const newObjectives = [...formData.objectives];
    newObjectives[index] = value;
    setFormData({
      ...formData,
      objectives: newObjectives
    });
  };
  const addObjective = () => {
    setFormData({
      ...formData,
      objectives: [...formData.objectives, '']
    });
  };
  const removeObjective = (index: number) => {
    const newObjectives = [...formData.objectives];
    newObjectives.splice(index, 1);
    setFormData({
      ...formData,
      objectives: newObjectives
    });
  };
  const handleTaskChange = (index: number, field: string, value: string) => {
    const newTasks = [...formData.tasks];
    newTasks[index] = {
      ...newTasks[index],
      [field]: value
    };
    setFormData({
      ...formData,
      tasks: newTasks
    });
  };
  const addTask = () => {
    setFormData({
      ...formData,
      tasks: [...formData.tasks, {
        title: '',
        frequency: 'daily',
        instructions: ''
      }]
    });
  };
  const removeTask = (index: number) => {
    const newTasks = [...formData.tasks];
    newTasks.splice(index, 1);
    setFormData({
      ...formData,
      tasks: newTasks
    });
  };
  const handleMedicationChange = (index: number, field: string, value: string) => {
    const newMedications = [...formData.medications];
    newMedications[index] = {
      ...newMedications[index],
      [field]: value
    };
    setFormData({
      ...formData,
      medications: newMedications
    });
  };
  const addMedication = () => {
    setFormData({
      ...formData,
      medications: [...formData.medications, {
        name: '',
        dosage: '',
        frequency: '',
        duration: ''
      }]
    });
  };
  const removeMedication = (index: number) => {
    const newMedications = [...formData.medications];
    newMedications.splice(index, 1);
    setFormData({
      ...formData,
      medications: newMedications
    });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const treatmentPlan = {
      id: Date.now().toString(),
      ...formData,
      patientId,
      doctorId: doctorData?.id,
      createdAt: new Date().toISOString(),
      status: 'active'
    };
    onSave(treatmentPlan);
    onClose();
  };
  return <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-5 w-full max-w-4xl max-h-[90vh] overflow-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-[#1E40AF]">
            Créer un plan de suivi personnalisé
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:bg-gray-100 p-1 rounded-full">
            <X size={20} />
          </button>
        </div>
        {patient && <div className="bg-blue-50 p-3 rounded-lg mb-4 flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3 font-bold">
              {patient.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <p className="font-medium">{patient.name}</p>
              <p className="text-sm text-gray-600">
                {patient.weeksPregant} semaines •
                {patient.dueDate ? ` DPA: ${new Date(patient.dueDate).toLocaleDateString('fr-FR')}` : ' Date non définie'}
                {patient.isHighRisk && ' • ⚠️ Grossesse à risque'}
              </p>
            </div>
          </div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Titre du plan
              </label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ex: Plan de suivi pour grossesse à risque" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date de début
                </label>
                <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date de fin
                </label>
                <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea name="description" value={formData.description} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" rows={2} placeholder="Description générale du plan de suivi"></textarea>
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Objectifs
              </label>
              <button type="button" onClick={addObjective} className="text-blue-600 text-sm flex items-center">
                <Plus size={16} className="mr-1" /> Ajouter un objectif
              </button>
            </div>
            {formData.objectives.map((objective, index) => <div key={index} className="flex items-center mb-2">
                <input type="text" value={objective} onChange={e => handleObjectiveChange(index, e.target.value)} className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ex: Stabiliser la tension artérielle" />
                {formData.objectives.length > 1 && <button type="button" onClick={() => removeObjective(index)} className="ml-2 text-red-500 p-1 rounded-md hover:bg-red-50">
                    <Trash2 size={18} />
                  </button>}
              </div>)}
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Tâches prescrites
              </label>
              <button type="button" onClick={addTask} className="text-blue-600 text-sm flex items-center">
                <Plus size={16} className="mr-1" /> Ajouter une tâche
              </button>
            </div>
            {formData.tasks.map((task, index) => <div key={index} className="p-3 border border-gray-200 rounded-lg mb-3">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Titre
                    </label>
                    <input type="text" value={task.title} onChange={e => handleTaskChange(index, 'title', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ex: Mesurer la tension artérielle" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Fréquence
                    </label>
                    <select value={task.frequency} onChange={e => handleTaskChange(index, 'frequency', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="daily">Quotidienne</option>
                      <option value="weekly">Hebdomadaire</option>
                      <option value="monthly">Mensuelle</option>
                      <option value="custom">Personnalisée</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    {formData.tasks.length > 1 && <button type="button" onClick={() => removeTask(index)} className="ml-auto text-red-500 p-1 rounded-md hover:bg-red-50">
                        <Trash2 size={18} />
                      </button>}
                  </div>
                </div>
                <div className="mt-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Instructions
                  </label>
                  <textarea value={task.instructions} onChange={e => handleTaskChange(index, 'instructions', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" rows={2} placeholder="Instructions détaillées pour réaliser cette tâche"></textarea>
                </div>
              </div>)}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fréquence de suivi
            </label>
            <select name="followUpFrequency" value={formData.followUpFrequency} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="weekly">Hebdomadaire</option>
              <option value="biweekly">Bi-hebdomadaire</option>
              <option value="monthly">Mensuelle</option>
              <option value="custom">Personnalisée</option>
            </select>
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Médications
              </label>
              <button type="button" onClick={addMedication} className="text-blue-600 text-sm flex items-center">
                <Plus size={16} className="mr-1" /> Ajouter une médication
              </button>
            </div>
            {formData.medications.map((medication, index) => <div key={index} className="p-3 border border-gray-200 rounded-lg mb-3">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Nom
                    </label>
                    <input type="text" value={medication.name} onChange={e => handleMedicationChange(index, 'name', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ex: Acide folique" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Dosage
                    </label>
                    <input type="text" value={medication.dosage} onChange={e => handleMedicationChange(index, 'dosage', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ex: 5mg" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Fréquence
                    </label>
                    <input type="text" value={medication.frequency} onChange={e => handleMedicationChange(index, 'frequency', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ex: 1 fois par jour" />
                  </div>
                  <div className="flex items-end">
                    {formData.medications.length > 1 && <button type="button" onClick={() => removeMedication(index)} className="ml-auto text-red-500 p-1 rounded-md hover:bg-red-50">
                        <Trash2 size={18} />
                      </button>}
                  </div>
                </div>
                <div className="mt-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Durée
                  </label>
                  <input type="text" value={medication.duration} onChange={e => handleMedicationChange(index, 'duration', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ex: Jusqu'à l'accouchement" />
                </div>
              </div>)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Recommandations alimentaires
              </label>
              <textarea name="dietaryRecommendations" value={formData.dietaryRecommendations} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" rows={3} placeholder="Recommandations concernant l'alimentation"></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Recommandations d'activité
              </label>
              <textarea name="activityRecommendations" value={formData.activityRecommendations} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" rows={3} placeholder="Recommandations concernant l'activité physique"></textarea>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes additionnelles
            </label>
            <textarea name="additionalNotes" value={formData.additionalNotes} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" rows={3} placeholder="Informations complémentaires pour ce plan de suivi"></textarea>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              Annuler
            </button>
            <button type="submit" className="px-4 py-2 bg-[#3B82F6] text-white rounded-lg hover:bg-blue-600">
              Enregistrer le plan
            </button>
          </div>
        </form>
      </div>
    </div>;
}