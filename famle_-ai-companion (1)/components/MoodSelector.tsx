import React, { useState } from 'react';
import { Mood } from '../types';
import { XIcon } from './icons/UIIcons';

interface MoodSelectorProps {
  prompt: string;
  options: Mood[];
  onSelect: (moods: Mood[]) => void;
  onClose: () => void;
}

const MoodSelector: React.FC<MoodSelectorProps> = ({ prompt, options, onSelect, onClose }) => {
  const [selectedMoods, setSelectedMoods] = useState<Mood[]>([]);

  const toggleMood = (mood: Mood) => {
    setSelectedMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]
    );
  };

  const handleSubmit = () => {
    if (selectedMoods.length > 0) {
      onSelect(selectedMoods);
    }
  };

  return (
    <div className="p-4 border-t border-primary-light dark:border-primary-dark bg-secondary-light dark:bg-secondary-dark">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-text-light dark:text-text-dark">{prompt}</h3>
        <button onClick={onClose} className="p-1 rounded-full hover:bg-primary-light dark:hover:bg-primary-dark">
          <XIcon className="w-4 h-4 text-text-light/70 dark:text-text-dark/70" />
        </button>
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        {options.map((mood) => (
          <button
            key={mood}
            onClick={() => toggleMood(mood)}
            className={`px-3 py-1.5 rounded-full text-sm transition-all duration-200 border
              ${selectedMoods.includes(mood)
                ? 'bg-accent-light dark:bg-accent-dark text-white border-transparent'
                : 'bg-primary-light dark:bg-primary-dark text-text-light dark:text-text-dark border-accent-light/50 dark:border-accent-dark/50'
              }`}
          >
            {mood}
          </button>
        ))}
      </div>
      <button
        onClick={handleSubmit}
        disabled={selectedMoods.length === 0}
        className="w-full py-2 bg-accent-light dark:bg-accent-dark text-white font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Share
      </button>
    </div>
  );
};

export default MoodSelector;
