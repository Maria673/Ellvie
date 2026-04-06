import React from 'react';
interface DailyStreakProps {
  currentStreak: number;
  daysCompleted: boolean[];
}
export function DailyStreak({
  currentStreak,
  daysCompleted
}: DailyStreakProps) {
  const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  return <div className="bg-[#3B82F6] rounded-2xl p-4 shadow-md">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-white">Votre série</h3>
        <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
          <span className="text-white font-bold">{currentStreak}</span>
          <span className="text-white ml-1">jours</span>
          <span className="text-yellow-300 text-xl ml-1">🔥</span>
        </div>
      </div>
      <div className="flex justify-between">
        {days.map((day, index) => <div key={index} className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 
                ${daysCompleted[index] ? 'bg-white text-[#3B82F6]' : 'bg-white/20 text-white/60'}`}>
              {day}
            </div>
            {daysCompleted[index] && <span className="text-xs">✓</span>}
          </div>)}
      </div>
    </div>;
}