import React from 'react';
import { XIcon, MicrophoneIcon, SpeakingWaveformIcon } from './icons/UIIcons';

interface ConversationModeProps {
  isListening: boolean;
  isSpeaking: boolean;
  onClose: () => void;
  onInteractionStart: () => void;
  onInteractionEnd: () => void;
}

const ConversationMode: React.FC<ConversationModeProps> = ({ 
  isListening,
  isSpeaking,
  onClose,
  onInteractionStart,
  onInteractionEnd
}) => {

  const getHelperText = () => {
    if(isSpeaking) return "Famle is responding...";
    if(isListening) return "Listening...";
    return "Tap and hold to speak";
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4 animate-fade-in">
      <button 
        onClick={onClose} 
        className="absolute top-4 right-4 text-white/70 hover:text-white"
        aria-label="Close conversation mode"
      >
        <XIcon className="w-8 h-8" />
      </button>

      <div 
        className={`relative w-48 h-48 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${isListening || isSpeaking ? 'bg-accent-dark/80' : 'bg-accent-light/80 dark:bg-accent-dark/60'}`}
        onMouseDown={onInteractionStart}
        onMouseUp={onInteractionEnd}
        onMouseLeave={onInteractionEnd}
        onTouchStart={onInteractionStart}
        onTouchEnd={onInteractionEnd}
      >
        {isSpeaking ? (
            <SpeakingWaveformIcon className="w-16 h-16 text-white"/>
        ) : (
            <MicrophoneIcon className="w-16 h-16 text-white" />
        )}

        {/* Pulsing animation when listening */}
        {isListening && (
          <div className="absolute inset-0 rounded-full border-4 border-white/50 animate-pulse"></div>
        )}
      </div>

      <p className="text-white/80 mt-8 text-lg text-center min-h-[28px]">
        {getHelperText()}
      </p>
    </div>
  );
};

// Add fade-in animation to CSS
const styles = document.createElement('style');
styles.innerHTML = `
  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  .animate-fade-in {
    animation: fade-in 0.3s ease-out;
  }
`;
document.head.appendChild(styles);

export default ConversationMode;