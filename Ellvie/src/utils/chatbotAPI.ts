// Types pour le système de chatbot
export interface ChatbotQuestion {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  category: 'general' | 'medical' | 'nutrition' | 'exercise' | 'medication' | 'symptoms' | 'appointments';
  priority: 'low' | 'medium' | 'high';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ChatbotResponse {
  answer: string;
  confidence: number;
  source: string;
  relatedQuestions?: string[];
}

// Clés de stockage
const CHATBOT_QUESTIONS_KEY = 'ellevie_chatbot_questions';
const CHATBOT_CONVERSATIONS_KEY = 'ellevie_chatbot_conversations';

// Questions par défaut
const defaultQuestions: ChatbotQuestion[] = [
  {
    id: '1',
    question: 'Puis-je prendre du paracétamol pendant la grossesse ?',
    answer: 'Le paracétamol est généralement considéré comme sûr pendant la grossesse aux doses recommandées. Cependant, il est toujours préférable de consulter votre médecin avant de prendre tout médicament. Évitez l\'aspirine et l\'ibuprofène sans avis médical.',
    keywords: ['paracétamol', 'médicament', 'douleur', 'fièvre', 'grossesse', 'sûr'],
    category: 'medication',
    priority: 'high',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    question: 'Est-ce normal d\'avoir mal au dos pendant la grossesse ?',
    answer: 'Oui, les maux de dos sont très courants pendant la grossesse, surtout au deuxième et troisième trimestre. Cela est dû aux changements hormonaux et au poids du bébé. Des exercices doux, une bonne posture et des coussins de soutien peuvent aider.',
    keywords: ['mal de dos', 'douleur', 'dos', 'grossesse', 'normal', 'symptôme'],
    category: 'symptoms',
    priority: 'medium',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '3',
    question: 'Quels aliments dois-je éviter pendant la grossesse ?',
    answer: 'Évitez les aliments crus (poisson, viande, œufs), les fromages au lait cru, les fruits de mer crus, l\'alcool et limitez la caféine. Privilégiez une alimentation équilibrée riche en fruits, légumes, protéines et calcium.',
    keywords: ['alimentation', 'nourriture', 'éviter', 'grossesse', 'sécurité', 'aliments'],
    category: 'nutrition',
    priority: 'high',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '4',
    question: 'Comment gérer les nausées matinales ?',
    answer: 'Les nausées matinales sont courantes au premier trimestre. Mangez de petits repas fréquents, évitez les aliments gras, restez hydratée, et essayez le gingembre. Si les nausées sont sévères, consultez votre médecin.',
    keywords: ['nausées', 'matinales', 'gestion', 'premier trimestre', 'symptôme'],
    category: 'symptoms',
    priority: 'medium',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '5',
    question: 'Quand dois-je prendre mon premier rendez-vous ?',
    answer: 'Il est recommandé de prendre votre premier rendez-vous prénatal dès que vous découvrez votre grossesse, idéalement avant la 8ème semaine. Votre médecin établira un calendrier de suivi adapté à votre situation.',
    keywords: ['rendez-vous', 'premier', 'consultation', 'prénatal', 'médecin'],
    category: 'appointments',
    priority: 'high',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '6',
    question: 'Puis-je faire de l\'exercice pendant la grossesse ?',
    answer: 'Oui, l\'exercice modéré est bénéfique pendant la grossesse. Privilégiez la marche, la natation, le yoga prénatal et les exercices de renforcement du plancher pelvien. Évitez les sports de contact et les exercices intenses.',
    keywords: ['exercice', 'sport', 'activité physique', 'grossesse', 'sécurité'],
    category: 'exercise',
    priority: 'medium',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Fonctions de stockage
const getFromLocalStorage = <T,>(key: string): T[] => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const setToLocalStorage = <T,>(key: string, data: T[]): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initialisation de la base de connaissances
export const initializeChatbotData = () => {
  if (!localStorage.getItem(CHATBOT_QUESTIONS_KEY)) {
    localStorage.setItem(CHATBOT_QUESTIONS_KEY, JSON.stringify(defaultQuestions));
  }
};

// Gestion des questions
export const getChatbotQuestions = (): ChatbotQuestion[] => {
  return getFromLocalStorage<ChatbotQuestion>(CHATBOT_QUESTIONS_KEY);
};

export const addChatbotQuestion = (question: Omit<ChatbotQuestion, 'id' | 'createdAt' | 'updatedAt'>): void => {
  const questions = getChatbotQuestions();
  const newQuestion: ChatbotQuestion = {
    ...question,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  questions.push(newQuestion);
  setToLocalStorage(CHATBOT_QUESTIONS_KEY, questions);
};

export const updateChatbotQuestion = (id: string, updates: Partial<ChatbotQuestion>): void => {
  const questions = getChatbotQuestions();
  const index = questions.findIndex(q => q.id === id);
  if (index !== -1) {
    questions[index] = {
      ...questions[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    setToLocalStorage(CHATBOT_QUESTIONS_KEY, questions);
  }
};

export const deleteChatbotQuestion = (id: string): void => {
  const questions = getChatbotQuestions();
  const filteredQuestions = questions.filter(q => q.id !== id);
  setToLocalStorage(CHATBOT_QUESTIONS_KEY, filteredQuestions);
};

// Fonction de recherche intelligente
export const findBestAnswer = (userQuestion: string): ChatbotResponse => {
  const questions = getChatbotQuestions().filter(q => q.isActive);
  const userWords = userQuestion.toLowerCase().split(/\s+/);
  
  let bestMatch: ChatbotQuestion | null = null;
  let bestScore = 0;
  
  questions.forEach(question => {
    let score = 0;
    
    // Vérifier les mots-clés
    question.keywords.forEach(keyword => {
      if (userWords.some(word => word.includes(keyword.toLowerCase()) || keyword.toLowerCase().includes(word))) {
        score += 2;
      }
    });
    
    // Vérifier la similarité de la question
    const questionWords = question.question.toLowerCase().split(/\s+/);
    questionWords.forEach(word => {
      if (userWords.includes(word)) {
        score += 1;
      }
    });
    
    // Bonus pour les questions prioritaires
    if (question.priority === 'high') score += 1;
    
    if (score > bestScore) {
      bestScore = score;
      bestMatch = question;
    }
  });
  
  if (bestMatch && bestScore >= 2) {
    return {
      answer: bestMatch.answer,
      confidence: Math.min(bestScore / 5, 1),
      source: 'Base de connaissances',
      relatedQuestions: questions
        .filter(q => q.category === bestMatch!.category && q.id !== bestMatch!.id)
        .slice(0, 3)
        .map(q => q.question)
    };
  }
  
  // Réponse par défaut si aucune correspondance
  return {
    answer: 'Je ne suis pas sûr de comprendre votre question. Pourriez-vous la reformuler ? Pour toute question médicale spécifique, il est recommandé de consulter votre médecin.',
    confidence: 0,
    source: 'Réponse par défaut'
  };
};

// Gestion des conversations
export interface ChatbotConversation {
  id: string;
  userId: string;
  messages: {
    id: string;
    text: string;
    isBot: boolean;
    timestamp: string;
  }[];
  createdAt: string;
}

export const saveConversation = (userId: string, messages: any[]): void => {
  const conversations = getFromLocalStorage<ChatbotConversation>(CHATBOT_CONVERSATIONS_KEY);
  const conversation: ChatbotConversation = {
    id: Date.now().toString(),
    userId,
    messages: messages.map(msg => ({
      ...msg,
      timestamp: new Date().toISOString()
    })),
    createdAt: new Date().toISOString()
  };
  conversations.push(conversation);
  setToLocalStorage(CHATBOT_CONVERSATIONS_KEY, conversations);
};

export const getConversationsByUser = (userId: string): ChatbotConversation[] => {
  const conversations = getFromLocalStorage<ChatbotConversation>(CHATBOT_CONVERSATIONS_KEY);
  return conversations.filter(c => c.userId === userId);
};

// Statistiques pour l'admin
export const getChatbotStats = () => {
  const questions = getChatbotQuestions();
  const conversations = getFromLocalStorage<ChatbotConversation>(CHATBOT_CONVERSATIONS_KEY);
  
  return {
    totalQuestions: questions.length,
    activeQuestions: questions.filter(q => q.isActive).length,
    totalConversations: conversations.length,
    questionsByCategory: questions.reduce((acc, q) => {
      acc[q.category] = (acc[q.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    recentConversations: conversations.slice(-10)
  };
}; 