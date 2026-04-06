import React from 'react';
interface AchievementBadgeProps {
  icon: string;
  title: string;
  isUnlocked: boolean;
  progress?: number;
  total?: number;
}
export function AchievementBadge({
  icon,
  title,
  isUnlocked,
  progress,
  total
}: AchievementBadgeProps) {
  return <div className="flex flex-col items-center">
      <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 
          ${isUnlocked ? 'bg-gradient-to-br from-[#93C5FD] to-[#3B82F6] shadow-md' : 'bg-gray-200'}`}>
        <span className="text-2xl">{icon}</span>
        {!isUnlocked && <div className="absolute inset-0 rounded-full flex items-center justify-center bg-black/30">
            <span className="text-white text-xl">🔒</span>
          </div>}
      </div>
      <span className={`text-xs font-medium text-center ${isUnlocked ? 'text-[#1E40AF]' : 'text-gray-400'}`}>
        {title}
      </span>
      {progress !== undefined && total !== undefined && <div className="w-full mt-1 bg-gray-200 rounded-full h-1.5">
          <div className="bg-[#3B82F6] h-1.5 rounded-full" style={{
        width: `${progress / total * 100}%`
      }}></div>
        </div>}
    </div>;
}