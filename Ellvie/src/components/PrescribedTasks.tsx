import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Apple, Activity, Pill, HeartPulse, ListTodo, CheckCircle, Circle } from 'lucide-react';
import { PrescribedTask, getPrescribedTasksByPatientId, toggleTaskCompletion } from '../utils/localStorage';

export function PrescribedTasks() {
  const {
    patientData,
    currentUser
  } = useApp();
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [tasks, setTasks] = useState<PrescribedTask[]>([]);

  useEffect(() => {
    if (patientData) {
      const patientTasks = getPrescribedTasksByPatientId(patientData.id);
      setTasks(patientTasks);
    }
  }, [patientData]);

  const handleToggleTask = (taskId: string) => {
    toggleTaskCompletion(taskId);
    // Reload tasks after toggle
    if (patientData) {
      const patientTasks = getPrescribedTasksByPatientId(patientData.id);
      setTasks(patientTasks);
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'pending') return !task.isCompleted;
    if (filter === 'completed') return task.isCompleted;
    return true;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'nutrition':
        return <Apple size={20} />;
      case 'exercise':
        return <Activity size={20} />;
      case 'medical':
        return <Pill size={20} />;
      case 'wellbeing':
        return <HeartPulse size={20} />;
      default:
        return <ListTodo size={20} />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'nutrition':
        return 'bg-green-100 text-green-800';
      case 'exercise':
        return 'bg-blue-100 text-blue-800';
      case 'medical':
        return 'bg-red-100 text-red-800';
      case 'wellbeing':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (!patientData) {
    return (
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <p className="text-gray-500 text-center">Aucune donnée patient disponible</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-[#1E40AF]">
          Tâches prescrites
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-lg text-sm ${
              filter === 'all' ? 'bg-[#3B82F6] text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            Toutes
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-3 py-1 rounded-lg text-sm ${
              filter === 'pending' ? 'bg-[#3B82F6] text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            En cours
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-3 py-1 rounded-lg text-sm ${
              filter === 'completed' ? 'bg-[#3B82F6] text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            Terminées
          </button>
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="text-center py-8">
          <ListTodo size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">
            {filter === 'all' 
              ? 'Aucune tâche prescrite pour le moment'
              : filter === 'pending'
              ? 'Aucune tâche en cours'
              : 'Aucune tâche terminée'
            }
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map(task => (
            <div
              key={task.id}
              className={`p-4 rounded-lg border ${
                task.isCompleted ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <button
                    onClick={() => handleToggleTask(task.id)}
                    className="mt-1"
                  >
                    {task.isCompleted ? (
                      <CheckCircle size={20} className="text-green-600" />
                    ) : (
                      <Circle size={20} className="text-gray-400" />
                    )}
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className={`font-medium ${
                        task.isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'
                      }`}>
                        {task.title}
                      </h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(task.category)}`}>
                        {task.category}
                      </span>
                    </div>
                    <p className={`text-sm mb-2 ${
                      task.isCompleted ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {task.description}
                    </p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>⏱️ {task.duration}</span>
                      <span>🔄 {task.frequency}</span>
                      <span>👨‍⚕️ {task.prescribedBy}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}