import React, { useState, useEffect } from 'react';
import { UserProfile, Symptom, SymptomCategory } from '../types';
import { SYMPTOM_CATEGORIES } from '../constants';
import { XIcon } from './icons/UIIcons';

interface SymptomsScreenProps {
  userProfile: UserProfile;
  onProfileUpdate: (profile: UserProfile) => void;
}

const SymptomsScreen: React.FC<SymptomsScreenProps> = ({ userProfile, onProfileUpdate }) => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<Symptom[]>(userProfile.selectedSymptoms || []);
  const [customSymptoms, setCustomSymptoms] = useState<Symptom[]>(userProfile.customSymptoms || []);
  
  const customSymptomsKey = `famleCustomSymptoms_${userProfile.name}`;

  useEffect(() => {
    const storedCustom = localStorage.getItem(customSymptomsKey);
    if(storedCustom){
        setCustomSymptoms(JSON.parse(storedCustom));
    }
  }, [customSymptomsKey]);

  const updateProfileSymptoms = (newSelected: Symptom[], newCustom: Symptom[]) => {
      const updatedProfile = { 
          ...userProfile, 
          selectedSymptoms: newSelected, 
          customSymptoms: newCustom 
      };
      onProfileUpdate(updatedProfile);
      localStorage.setItem(customSymptomsKey, JSON.stringify(newCustom));
  };

  const handleSymptomToggle = (symptom: Symptom) => {
    let newSelection;
    if (selectedSymptoms.some(s => s.id === symptom.id)) {
      newSelection = selectedSymptoms.filter(s => s.id !== symptom.id);
    } else {
      newSelection = [...selectedSymptoms, symptom];
    }
    setSelectedSymptoms(newSelection);
    updateProfileSymptoms(newSelection, customSymptoms);
  };

  const handleAddSymptom = (categoryId: string) => {
    const newSymptomName = prompt("What symptom would you like to add?");
    if (newSymptomName && newSymptomName.trim()) {
      const newSymptom: Symptom = {
        id: `custom-${categoryId}-${Date.now()}`,
        name: newSymptomName.trim(),
        isCustom: true,
      };
      const newCustom = [...customSymptoms, newSymptom];
      setCustomSymptoms(newCustom);
      updateProfileSymptoms(selectedSymptoms, newCustom);
    }
  };

  const handleDeleteCustomSymptom = (symptomToDelete: Symptom) => {
    const newCustom = customSymptoms.filter(s => s.id !== symptomToDelete.id);
    const newSelection = selectedSymptoms.filter(s => s.id !== symptomToDelete.id);
    setCustomSymptoms(newCustom);
    setSelectedSymptoms(newSelection);
    updateProfileSymptoms(newSelection, newCustom);
  };


  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-primary-light dark:border-primary-dark">
        <h2 className="text-2xl font-bold text-text-light dark:text-text-dark">How are you feeling?</h2>
        <p className="text-sm text-text-light/80 dark:text-text-dark/80 mt-1">
          Select anything you're experiencing. This helps Famle understand you better.
        </p>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {SYMPTOM_CATEGORIES.map((category: SymptomCategory) => {
            const categoryCustomSymptoms = customSymptoms.filter(s => s.id.includes(`custom-${category.id}`));
            return (
              <div key={category.id} className="mb-6">
                <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold text-lg text-text-light dark:text-text-dark">{category.name}</h3>
                    <button 
                        onClick={() => handleAddSymptom(category.id)}
                        className="text-sm text-brand font-medium hover:underline"
                    >
                        + Add your own
                    </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[...category.symptoms, ...categoryCustomSymptoms].map((symptom: Symptom) => {
                    const isSelected = selectedSymptoms.some(s => s.id === symptom.id);
                    return (
                      <div key={symptom.id} className="relative group">
                          <button
                            onClick={() => handleSymptomToggle(symptom)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 border-2
                              ${isSelected
                                ? 'bg-brand text-white border-brand'
                                : 'bg-secondary-light dark:bg-secondary-dark text-text-light dark:text-text-dark border-gray-300 dark:border-gray-600 hover:border-brand'
                              }
                              ${symptom.isCustom ? 'pr-8' : ''}
                            `}
                          >
                            {symptom.name}
                          </button>
                          {symptom.isCustom && (
                              <button 
                                onClick={() => handleDeleteCustomSymptom(symptom)}
                                className={`absolute top-0 right-0 h-full px-2 flex items-center justify-center text-xs rounded-full
                                    ${isSelected ? 'text-white/70 hover:text-white' : 'text-gray-400 group-hover:text-red-500'}
                                `}
                                aria-label={`Delete custom symptom ${symptom.name}`}
                                >
                                <XIcon className="w-3 h-3"/>
                              </button>
                          )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )
        })}
      </div>
       <div className="p-4 border-t border-primary-light dark:border-primary-dark text-center">
            <p className="text-xs text-text-light/60 dark:text-text-dark/60">
                Your selections are saved to your profile and shared with the AI to personalize your conversation.
            </p>
        </div>
    </div>
  );
};

export default SymptomsScreen;