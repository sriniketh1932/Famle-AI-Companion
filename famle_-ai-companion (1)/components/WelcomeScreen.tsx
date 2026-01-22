import React, { useState } from 'react';
import { Logo } from './icons/Logo';
import CountryInput from './CountryInput';
import { UserProfile } from '../types';

interface WelcomeScreenProps {
  onLogin: (profile: Omit<UserProfile, 'selectedSymptoms' | 'customSymptoms'>) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onLogin }) => {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState({ name: '', country: '', reason: '' });

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      onLogin(profile);
    }
  };
  
  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  }

  const isNextDisabled = () => {
    switch (step) {
      case 0: return !profile.name.trim();
      case 1: return !profile.country.trim();
      case 2: return !profile.reason.trim();
      default: return true;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <>
            <h2 className="text-xl font-semibold mb-4 text-text-light dark:text-text-dark">What should I call you?</h2>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              placeholder="Your name"
              className="w-full px-4 py-3 bg-primary-light dark:bg-primary-dark border-2 border-accent-light/50 dark:border-accent-dark/50 rounded-lg text-text-light dark:text-text-dark placeholder-text-light/50 dark:placeholder-text-dark/50 focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark"
              autoFocus
            />
          </>
        );
      case 1:
        return (
          <>
            <h2 className="text-xl font-semibold mb-4 text-text-light dark:text-text-dark">Where are you from?</h2>
            <CountryInput
                value={profile.country}
                onChange={(country) => setProfile({ ...profile, country })}
            />
            <p className="text-xs text-gray-400 mt-2">This helps me provide relevant resources if you need them.</p>
          </>
        );
      case 2:
        return (
          <>
            <h2 className="text-xl font-semibold mb-4 text-text-light dark:text-text-dark">What brings you here today?</h2>
            <textarea
              value={profile.reason}
              onChange={(e) => setProfile({ ...profile, reason: e.target.value })}
              placeholder="e.g., To have a space to talk, manage stress..."
              rows={3}
              className="w-full px-4 py-3 bg-primary-light dark:bg-primary-dark border-2 border-accent-light/50 dark:border-accent-dark/50 rounded-lg text-text-light dark:text-text-dark placeholder-text-light/50 dark:placeholder-text-dark/50 focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark resize-none"
            />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto p-8 bg-secondary-light dark:bg-secondary-dark rounded-2xl shadow-2xl text-center flex flex-col items-center">
      <Logo className="w-16 h-16 mb-4 text-brand" />
      <h1 className="text-3xl font-bold text-text-light dark:text-text-dark mb-2">Welcome to Famle</h1>
      <p className="text-text-light/80 dark:text-text-dark/80 mb-6">Let's get to know you a little.</p>
      
      <div className="w-full min-h-[100px] mb-4">
        {renderStep()}
      </div>

      <div className="w-full flex items-center space-x-2">
        {step > 0 && <button onClick={handleBack} className="py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg text-text-light dark:text-text-dark">Back</button>}
        <button
          onClick={handleNext}
          disabled={isNextDisabled()}
          className="w-full py-3 bg-brand text-white font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {step === 2 ? "Let's Begin" : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;