import React from 'react';
import { useApp } from '../context/AppContext';
import { AudioPlayer } from './AudioPlayer';
import { Bed, Stethoscope, Salad, AlertTriangle, Calendar, Phone, Hospital, Book } from 'lucide-react';
export function HighRiskAdvice() {
  const {
    patientData
  } = useApp();
  // Si le patient n'est pas à risque, ne pas afficher ce composant
  if (!patientData?.isHighRisk) return null;
  const highRiskAdvices = [{
    id: 1,
    title: "Repos et limitation d'activité",
    content: 'Privilégiez le repos allongé sur le côté gauche pour favoriser la circulation. Évitez les activités physiques intenses et les longs déplacements.',
    icon: <Bed size={20} />,
    color: 'bg-red-50 border-red-200'
  }, {
    id: 2,
    title: 'Surveillance de la tension artérielle',
    content: 'Mesurez votre tension artérielle quotidiennement et notez les valeurs. Contactez votre médecin si vous observez des hausses soudaines.',
    icon: <Stethoscope size={20} />,
    color: 'bg-orange-50 border-orange-200'
  }, {
    id: 3,
    title: 'Alimentation adaptée',
    content: 'Privilégiez une alimentation pauvre en sel, riche en protéines et en fer. Fractionnez vos repas en 5-6 prises par jour.',
    icon: <Salad size={20} />,
    color: 'bg-green-50 border-green-200'
  }, {
    id: 4,
    title: "Signes d'alerte",
    content: 'Contactez immédiatement votre médecin en cas de maux de tête intenses, troubles visuels, douleurs abdominales, saignements ou contractions.',
    icon: <AlertTriangle size={20} />,
    color: 'bg-yellow-50 border-yellow-200'
  }, {
    id: 5,
    title: 'Suivi médical renforcé',
    content: 'Ne manquez aucun rendez-vous de suivi. Des examens supplémentaires peuvent être nécessaires (échographies, monitoring, analyses de sang).',
    icon: <Calendar size={20} />,
    color: 'bg-blue-50 border-blue-200'
  }];
  return <div className="mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-[#C026D3]">
          Conseils grossesse à risque
        </h2>
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
        <div className="bg-red-100 p-4 rounded-xl mb-4 border border-red-300">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white mr-3">
              <AlertTriangle size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-red-800">
                Attention - Grossesse à risque
              </h3>
              <p className="text-red-700 text-sm">
                Ces conseils sont personnalisés pour votre situation. Suivez-les
                attentivement et consultez régulièrement votre médecin.
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          {highRiskAdvices.map(advice => <div key={advice.id} className={`p-4 rounded-xl border ${advice.color}`}>
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mr-3">
                  {advice.icon}
                </div>
                <div>
                  <h3 className="font-medium text-gray-800">{advice.title}</h3>
                  <p className="text-gray-600 text-sm mt-1">{advice.content}</p>
                </div>
              </div>
            </div>)}
        </div>
        <div className="mt-4 p-4 bg-purple-50 rounded-xl border border-purple-200">
          <h3 className="font-medium text-purple-800 mb-2">
            Ressources supplémentaires
          </h3>
          <ul className="space-y-2 text-sm text-purple-700">
            <li className="flex items-center">
              <Phone size={16} className="mr-2" />
              <span>
                Contactez votre médecin référent:{' '}
                {patientData.doctorPhone || 'Numéro non disponible'}
              </span>
            </li>
            <li className="flex items-center">
              <Hospital size={16} className="mr-2" />
              <span>Service des urgences obstétricales: 15 ou 112</span>
            </li>
            <li className="flex items-center">
              <Book size={16} className="mr-2" />
              <span>
                Guide complet de la grossesse à risque (disponible dans
                l'application)
              </span>
            </li>
          </ul>
        </div>
      </div>
      <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-8.mp3" title="Écouter les conseils pour votre grossesse à risque" />
    </div>;
}