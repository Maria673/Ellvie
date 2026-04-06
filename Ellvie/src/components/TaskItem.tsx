import React, { useState } from 'react';
import { Star, Check } from 'lucide-react';
interface TaskItemProps {
  icon: React.ReactNode;
  text: string;
  points: number;
  isCompleted?: boolean;
}
export function TaskItem({
  icon,
  text,
  points,
  isCompleted = false
}: TaskItemProps) {
  const [completed, setCompleted] = useState(isCompleted);
  const [showAnimation, setShowAnimation] = useState(false);
  const handleComplete = () => {
    if (!completed) {
      setCompleted(true);
      setShowAnimation(true);
      setTimeout(() => setShowAnimation(false), 1500);
    }
  };
  return <div className={`bg-white rounded-2xl p-4 shadow-sm flex items-center relative overflow-hidden
        ${completed ? 'border-2 border-[#10B981]' : 'hover:shadow-md transition-shadow'}
      `} onClick={handleComplete}>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3
        ${completed ? 'bg-[#10B981]' : 'bg-[#DBEAFE]'}`}>
        <span className="text-[#3B82F6]">{icon}</span>
      </div>
      <div className="flex-1">
        <span className={completed ? 'text-gray-500 line-through' : ''}>
          {text}
        </span>
      </div>
      <div className="flex items-center">
        <Star size={16} className="text-yellow-500 mr-1" />
        <span className="font-bold text-[#1E40AF]">{points}</span>
      </div>
      {completed && <div className="absolute right-3 text-[#10B981] font-bold">
          <Check size={16} />
        </div>}
      {showAnimation && <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-ping text-2xl">
            +{points} <Star size={16} className="inline" />
          </div>
        </div>}
    </div>;
}