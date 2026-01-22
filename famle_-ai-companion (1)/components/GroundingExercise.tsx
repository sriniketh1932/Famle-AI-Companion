import React, { useState } from 'react';
import { GROUNDING_STEPS } from '../constants';
import { XIcon } from './icons/UIIcons';

interface GroundingExerciseProps {
  onClose: () => void;
}

const GroundingExercise: React.FC<GroundingExerciseProps> = ({ onClose }) => {
  const [step, setStep] = useState(0);
  const currentStep = GROUNDING_STEPS[step];

  const handleNext = () => {
    if (step < GROUNDING_STEPS.length - 1) {
      setStep(step + 1);
    } else {
      onClose();
    }
  };

  const isLastStep = step === GROUNDING_STEPS.length - 1;

  return (
    <div className="fixed inset-0 bg-primary-light dark:bg-primary-dark z-50 flex flex-col items-center justify-center p-4 animate-fade-in text-center">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-text-light/70 dark:text-text-dark/70 hover:text-text-light dark:hover:text-text-dark"
        aria-label="Close grounding exercise"
      >
        <XIcon className="w-8 h-8" />
      </button>
      
      <div className="max-w-md">
        <h2 className="text-4xl font-bold text-accent-light dark:text-accent-dark mb-4">
          {currentStep.instruction}
        </h2>
        <p className="text-lg text-text-light/80 dark:text-text-dark/80">
          {currentStep.detail}
        </p>
      </div>

      <div className="absolute bottom-10 left-0 right-0 px-4">
        <button
          onClick={handleNext}
          className="w-full max-w-xs mx-auto py-3 bg-accent-light dark:bg-accent-dark text-white font-bold rounded-lg shadow-lg hover:opacity-90 transition-opacity"
        >
          {isLastStep ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
};
export default GroundingExercise;
