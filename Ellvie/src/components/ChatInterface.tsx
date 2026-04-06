import React, { useState, useEffect } from 'react';
import { Send, MessageCircle, ThumbsUp, ThumbsDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { findBestAnswer, saveConversation, getChatbotQuestions, ChatbotResponse } from '../utils/chatbotAPI';

export function ChatInterface() {
  const { currentUser } = useApp();
  const [messages, setMessages] = useState([{
    id: 1,
    text: "Bonjour ! Je suis votre assistant virtuel Ellevie. Comment puis-je vous aider aujourd'hui ?",
    isBot: true,
    timestamp: new Date().toISOString()
  }]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [lastResponse, setLastResponse] = useState<ChatbotResponse | null>(null);
  
  // Récupérer les questions populaires depuis l'API
  const questions = getChatbotQuestions();
  const quickQuestions = questions
    .filter(q => q.isActive && q.priority === 'high')
    .slice(0, 4)
    .map(q => q.question);

  const handleSend = async () => {
    if (inputValue.trim() && !isTyping) {
      const userMessage = {
        id: Date.now(),
        text: inputValue,
        isBot: false,
        timestamp: new Date().toISOString()
      };

      // Ajouter le message utilisateur
      setMessages(prev => [...prev, userMessage]);
      setInputValue('');
      setIsTyping(true);

      // Simuler un délai de frappe
      setTimeout(async () => {
        // Obtenir la réponse de l'API
        const response = findBestAnswer(inputValue);
        setLastResponse(response);

        const botMessage = {
          id: Date.now() + 1,
          text: response.answer,
          isBot: true,
          timestamp: new Date().toISOString()
        };

        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);

        // Sauvegarder la conversation
        if (currentUser) {
          saveConversation(currentUser.id, [...messages, userMessage, botMessage]);
        }
      }, 1000 + Math.random() * 1000); // Délai variable pour paraître plus naturel
    }
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
  };

  const handleFeedback = (isPositive: boolean) => {
    if (lastResponse) {
      // Ici on pourrait envoyer le feedback à une API pour améliorer les réponses
      console.log('Feedback:', { response: lastResponse, isPositive });
      
      // Afficher un message de confirmation
      const feedbackMessage = {
        id: Date.now(),
        text: isPositive ? 'Merci pour votre retour positif !' : 'Merci pour votre retour, nous améliorons constamment nos réponses.',
        isBot: true,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, feedbackMessage]);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto mb-4 space-y-4">
        {messages.map(message => (
          <div key={message.id} className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}>
            <div className={`max-w-[80%] rounded-2xl p-3 ${message.isBot ? 'bg-white text-gray-800' : 'bg-[#3B82F6] text-white'}`}>
              <div className="flex items-start">
                {message.isBot && (
                  <MessageCircle size={16} className="text-blue-500 mr-2 mt-1 flex-shrink-0" />
                )}
                <div className="flex-1">
                  {message.text}
                  {message.isBot && lastResponse && message.text === lastResponse.answer && (
                    <div className="mt-2 flex items-center space-x-2">
                      <button
                        onClick={() => handleFeedback(true)}
                        className="text-green-600 hover:text-green-700 p-1"
                        title="Réponse utile"
                      >
                        <ThumbsUp size={14} />
                      </button>
                      <button
                        onClick={() => handleFeedback(false)}
                        className="text-red-600 hover:text-red-700 p-1"
                        title="Réponse pas utile"
                      >
                        <ThumbsDown size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 rounded-2xl p-3">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {lastResponse?.relatedQuestions && lastResponse.relatedQuestions.length > 0 && (
        <div className="mb-4">
          <div className="text-sm text-gray-500 mb-2">Questions liées :</div>
          <div className="flex flex-wrap gap-2">
            {lastResponse.relatedQuestions.map((question, index) => (
              <button
                key={index}
                className="bg-blue-50 text-blue-700 rounded-full px-3 py-1 text-sm shadow-sm hover:bg-blue-100 transition-colors"
                onClick={() => handleQuickQuestion(question)}
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mb-4">
        <div className="text-sm text-gray-500 mb-2">Questions rapides :</div>
        <div className="flex flex-wrap gap-2">
          {quickQuestions.map((question, index) => (
            <button
              key={index}
              className="bg-white text-[#1E40AF] rounded-full px-3 py-1 text-sm shadow-sm hover:bg-blue-50 transition-colors"
              onClick={() => handleQuickQuestion(question)}
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center">
        <input
          type="text"
          className="flex-1 bg-white rounded-full px-4 py-3 focus:outline-none shadow-sm"
          placeholder="Tapez votre question..."
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && handleSend()}
          disabled={isTyping}
        />
        <button
          className={`ml-2 w-12 h-12 rounded-full flex items-center justify-center shadow-sm transition-colors ${
            isTyping || !inputValue.trim()
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-[#3B82F6] hover:bg-[#2563EB]'
          }`}
          onClick={handleSend}
          disabled={isTyping || !inputValue.trim()}
        >
          <Send size={20} color="white" />
        </button>
      </div>
    </div>
  );
}