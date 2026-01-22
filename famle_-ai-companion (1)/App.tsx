import React, { useState, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import MainAppView from './components/MainAppView';
import { useTheme } from './hooks/useTheme';
import { UserProfile } from './types';

const App: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  useTheme(); // Initialize theme

  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem('famleUserProfile');
      if (storedProfile) {
        setUserProfile(JSON.parse(storedProfile));
      }
    } catch (error) {
      console.error("Failed to parse user profile from localStorage", error);
    }
  }, []);

  useEffect(() => {
    if (userProfile) {
      localStorage.setItem('famleUserProfile', JSON.stringify(userProfile));
    } else {
      localStorage.removeItem('famleUserProfile');
    }
  }, [userProfile]);


  const handleLogin = (profile: Omit<UserProfile, 'selectedSymptoms' | 'customSymptoms'>) => {
    setUserProfile({
      ...profile,
      selectedSymptoms: [],
      customSymptoms: [],
      age: '',
      gender: '',
      address: '',
      state: '',
      emergencyContact: '',
      recoveryGoals: [],
    });
  };

  const handleLogout = () => {
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
    // Clear all user-related data
    const theme = localStorage.getItem('famleTheme');
    localStorage.clear();
    if(theme) localStorage.setItem('famleTheme', theme);
    
    setUserProfile(null);
  }
  
  const handleProfileUpdate = (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
  }

  const renderContent = () => {
      if (userProfile) {
          return <MainAppView userProfile={userProfile} onLogout={handleLogout} onProfileUpdate={handleProfileUpdate} />;
      }
      return <WelcomeScreen onLogin={handleLogin} />;
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center font-sans bg-gray-100 dark:bg-black">
      {renderContent()}
    </div>
  );
};

export default App;