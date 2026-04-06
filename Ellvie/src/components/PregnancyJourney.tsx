import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronRight, ChevronLeft, Apple, Leaf, Ruler, Heart, Baby } from 'lucide-react';
export function PregnancyJourney() {
  const {
    patientData
  } = useApp();
  const [activeWeek, setActiveWeek] = useState<number | null>(patientData?.weeksPregant || null);
  const totalWeeks = 40;
  const currentWeek = patientData?.weeksPregant || 1;
  // Diviser la grossesse en trois trimestres
  const trimester1 = Array.from({
    length: 13
  }, (_, i) => i + 1);
  const trimester2 = Array.from({
    length: 14
  }, (_, i) => i + 14);
  const trimester3 = Array.from({
    length: 13
  }, (_, i) => i + 28);
  const [activeTrimester, setActiveTrimester] = useState(() => {
    if (currentWeek <= 13) return 1;
    if (currentWeek <= 27) return 2;
    return 3;
  });
  const handleWeekClick = (week: number) => {
    setActiveWeek(week === activeWeek ? null : week);
  };
  const handleTrimesterChange = (trimester: number) => {
    setActiveTrimester(trimester);
    setActiveWeek(null);
  };
  const getWeekData = (week: number) => {
    const babySize = getBabySize(week);
    const keyDevelopments = getKeyDevelopments(week);
    const maternalChanges = getMaternalChanges(week);
    const recommendations = getRecommendations(week);
    return {
      babySize,
      keyDevelopments,
      maternalChanges,
      recommendations
    };
  };
  const getBabySize = (week: number) => {
    const sizes = [{
      week: 6,
      size: '0.6 cm',
      comparison: 'Un grain de riz',
      icon: <Leaf size={24} />
    }, {
      week: 8,
      size: '1.6 cm',
      comparison: 'Une framboise',
      icon: <Apple size={24} />
    }, {
      week: 10,
      size: '3.1 cm',
      comparison: 'Une fraise',
      icon: <Apple size={24} />
    }, {
      week: 12,
      size: '5.4 cm',
      comparison: 'Un citron vert',
      icon: <Apple size={24} />
    }, {
      week: 14,
      size: '8.7 cm',
      comparison: 'Une pêche',
      icon: <Apple size={24} />
    }, {
      week: 16,
      size: '11.6 cm',
      comparison: 'Un avocat',
      icon: <Apple size={24} />
    }, {
      week: 18,
      size: '14.2 cm',
      comparison: 'Une patate douce',
      icon: <Apple size={24} />
    }, {
      week: 20,
      size: '16.4 cm',
      comparison: 'Une banane',
      icon: <Apple size={24} />
    }, {
      week: 22,
      size: '27.8 cm',
      comparison: 'Une carotte',
      icon: <Apple size={24} />
    }, {
      week: 24,
      size: '30 cm',
      comparison: 'Un maïs',
      icon: <Apple size={24} />
    }, {
      week: 26,
      size: '35.6 cm',
      comparison: 'Un chou-fleur',
      icon: <Apple size={24} />
    }, {
      week: 28,
      size: '37.6 cm',
      comparison: 'Un aubergine',
      icon: <Apple size={24} />
    }, {
      week: 30,
      size: '39.9 cm',
      comparison: 'Un concombre',
      icon: <Apple size={24} />
    }, {
      week: 32,
      size: '42.4 cm',
      comparison: 'Un chou',
      icon: <Apple size={24} />
    }, {
      week: 34,
      size: '45 cm',
      comparison: 'Un ananas',
      icon: <Apple size={24} />
    }, {
      week: 36,
      size: '47.4 cm',
      comparison: 'Un melon',
      icon: <Apple size={24} />
    }, {
      week: 38,
      size: '49.8 cm',
      comparison: 'Un potiron',
      icon: <Apple size={24} />
    }, {
      week: 40,
      size: '51.2 cm',
      comparison: 'Une pastèque',
      icon: <Apple size={24} />
    }];
    // Trouver la taille la plus proche
    const closest = sizes.reduce((prev, curr) => {
      return Math.abs(curr.week - week) < Math.abs(prev.week - week) ? curr : prev;
    });
    return closest;
  };
  const getKeyDevelopments = (week: number) => {
    const developments = {
      4: ["L'embryon commence à se former", 'Le cœur commence à battre'],
      8: ['Tous les organes principaux sont formés', 'Les membres commencent à se développer'],
      12: ['Les organes génitaux se développent', 'Le bébé peut faire des mouvements'],
      16: ['Le bébé peut entendre des sons', 'Les os deviennent plus solides'],
      20: ['Les cheveux commencent à pousser', 'Les ongles sont formés'],
      24: ['Les poumons commencent à se développer', "Le bébé a des périodes d'éveil et de sommeil"],
      28: ["Les yeux peuvent s'ouvrir", 'Le cerveau se développe rapidement'],
      32: ['Le système immunitaire se développe', 'Le bébé prend du poids rapidement'],
      36: ['Le bébé se positionne pour la naissance', 'Les poumons sont presque matures'],
      40: ['Le bébé est à terme', 'Tous les systèmes sont matures']
    };
    // Trouver la semaine la plus proche pour laquelle nous avons des données
    const availableWeeks = Object.keys(developments).map(Number);
    const closestWeek = availableWeeks.reduce((prev, curr) => {
      return Math.abs(curr - week) < Math.abs(prev - week) ? curr : prev;
    });
    return developments[closestWeek as keyof typeof developments];
  };
  const getMaternalChanges = (week: number) => {
    const changes = {
      4: ['Nausées matinales possibles', 'Fatigue accrue'],
      8: ['Seins sensibles', 'Envies alimentaires'],
      12: ['Diminution des nausées', "Augmentation de l'énergie"],
      16: ["Ventre qui s'arrondit", 'Amélioration du teint'],
      20: ['Premiers mouvements du bébé ressentis', "Augmentation de l'appétit"],
      24: ['Douleurs lombaires possibles', 'Gonflement des chevilles'],
      28: ["Brûlures d'estomac", 'Difficulté à trouver une position confortable'],
      32: ['Essoufflement', 'Contractions de Braxton Hicks'],
      36: ['Difficulté à dormir', 'Engagement du bébé dans le bassin'],
      40: ['Impatience', "Préparation à l'accouchement"]
    };
    const availableWeeks = Object.keys(changes).map(Number);
    const closestWeek = availableWeeks.reduce((prev, curr) => {
      return Math.abs(curr - week) < Math.abs(prev - week) ? curr : prev;
    });
    return changes[closestWeek as keyof typeof changes];
  };
  const getRecommendations = (week: number) => {
    const recommendations = {
      4: ["Commencer la prise d'acide folique", "Éviter l'alcool et le tabac"],
      8: ['Prendre des repas légers et fréquents', 'Se reposer suffisamment'],
      12: ['Planifier la première échographie', 'Faire des exercices légers'],
      16: ['Commencer les exercices du périnée', "Boire beaucoup d'eau"],
      20: ["Planifier l'échographie morphologique", 'Utiliser des crèmes anti-vergetures'],
      24: ['Surveiller la prise de poids', 'Faire des exercices de respiration'],
      28: ['Préparer la chambre du bébé', "S'inscrire aux cours de préparation"],
      32: ['Finaliser le plan de naissance', 'Préparer la valise pour la maternité'],
      36: ['Limiter les déplacements longs', 'Se reposer plus fréquemment'],
      40: ['Surveiller les signes du travail', "Rester active pour favoriser l'accouchement"]
    };
    const availableWeeks = Object.keys(recommendations).map(Number);
    const closestWeek = availableWeeks.reduce((prev, curr) => {
      return Math.abs(curr - week) < Math.abs(prev - week) ? curr : prev;
    });
    return recommendations[closestWeek as keyof typeof recommendations];
  };
  const renderWeeks = (weeks: number[]) => {
    return <div className="flex flex-wrap gap-2 mt-3">
        {weeks.map(week => <button key={week} onClick={() => handleWeekClick(week)} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm 
              ${week === currentWeek ? 'bg-blue-500 text-white font-bold ring-2 ring-blue-300 ring-offset-2' : week < currentWeek ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-500'} ${activeWeek === week ? 'ring-2 ring-blue-500' : ''}`}>
            {week}
          </button>)}
      </div>;
  };
  return <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
      <h2 className="text-lg font-semibold text-[#1E40AF] mb-4">
        Mon parcours de grossesse
      </h2>
      <div className="flex justify-between items-center mb-4">
        <button onClick={() => handleTrimesterChange(1)} className={`px-3 py-1 rounded-md ${activeTrimester === 1 ? 'bg-blue-100 text-blue-800 font-medium' : 'text-gray-500'}`}>
          1er Trimestre
        </button>
        <button onClick={() => handleTrimesterChange(2)} className={`px-3 py-1 rounded-md ${activeTrimester === 2 ? 'bg-blue-100 text-blue-800 font-medium' : 'text-gray-500'}`}>
          2ème Trimestre
        </button>
        <button onClick={() => handleTrimesterChange(3)} className={`px-3 py-1 rounded-md ${activeTrimester === 3 ? 'bg-blue-100 text-blue-800 font-medium' : 'text-gray-500'}`}>
          3ème Trimestre
        </button>
      </div>
      <div className="bg-blue-50 p-3 rounded-xl">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-medium text-blue-800">
            {activeTrimester === 1 ? 'Semaines 1-13' : activeTrimester === 2 ? 'Semaines 14-27' : 'Semaines 28-40'}
          </h3>
          <span className="text-sm text-blue-600">
            Vous êtes à la semaine {currentWeek}
          </span>
        </div>
        {activeTrimester === 1 && renderWeeks(trimester1)}
        {activeTrimester === 2 && renderWeeks(trimester2)}
        {activeTrimester === 3 && renderWeeks(trimester3)}
      </div>
      {activeWeek && <div className="mt-4 bg-blue-50 p-4 rounded-xl">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-blue-800">
              Semaine {activeWeek}
            </h3>
            <div className="flex gap-2">
              <button onClick={() => setActiveWeek(Math.max(1, activeWeek - 1))} className="bg-white p-1 rounded-full text-blue-600" disabled={activeWeek <= 1}>
                <ChevronLeft size={16} />
              </button>
              <button onClick={() => setActiveWeek(Math.min(40, activeWeek + 1))} className="bg-white p-1 rounded-full text-blue-600" disabled={activeWeek >= 40}>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white p-3 rounded-lg">
              <div className="flex items-center mb-2">
                <span className="mr-2">
                  {getWeekData(activeWeek).babySize.icon}
                </span>
                <h4 className="font-medium text-gray-800">Taille du bébé</h4>
              </div>
              <p className="text-sm text-gray-600">
                {getWeekData(activeWeek).babySize.size} - Comme{' '}
                {getWeekData(activeWeek).babySize.comparison.toLowerCase()}
              </p>
            </div>
            <div className="bg-white p-3 rounded-lg">
              <h4 className="font-medium text-gray-800 mb-2">
                Développement du bébé
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                {getWeekData(activeWeek).keyDevelopments.map((dev, index) => <li key={index} className="flex items-start">
                    <span className="text-blue-500 mr-1">•</span> {dev}
                  </li>)}
              </ul>
            </div>
            <div className="bg-white p-3 rounded-lg">
              <h4 className="font-medium text-gray-800 mb-2">
                Changements maternels
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                {getWeekData(activeWeek).maternalChanges.map((change, index) => <li key={index} className="flex items-start">
                      <span className="text-pink-500 mr-1">•</span> {change}
                    </li>)}
              </ul>
            </div>
            <div className="bg-white p-3 rounded-lg">
              <h4 className="font-medium text-gray-800 mb-2">
                Recommandations
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                {getWeekData(activeWeek).recommendations.map((rec, index) => <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-1">•</span> {rec}
                  </li>)}
              </ul>
            </div>
          </div>
        </div>}
    </div>;
}