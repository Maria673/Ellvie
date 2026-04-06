import React, { useState } from 'react';
interface AdviceProps {
  advice: {
    id: number;
    title: string;
    summary: string;
    imageUrl: string;
  };
}
export function AdviceCard({
  advice
}: AdviceProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  return <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
      <div className="h-40 overflow-hidden relative">
        <img src={advice.imageUrl} alt={advice.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h3 className="font-bold text-white drop-shadow-md">
            {advice.title}
          </h3>
        </div>
        <button className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center ${isBookmarked ? 'bg-[#0EA5E9]' : 'bg-white/70'}`} onClick={() => setIsBookmarked(!isBookmarked)}>
          <span>{isBookmarked ? '📌' : '📍'}</span>
        </button>
      </div>
      <div className="p-4">
        <p className="text-gray-600 text-sm">{advice.summary}</p>
        <div className="mt-3 flex items-center justify-between">
          <button className="text-[#3B82F6] font-medium flex items-center">
            Lire plus
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <div className="flex items-center">
            <button className={`flex items-center mr-2 px-2 py-1 rounded-full ${isLiked ? 'bg-[#DBEAFE] text-[#3B82F6]' : 'bg-gray-100 text-gray-500'}`} onClick={() => setIsLiked(!isLiked)}>
              <span className="mr-1">{isLiked ? '❤️' : '🤍'}</span>
              <span className="text-xs font-medium">{isLiked ? '8' : '7'}</span>
            </button>
            <div className="bg-gray-100 text-gray-500 px-2 py-1 rounded-full flex items-center">
              <span className="mr-1">💬</span>
              <span className="text-xs font-medium">3</span>
            </div>
          </div>
        </div>
      </div>
    </div>;
}