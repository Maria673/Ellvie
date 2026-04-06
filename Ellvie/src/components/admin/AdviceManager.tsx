import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, Filter, MessageCircle, BarChart3 } from 'lucide-react';
import { 
  getAdvice, 
  addAdvice, 
  updateAdvice, 
  deleteAdvice
} from '../../utils/localStorage';
import type { Advice } from '../../utils/localStorage';

export function AdviceManager() {
  const [advice, setAdvice] = useState<Advice[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showForm, setShowForm] = useState(false);
  const [editingAdvice, setEditingAdvice] = useState<Advice | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    content: '',
    category: 'wellbeing' as Advice['category'],
    weekRange: { start: 1, end: 40 },
    imageUrl: '',
    isActive: true
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setAdvice(getAdvice());
  };

  const filteredAdvice = advice.filter(a => {
    const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         a.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || a.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAdvice) {
      updateAdvice(editingAdvice.id, formData);
    } else {
      addAdvice(formData);
    }
    loadData();
    resetForm();
  };

  const handleEdit = (adviceItem: Advice) => {
    setEditingAdvice(adviceItem);
    setFormData({
      title: adviceItem.title,
      summary: adviceItem.summary,
      content: adviceItem.content,
      category: adviceItem.category,
      weekRange: adviceItem.weekRange || { start: 1, end: 40 },
      imageUrl: adviceItem.imageUrl || '',
      isActive: adviceItem.isActive
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce conseil ?')) {
      deleteAdvice(id);
      loadData();
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      summary: '',
      content: '',
      category: 'wellbeing',
      weekRange: { start: 1, end: 40 },
      imageUrl: '',
      isActive: true
    });
    setEditingAdvice(null);
    setShowForm(false);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'nutrition': return '🍎';
      case 'sleep': return '😴';
      case 'activity': return '🚶‍♀️';
      case 'wellbeing': return '🧘‍♀️';
      case 'medical': return '🏥';
      default: return '💡';
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-[#1E40AF]">
          Gestion des Conseils
        </h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-[#3B82F6] text-white px-4 py-2 rounded-lg hover:bg-[#2563EB] transition-colors flex items-center"
        >
          <Plus size={16} className="mr-2" />
          Nouveau conseil
        </button>
      </div>

      {/* Filtres */}
      <div className="flex space-x-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un conseil..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
            />
          </div>
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
        >
          <option value="all">Toutes les catégories</option>
          <option value="nutrition">Nutrition</option>
          <option value="sleep">Sommeil</option>
          <option value="activity">Activité</option>
          <option value="wellbeing">Bien-être</option>
          <option value="medical">Médical</option>
        </select>
      </div>

      {/* Formulaire */}
      {showForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-medium mb-4">
            {editingAdvice ? 'Modifier le conseil' : 'Nouveau conseil'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Titre
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Catégorie
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value as Advice['category']})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
                >
                  <option value="nutrition">Nutrition</option>
                  <option value="sleep">Sommeil</option>
                  <option value="activity">Activité</option>
                  <option value="wellbeing">Bien-être</option>
                  <option value="medical">Médical</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Résumé
              </label>
              <input
                type="text"
                value={formData.summary}
                onChange={(e) => setFormData({...formData, summary: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contenu
              </label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
                required
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Semaine début
                </label>
                <input
                  type="number"
                  min="1"
                  max="40"
                  value={formData.weekRange.start}
                  onChange={(e) => setFormData({
                    ...formData, 
                    weekRange: {...formData.weekRange, start: parseInt(e.target.value)}
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Semaine fin
                </label>
                <input
                  type="number"
                  min="1"
                  max="40"
                  value={formData.weekRange.end}
                  onChange={(e) => setFormData({
                    ...formData, 
                    weekRange: {...formData.weekRange, end: parseInt(e.target.value)}
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL image
                </label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isActive"
                checked={formData.isActive}
                onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                className="mr-2"
              />
              <label htmlFor="isActive" className="text-sm text-gray-700">
                Actif
              </label>
            </div>
            <div className="flex space-x-3">
              <button
                type="submit"
                className="bg-[#3B82F6] text-white px-4 py-2 rounded-lg hover:bg-[#2563EB] transition-colors"
              >
                {editingAdvice ? 'Modifier' : 'Créer'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Liste des conseils */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Titre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Catégorie
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Semaines
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAdvice.map(adviceItem => (
                <tr key={adviceItem.id}>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {adviceItem.title}
                      </div>
                      <div className="text-sm text-gray-500">
                        {adviceItem.summary}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="mr-2">{getCategoryIcon(adviceItem.category)}</span>
                      <span className="text-sm text-gray-900 capitalize">
                        {adviceItem.category}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {adviceItem.weekRange ? `${adviceItem.weekRange.start}-${adviceItem.weekRange.end}` : 'Toutes'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      adviceItem.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {adviceItem.isActive ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">
                    <button
                      onClick={() => handleEdit(adviceItem)}
                      className="text-[#3B82F6] hover:text-[#2563EB] mr-3"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(adviceItem.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredAdvice.length === 0 && (
        <div className="text-center py-8">
          <MessageCircle size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">
            {searchTerm || selectedCategory !== 'all' 
              ? 'Aucun conseil ne correspond à vos critères'
              : 'Aucun conseil disponible'
            }
          </p>
        </div>
      )}
    </div>
  );
} 