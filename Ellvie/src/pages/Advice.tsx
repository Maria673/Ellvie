import React, { useState, useEffect } from 'react';
import { AdviceCard } from '../components/AdviceCard';
import { PregnancyJourney } from '../components/PregnancyJourney';
import { PrescribedTasks } from '../components/PrescribedTasks';
import { WellbeingQuiz } from '../components/WellbeingQuiz';
import { useApp } from '../context/AppContext';
import { AudioPlayer } from '../components/AudioPlayer';
import { getAdviceByWeek, getAdviceByCategory } from '../utils/localStorage';
import type { Advice } from '../utils/localStorage';

export function Advice() {
  const {
    isAdmin,
    patientData
  } = useApp();
  const [showAllAdvice, setShowAllAdvice] = useState(false);
  const [weeklyAdvice, setWeeklyAdvice] = useState<Advice[]>([]);
  const [categoryAdvice, setCategoryAdvice] = useState<Advice[]>([]);

  useEffect(() => {
    if (patientData) {
      // Récupérer les conseils pour la semaine actuelle
      const weekAdvice = getAdviceByWeek(patientData.weeksPregant || 24);
      setWeeklyAdvice(weekAdvice);

      // Récupérer les conseils par catégorie
      const nutritionAdvice = getAdviceByCategory('nutrition');
      const activityAdvice = getAdviceByCategory('activity');
      const wellbeingAdvice = getAdviceByCategory('wellbeing');
      setCategoryAdvice([...nutritionAdvice, ...activityAdvice, ...wellbeingAdvice]);
    }
  }, [patientData]);

  const adviceCategories = [{
    id: 1,
    title: 'Alimentation',
    icon: '🍎',
    color: '#DBEAFE'
  }, {
    id: 2,
    title: 'Sommeil',
    icon: '😴',
    color: '#E0F2FE'
  }, {
    id: 3,
    title: 'Activité',
    icon: '🚶‍♀️',
    color: '#DCFCE7'
  }, {
    id: 4,
    title: 'Bien-être',
    icon: '🧘‍♀️',
    color: '#EFF6FF'
  }];

  return (
    <div className="px-4 pt-2 pb-6">
      <h1 className="text-2xl font-bold text-[#1E40AF] mb-4 mt-2">
        Conseils & Recommandations
      </h1>
      
      <AudioPlayer 
        audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-10.mp3" 
        title="Écouter les conseils personnalisés" 
      />

      {/* Conseils de la semaine */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-semibold text-[#1E40AF]">
            Conseils de la semaine {patientData?.weeksPregant || 24}
          </h2>
        </div>
        {weeklyAdvice.length > 0 ? (
          <div className="space-y-4">
            {weeklyAdvice.map(advice => (
              <AdviceCard
                key={advice.id}
                advice={{
                  id: parseInt(advice.id),
                  title: advice.title,
                  summary: advice.summary,
                  imageUrl: advice.imageUrl || ''
                }}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
            <p className="text-gray-500">
              Aucun conseil spécifique pour cette semaine. Consultez les conseils généraux ci-dessous.
            </p>
          </div>
        )}
      </div>

      {/* Conseils par catégorie */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#1E40AF] mb-3">
          Conseils par catégorie
        </h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          {adviceCategories.map(category => (
            <div
              key={category.id}
              className="bg-white rounded-2xl p-4 shadow-sm text-center cursor-pointer hover:shadow-md transition-shadow"
              style={{ backgroundColor: category.color }}
            >
              <div className="text-3xl mb-2">{category.icon}</div>
              <h3 className="font-medium text-gray-800">{category.title}</h3>
            </div>
          ))}
        </div>
        
        {categoryAdvice.length > 0 && (
          <div className="space-y-4">
            {categoryAdvice.slice(0, showAllAdvice ? undefined : 4).map(advice => (
              <AdviceCard
                key={advice.id}
                advice={{
                  id: parseInt(advice.id),
                  title: advice.title,
                  summary: advice.summary,
                  imageUrl: advice.imageUrl || ''
                }}
              />
            ))}
          </div>
        )}
        
        {categoryAdvice.length > 4 && (
          <div className="text-center mt-4">
            <button
              onClick={() => setShowAllAdvice(!showAllAdvice)}
              className="bg-[#3B82F6] text-white px-6 py-2 rounded-lg hover:bg-[#2563EB] transition-colors"
            >
              {showAllAdvice ? 'Voir moins' : 'Voir plus de conseils'}
            </button>
          </div>
        )}
      </div>

      {/* Voyage de grossesse */}
      <div className="mb-6">
        <PregnancyJourney />
        <AudioPlayer 
          audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-11.mp3" 
          title="Écouter le guide du voyage de grossesse" 
        />
      </div>

      {/* Tâches prescrites */}
      <div className="mb-6">
        <PrescribedTasks />
        <AudioPlayer 
          audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-12.mp3" 
          title="Écouter les instructions pour les tâches prescrites" 
        />
      </div>

      {/* Quiz de bien-être */}
      <div className="mb-6">
        <WellbeingQuiz />
        <AudioPlayer 
          audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-13.mp3" 
          title="Écouter les conseils pour le bien-être" 
        />
      </div>
    </div>
  );
}