import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, BookOpen, Activity, Calendar, MessageCircle } from 'lucide-react';
interface BottomNavigationProps {
  activePage: string;
}
export function BottomNavigation({
  activePage
}: BottomNavigationProps) {
  const navigate = useNavigate();
  const navItems = [{
    id: 'home',
    label: 'Accueil',
    icon: Home,
    path: '/'
  }, {
    id: 'advice',
    label: 'Conseils',
    icon: BookOpen,
    path: '/advice'
  }, {
    id: 'medical',
    label: 'Suivi',
    icon: Activity,
    path: '/medical'
  }, {
    id: 'calendar',
    label: 'Agenda',
    icon: Calendar,
    path: '/calendar'
  }, {
    id: 'chat',
    label: 'Questions',
    icon: MessageCircle,
    path: '/chat'
  }];
  const handleNavigation = (path: string) => {
    navigate(path);
  };
  return <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-lg rounded-t-3xl h-20 flex justify-around items-center z-10">
      {navItems.map(item => {
      const isActive = activePage === item.id;
      const Icon = item.icon;
      return <button key={item.id} className={`flex flex-col items-center justify-center w-1/5 h-full pt-2 transition-all duration-300 ${isActive ? 'text-[#3B82F6] scale-110 -translate-y-1' : 'text-gray-400 hover:text-[#60A5FA] hover:scale-105'}`} onClick={() => handleNavigation(item.path)}>
            <div className={`relative ${isActive ? 'animate-bounce' : ''}`}>
              <Icon size={24} />
              {isActive && <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#0EA5E9] rounded-full"></span>}
            </div>
            <span className="text-xs mt-1 font-medium">{item.label}</span>
          </button>;
    })}
    </nav>;
}