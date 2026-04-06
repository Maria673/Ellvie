import React from 'react';
import { Header } from './Header';
import { BottomNavigation } from './BottomNavigation';
import { useApp } from '../../context/AppContext';

interface MobileLayoutProps {
  children: React.ReactNode;
  activePage: string;
  onLogout: () => void;
}

export function MobileLayout({
  children,
  activePage,
  onLogout
}: MobileLayoutProps) {
  const {
    currentUser,
    isAuthenticated
  } = useApp();

  // Détermine si on doit afficher la navigation du bas
  const shouldShowBottomNav = () => {
    if (!isAuthenticated) return false;
    if (!currentUser) return false;
    
    // Les patients voient toujours la navigation
    if (currentUser.role === 'patient') return true;
    
    // Les médecins et admins ne voient pas la navigation du bas
    return false;
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F0F9FF]">
      <div className="absolute top-0 left-0 w-full h-64 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWJzdHJhY3QlMjBibHVlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60')] bg-cover opacity-10 z-0"></div>
      <Header onLogout={onLogout} />
      <main className={`flex-1 pt-16 overflow-auto relative z-10 ${shouldShowBottomNav() ? 'pb-20' : 'pb-4'}`}>
        {children}
      </main>
      {shouldShowBottomNav() && <BottomNavigation activePage={activePage} />}
    </div>
  );
}