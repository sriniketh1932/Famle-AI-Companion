import React, { useState, useEffect } from 'react';
import { XIcon } from './icons/UIIcons';

interface BreathingExerciseProps {
  onClose: () => void;
}

type BreathingPhase = 'in' | 'hold1' | 'out' | 'hold2';
const PHASES: BreathingPhase[] = ['in', 'hold1', 'out', 'hold2'];
const PHASE_DURATION = 4000; // 4 seconds per phase

const BreathingExercise: React.FC<BreathingExerciseProps> = ({ onClose }) => {
  const [phaseIndex, setPhaseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhaseIndex((prevIndex) => (prevIndex + 1) % PHASES.length);
    }, PHASE_DURATION);

    // Total duration for one cycle is 16 seconds. Run for ~1 minute. 4 cycles = 64s.
    const timeout = setTimeout(onClose, PHASE_DURATION * PHASES.length * 4);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onClose]);

  const currentPhase = PHASES[phaseIndex];
  
  const getPhaseText = () => {
    switch (currentPhase) {
      case 'in': return 'Breathe In...';
      case 'out': return 'Breathe Out...';
      case 'hold1':
      case 'hold2': return 'Hold';
      default: return '';
    }
  };

  const getAnimationClass = () => {
    switch(currentPhase) {
        case 'in': return 'animate-breathe-in';
        case 'out': return 'animate-breathe-out';
        default: return '';
    }
  };

  return (
    <div className="fixed inset-0 bg-primary-light dark:bg-primary-dark z-50 flex flex-col items-center justify-center p-4 animate-fade-in">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-text-light/70 dark:text-text-dark/70 hover:text-text-light dark:hover:text-text-dark"
        aria-label="Close breathing exercise"
      >
        <XIcon className="w-8 h-8" />
      </button>

      <div className="relative flex items-center justify-center w-64 h-64">
        <div className={`absolute w-full h-full bg-accent-light/20 dark:bg-accent-dark/20 rounded-full ${getAnimationClass()}`}></div>
        <div className={`w-32 h-32 bg-accent-light dark:bg-accent-dark rounded-full transition-transform duration-[4000ms] ease-in-out ${getAnimationClass()}`}></div>
        <p className="absolute text-2xl font-semibold text-white">
          {getPhaseText()}
        </p>
      </div>
      <p className="text-text-light/80 dark:text-text-dark/80 mt-12 text-lg text-center">
        Follow the rhythm. Find your calm.
      </p>
    </div>
  );
};

// Add breathing animations to CSS
const styles = document.createElement('style');
styles.innerHTML = `
  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  .animate-fade-in { animation: fade-in 0.5s ease-out; }

  @keyframes breathe-in {
    from { transform: scale(0.75); }
    to { transform: scale(1); }
  }
  .animate-breathe-in { animation: breathe-in 4s ease-in-out forwards; }

  @keyframes breathe-out {
    from { transform: scale(1); }
    to { transform: scale(0.75); }
  }
  .animate-breathe-out { animation: breathe-out 4s ease-in-out forwards; }
`;
document.head.appendChild(styles);

export default BreathingExercise;
