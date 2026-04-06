import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getWellbeingQuizzesByPatientId, addWellbeingQuiz } from '../utils/localStorage';
import type { WellbeingQuiz } from '../utils/localStorage';

export function WellbeingQuiz() {
  const {
    patientData
  } = useApp();
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [recentQuiz, setRecentQuiz] = useState<WellbeingQuiz | null>(null);

  useEffect(() => {
    if (patientData) {
      const patientQuizzes = getWellbeingQuizzesByPatientId(patientData.id);
      const latestQuiz = patientQuizzes
        .filter(q => q.completed)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
      setRecentQuiz(latestQuiz || null);
    }
  }, [patientData]);

  const questions = [{
    text: "Comment évaluez-vous votre niveau d'énergie cette semaine ?",
    options: ['Très faible', 'Faible', 'Moyen', 'Bon', 'Excellent']
  }, {
    text: 'Avez-vous ressenti des douleurs inhabituelles ?',
    options: ['Oui, sévères', 'Oui, modérées', 'Oui, légères', 'Rarement', 'Non, aucune']
  }, {
    text: 'Comment évaluez-vous la qualité de votre sommeil ?',
    options: ['Très mauvaise', 'Mauvaise', 'Moyenne', 'Bonne', 'Excellente']
  }, {
    text: 'Comment décririez-vous votre niveau de stress ?',
    options: ['Très élevé', 'Élevé', 'Modéré', 'Faible', 'Très faible']
  }, {
    text: 'Avez-vous pu maintenir une alimentation équilibrée ?',
    options: ['Pas du tout', 'Rarement', 'Parfois', 'Souvent', 'Toujours']
  }];

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers, answerIndex];
    setAnswers(newAnswers);
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz completed
      const score = calculateWellbeingScore(newAnswers);
      if (patientData) {
        addWellbeingQuiz({
          patientId: patientData.id,
          date: new Date().toISOString().split('T')[0],
          answers: newAnswers,
          score,
          completed: true
        });
        setRecentQuiz({
          id: '',
          patientId: patientData.id,
          date: new Date().toISOString().split('T')[0],
          answers: newAnswers,
          score,
          completed: true
        });
      }
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setQuizCompleted(false);
    setShowQuiz(false);
  };

  const calculateWellbeingScore = (answerArray: number[]) => {
    // Calculate average score (higher is better)
    const sum = answerArray.reduce((acc, val) => acc + val, 0);
    return Math.round(sum / (questions.length * 4) * 100);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = (score: number) => {
    if (score >= 80) return 'Excellent ! Vous vous portez très bien.';
    if (score >= 60) return 'Bien ! Quelques améliorations possibles.';
    return 'Attention ! Consultez votre médecin si nécessaire.';
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-[#1E40AF]">
          Quiz de bien-être
        </h3>
        {recentQuiz && (
          <div className="text-sm text-gray-500">
            Dernier quiz: {new Date(recentQuiz.date).toLocaleDateString('fr-FR')}
          </div>
        )}
      </div>

      {!showQuiz && !quizCompleted && (
        <div className="text-center py-6">
          <div className="text-4xl mb-4">🧘‍♀️</div>
          <h4 className="text-lg font-medium text-gray-800 mb-2">
            Évaluez votre bien-être
          </h4>
          <p className="text-gray-600 mb-4">
            Répondez à quelques questions pour évaluer votre état de bien-être actuel.
          </p>
          {recentQuiz && (
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Score récent:</span>
                <span className={`font-bold ${getScoreColor(recentQuiz.score)}`}>
                  {recentQuiz.score}%
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {getScoreMessage(recentQuiz.score)}
              </p>
            </div>
          )}
          <button
            onClick={() => setShowQuiz(true)}
            className="bg-[#3B82F6] text-white px-6 py-2 rounded-lg hover:bg-[#2563EB] transition-colors"
          >
            Commencer le quiz
          </button>
        </div>
      )}

      {showQuiz && !quizCompleted && (
        <div className="space-y-4">
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-500">
                Question {currentQuestion + 1} sur {questions.length}
              </span>
              <span className="text-sm text-gray-500">
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-[#3B82F6] h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <h4 className="text-lg font-medium text-gray-800 mb-4">
            {questions[currentQuestion].text}
          </h4>

          <div className="space-y-3">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-[#3B82F6] hover:bg-[#EFF6FF] transition-colors"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}

      {quizCompleted && (
        <div className="text-center py-6">
          <div className="text-4xl mb-4">🎉</div>
          <h4 className="text-lg font-medium text-gray-800 mb-2">
            Quiz terminé !
          </h4>
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Votre score:</span>
              <span className={`font-bold text-xl ${getScoreColor(calculateWellbeingScore(answers))}`}>
                {calculateWellbeingScore(answers)}%
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {getScoreMessage(calculateWellbeingScore(answers))}
            </p>
          </div>
          <button
            onClick={resetQuiz}
            className="bg-[#3B82F6] text-white px-6 py-2 rounded-lg hover:bg-[#2563EB] transition-colors"
          >
            Recommencer
          </button>
        </div>
      )}
    </div>
  );
}