import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sun, Moon, Menu, X, GraduationCap, Flame, Award, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { darkMode, setDarkMode, currentView, setCurrentView, userProfile } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigationItems = [
    { id: 'landing', label: 'Home' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'roadmap', label: 'Learning Path' },
    { id: 'flashcards', label: 'Flashcards' },
    { id: 'speaking', label: 'AI Speech Studio' }
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-slate-900/70 border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentView('landing')}>
            <div className="p-2.5 bg-gradient-to-tr from-[#6C63FF] to-[#8B5CF6] rounded-xl shadow-lg shadow-purple-500/20">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 via-[#6C63FF] to-[#8B5CF6] dark:from-white dark:via-[#a855f7] dark:to-[#8B5CF6] bg-clip-text text-transparent">
              AuraEnglish
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  currentView === item.id 
                    ? 'text-[#6C63FF] dark:text-[#a855f7]' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/50 dark:hover:bg-slate-800/50'
                }`}
              >
                {item.label}
                {currentView === item.id && (
                  <motion.div layoutId="navIndicator" className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#6C63FF] dark:bg-[#a855f7] rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* User Profile & Interactive Badges */}
          <div className="hidden md:flex items-center gap-4">
            {currentView !== 'landing' && (
              <div className="flex items-center gap-3 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full border border-slate-200/50 dark:border-slate-700/50">
                <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                  <Flame className="w-4 h-4 fill-current" /> {userProfile.streak}d
                </div>
                <div className="w-px h-4 bg-slate-300 dark:bg-slate-600" />
                <div className="flex items-center gap-1 text-purple-500 font-bold text-sm">
                  <Award className="w-4 h-4" /> {userProfile.xp} XP
                </div>
              </div>
            )}

            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 text-slate-700 dark:text-slate-300 hover:scale-105 transition-transform"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {currentView === 'landing' ? (
              <button 
                onClick={() => setCurrentView('test')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] hover:from-[#5b52ee] hover:to-[#7c4ee4] text-white font-medium text-sm shadow-lg shadow-purple-500/20 transition-all hover:scale-[1.02]"
              >
                Placement Test
              </button>
            ) : (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-400 to-teal-500 flex items-center justify-center font-bold text-white shadow-md">
                {userProfile.name.split(' ').map(n => n[0]).join('')}
              </div>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center gap-3">
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Navigation Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-6 flex flex-col gap-3 shadow-xl"
          >
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setCurrentView(item.id); setMobileOpen(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium ${
                  currentView === item.id ? 'bg-purple-50 dark:bg-purple-950/40 text-[#6C63FF]' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
            {currentView === 'landing' && (
              <button 
                onClick={() => { setCurrentView('test'); setMobileOpen(false); }}
                className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] text-white font-medium text-center shadow-md"
              >
                Take Placement Test
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}