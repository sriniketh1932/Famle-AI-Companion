import React, { useState } from 'react';
import { ReframeEntry, UserProfile } from '../types';
import { REFRAME_THOUGHT_STEPS } from '../constants';
import { XIcon } from './icons/UIIcons';

interface ReframeThoughtToolProps {
  userProfile: UserProfile;
  onClose: () => void;
}

const ReframeThoughtTool: React.FC<ReframeThoughtToolProps> = ({ userProfile, onClose }) => {
  const [step, setStep] = useState(0);
  const [entry, setEntry] = useState({
      negativeThought: '',
      challenge: '',
      positiveReframe: ''
  });

  const handleInputChange = (field: keyof typeof entry, value: string) => {
    setEntry(prev => ({ ...prev, [field]: value }));
  };
  
  const currentField = Object.keys(entry)[step] as keyof typeof entry;

  const handleNext = () => {
    if (step < REFRAME_THOUGHT_STEPS.length - 1) {
      setStep(step + 1);
    } else {
      // Save logic
      const reframeKey = `famleReframeEntries_${userProfile.name}`;
      const existingEntriesJson = localStorage.getItem(reframeKey);
      const existingEntries: ReframeEntry[] = existingEntriesJson ? JSON.parse(existingEntriesJson) : [];
      const newEntry: ReframeEntry = {
          id: `reframe-${Date.now()}`,
          date: Date.now(),
          ...entry
      };
      const updatedEntries = [...existingEntries, newEntry];
      localStorage.setItem(reframeKey, JSON.stringify(updatedEntries));
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-md bg-secondary-light dark:bg-secondary-dark rounded-2xl shadow-2xl relative p-6 flex flex-col" style={{minHeight: '350px'}}>
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 rounded-full text-text-light/60 dark:text-text-dark/60 hover:bg-primary-light dark:hover:bg-primary-dark"
          aria-label="Close tool"
        >
          <XIcon className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">Reframe a Thought</h2>
        <p className="text-text-light/80 dark:text-text-dark/80 mb-4">
            {REFRAME_THOUGHT_STEPS[step]}
        </p>
        <textarea
            value={entry[currentField]}
            onChange={(e) => handleInputChange(currentField, e.target.value)}
            className="w-full flex-1 mt-1 p-2 bg-primary-light dark:bg-primary-dark rounded-md text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-brand resize-none"
        />
        <button
            onClick={handleNext}
            disabled={!entry[currentField].trim()}
            className="w-full mt-4 py-2.5 bg-brand text-white font-semibold rounded-lg disabled:opacity-50"
        >
            {step === REFRAME_THOUGHT_STEPS.length - 1 ? 'Finish & Save' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default ReframeThoughtTool;