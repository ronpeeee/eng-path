import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import PlacementTest from './pages/PlacementTest';
import Dashboard from './pages/Dashboard';
import Roadmap from './pages/Roadmap';
import Flashcards from './pages/Flashcards';
import SpeakingSimulation from './pages/SpeakingSimulation';

function MainAppLayout() {
  const { currentView } = useApp();

  // Route switcher evaluation loop
  const renderActiveViewNode = () => {
    switch (currentView) {
      case 'landing': return <LandingPage />;
      case 'test': return <PlacementTest />;
      case 'dashboard': return <Dashboard />;
      case 'roadmap': return <Roadmap />;
      case 'flashcards': return <Flashcards />;
      case 'speaking': return <SpeakingSimulation />;
      default: return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 flex flex-col font-sans selection:bg-[#6C63FF]/20">
      <Navbar />
      <main className="flex-grow relative z-10">
        {renderActiveViewNode()}
      </main>
      
      {/* Modern SaaS Footer Architecture */}
      <footer className="border-t border-slate-200/60 dark:border-slate-900 bg-white dark:bg-slate-950 text-slate-400 text-xs py-8 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-medium">© 2026 AuraEnglish SaaS Ecosystem. All development parameters validated.</span>
          <div className="flex gap-6 font-semibold text-slate-500 dark:text-slate-400">
            <a href="#" className="hover:text-[#6C63FF] transition-colors">Security Specification</a>
            <a href="#" className="hover:text-[#6C63FF] transition-colors">API Architecture</a>
            <a href="#" className="hover:text-[#6C63FF] transition-colors">SLA Infrastructure</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppLayout />
    </AppProvider>
  );
}