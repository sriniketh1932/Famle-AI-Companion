import React, { useState, useMemo } from 'react';
import { POSITIVE_AFFIRMATIONS } from '../constants';
import { XIcon } from './icons/UIIcons';

interface AffirmationsToolProps {
  onClose: () => void;
}

const AffirmationsTool: React.FC<AffirmationsToolProps> = ({ onClose }) => {
    // Shuffle affirmations once on component mount
    const shuffledAffirmations = useMemo(() => 
        [...POSITIVE_AFFIRMATIONS].sort(() => Math.random() - 0.5), 
    []);
  
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % shuffledAffirmations.length);
    };

    return (
        <div className="fixed inset-0 bg-primary-light dark:bg-primary-dark z-50 flex flex-col items-center justify-center p-4 animate-fade-in text-center">
            <button
                onClick={onClose}
                className="absolute top-4 right-4 text-text-light/70 dark:text-text-dark/70 hover:text-text-light dark:hover:text-text-dark"
                aria-label="Close affirmations"
            >
                <XIcon className="w-8 h-8" />
            </button>
            <div className="flex-1 flex flex-col justify-center items-center max-w-lg">
                <p className="text-3xl md:text-4xl font-semibold text-text-light dark:text-text-dark leading-tight">
                    "{shuffledAffirmations[currentIndex]}"
                </p>
            </div>
            <div className="mb-8">
                <button
                    onClick={handleNext}
                    className="px-8 py-3 bg-accent-light dark:bg-accent-dark text-white font-bold rounded-full shadow-lg hover:opacity-90 transition-opacity"
                >
                    Next Affirmation
                </button>
            </div>
        </div>
    );
};
export default AffirmationsTool;
