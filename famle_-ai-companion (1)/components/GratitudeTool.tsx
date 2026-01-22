import React, { useState, useEffect } from 'react';
import { GratitudeEntry, UserProfile } from '../types';
import { GRATITUDE_PROMPTS } from '../constants';
import { XIcon } from './icons/UIIcons';

interface GratitudeToolProps {
  userProfile: UserProfile;
  onClose: () => void;
}

const GratitudeTool: React.FC<GratitudeToolProps> = ({ userProfile, onClose }) => {
  const todayId = new Date().toISOString().split('T')[0]; // 'YYYY-MM-DD'
  const gratitudeKey = `famleGratitude_${userProfile.name}_${todayId}`;

  const [entry, setEntry] = useState<GratitudeEntry>({ id: todayId, items: ['', '', ''] });
  const [isComplete, setIsComplete] = useState(false);
  
  useEffect(() => {
    const todaysEntry = localStorage.getItem(gratitudeKey);
    if (todaysEntry) {
        setEntry(JSON.parse(todaysEntry));
        setIsComplete(true);
    }
  }, [gratitudeKey]);

  const handleInputChange = (index: number, value: string) => {
    const newItems = [...entry.items] as [string, string, string];
    newItems[index] = value;
    setEntry({ ...entry, items: newItems });
  };

  const handleSave = () => {
    localStorage.setItem(gratitudeKey, JSON.stringify(entry));
    setIsComplete(true);
  };

  const allFilled = entry.items.every(item => item.trim() !== '');

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-md bg-secondary-light dark:bg-secondary-dark rounded-2xl shadow-2xl relative p-6">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 rounded-full text-text-light/60 dark:text-text-dark/60 hover:bg-primary-light dark:hover:bg-primary-dark"
          aria-label="Close gratitude tool"
        >
          <XIcon className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">Today's Gratitude</h2>
        <p className="text-text-light/80 dark:text-text-dark/80 mb-4">
          What are three good things that happened today?
        </p>

        <>
            <div className="space-y-3">
            {GRATITUDE_PROMPTS.map((prompt, index) => (
                <div key={index}>
                <label className="text-sm text-text-light/70 dark:text-text-dark/70">{prompt}</label>
                <input
                    type="text"
                    value={entry.items[index]}
                    onChange={(e) => handleInputChange(index, e.target.value)}
                    readOnly={isComplete}
                    className="w-full mt-1 p-2 bg-primary-light dark:bg-primary-dark rounded-md text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-brand read-only:opacity-70"
                />
                </div>
            ))}
            </div>
            {!isComplete && (
            <button
                onClick={handleSave}
                disabled={!allFilled}
                className="w-full mt-6 py-2.5 bg-brand text-white font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Save for Today
            </button>
            )}
            {isComplete && (
                <p className="text-center text-green-600 dark:text-green-400 mt-6 font-semibold">Thank you for reflecting today!</p>
            )}
        </>
      </div>
    </div>
  );
};
export default GratitudeTool;