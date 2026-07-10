import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [currentView, setCurrentView] = useState('landing'); // landing, test, dashboard, roadmap, flashcards, speaking
  const [userProfile, setUserProfile] = useState({
    name: 'Alex Mercer',
    level: 'Unassigned',
    xp: 2450,
    streak: 14,
    coins: 320,
    enrolledCourses: []
  });
  const [placementResults, setPlacementResults] = useState(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const updateXp = (amount) => {
    setUserProfile(prev => ({ ...prev, xp: prev.xp + amount }));
  };

  return (
    <AppContext.Provider value={{
      darkMode, setDarkMode,
      currentView, setCurrentView,
      userProfile, setUserProfile,
      placementResults, setPlacementResults,
      updateXp
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);