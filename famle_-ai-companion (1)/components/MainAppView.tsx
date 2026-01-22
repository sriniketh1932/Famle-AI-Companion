import React, { useState, useEffect, useCallback, useRef } from 'react';
import Header from './Header';
import ChatWindow from './ChatWindow';
import JournalScreen from './JournalScreen';
import ToolsScreen from './ToolsScreen';
import SymptomsScreen from './SymptomsScreen';
import ProfileScreen from './ProfileScreen';
import BottomNav from './BottomNav';
import ConversationMode from './ConversationMode';
import SOSModal from './SOSModal';
import ConfirmationModal from './ConfirmationModal';
import BreathingExercise from './BreathingExercise';
import GratitudeTool from './GratitudeTool';
import AffirmationsTool from './AffirmationsTool';
import MindfulListeningTool from './MindfulListeningTool';
import GroundingExercise from './GroundingExercise';
import TodaysGoalTool from './TodaysGoalTool';
import ReframeThoughtTool from './ReframeThoughtTool';
import { UserProfile } from '../types';
import { clearChat as clearGeminiChat } from '../services/geminiService';

type ActiveTab = 'chat' | 'symptoms' | 'journal' | 'tools' | 'profile';

interface MainAppViewProps {
  userProfile: UserProfile;
  onLogout: () => void;
  onProfileUpdate: (profile: UserProfile) => void;
}

const MainAppView: React.FC<MainAppViewProps> = ({ userProfile, onLogout, onProfileUpdate }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('chat');
  
  // Modals and Overlays State
  const [showSos, setShowSos] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showBreathing, setShowBreathing] = useState(false);
  const [showGratitude, setShowGratitude] = useState(false);
  const [showAffirmations, setShowAffirmations] = useState(false);
  const [showListening, setShowListening] = useState(false);
  const [showGrounding, setShowGrounding] = useState(false);
  const [showTodaysGoal, setShowTodaysGoal] = useState(false);
  const [showReframeThought, setShowReframeThought] = useState(false);
  const [isConversationMode, setIsConversationMode] = useState(false);
  
  // Voice & TTS State
  const [isTtsEnabled, setIsTtsEnabled] = useState(() => localStorage.getItem('famleIsTtsEnabled') === 'true');
  const [originalTtsState, setOriginalTtsState] = useState(isTtsEnabled);
  const [language, setLanguage] = useState(() => localStorage.getItem('famleLanguage') || 'en-US');
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState(() => localStorage.getItem('famleVoiceURI') || '');
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  // Speech Recognition State
  const [isListening, setIsListening] = useState(false);
  const conversationRecognitionRef = useRef<SpeechRecognition | null>(null);
  
  const [chatKey, setChatKey] = useState(0);
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        if(availableVoices.length > 0) {
            setVoices(availableVoices);
            if(!localStorage.getItem('famleVoiceURI')) {
                const defaultVoice = availableVoices.find(v => v.lang.startsWith('en') && v.localService);
                if (defaultVoice) setSelectedVoiceURI(defaultVoice.voiceURI);
            }
        }
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
        isMounted.current = false;
        if(window.speechSynthesis) window.speechSynthesis.cancel();
    }
  }, []);

  const speak = useCallback((text: string) => {
    if (!isTtsEnabled || !text || !isMounted.current) {
        return;
    }
    
    const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) || [text];
    
    window.speechSynthesis.cancel();
    setIsSpeaking(true);

    sentences.forEach((sentence, index) => {
      const utterance = new SpeechSynthesisUtterance(sentence.trim());
      const voice = voices.find(v => v.voiceURI === selectedVoiceURI);
      if (voice) utterance.voice = voice;
      utterance.lang = language;
      utterance.rate = 1;
      utterance.pitch = 1.0;
      
      if (index === sentences.length - 1) { // This is the last sentence
          utterance.onend = () => {
            if (isMounted.current) setIsSpeaking(false);
          };
      }
      window.speechSynthesis.speak(utterance);
    });

  }, [isTtsEnabled, voices, selectedVoiceURI, language]);
  
  const handleVoiceResult = useCallback(async (transcript: string) => {
    if (transcript && isMounted.current && (window as any).handleExternalSend) {
      const aiResponse = await (window as any).handleExternalSend(transcript);
      if (aiResponse && isMounted.current && isConversationMode) {
        speak(aiResponse);
      }
    }
  }, [speak, isConversationMode]);

  useEffect(() => {
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) return;
    
    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = false; // "Tap and hold" works best with this off
    recognition.interimResults = false;
    recognition.lang = language;
    
    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      if (transcript) {
        handleVoiceResult(transcript);
      }
    };
    
    recognition.onerror = (event) => { console.error('Speech recognition error:', event); if(isMounted.current) setIsListening(false); };
    recognition.onend = () => { if(isMounted.current) setIsListening(false); };
    
    conversationRecognitionRef.current = recognition;
  }, [language, handleVoiceResult]);

  const handleInteractionStart = () => {
    if (conversationRecognitionRef.current && !isListening && isMounted.current) {
      try {
        conversationRecognitionRef.current.start();
        setIsListening(true);
      } catch (e) {
        console.error("Could not start recognition:", e);
        setIsListening(false);
      }
    }
  };

  const handleInteractionEnd = () => {
    if (conversationRecognitionRef.current && isListening && isMounted.current) {
      conversationRecognitionRef.current.stop();
      // onend and onresult will handle the state changes
    }
  };

  const toggleConversationMode = useCallback(() => {
      const nextState = !isConversationMode;
      setIsConversationMode(nextState);

      if (nextState) {
          // Entering voice mode: save current TTS state and turn TTS on.
          setOriginalTtsState(isTtsEnabled);
          setIsTtsEnabled(true);
          window.speechSynthesis.cancel();
          setIsSpeaking(false);
      } else {
          // Exiting voice mode: restore original TTS state.
          setIsTtsEnabled(originalTtsState);
          if (conversationRecognitionRef.current && isListening) {
            conversationRecognitionRef.current.stop();
          }
          window.speechSynthesis.cancel();
          setIsSpeaking(false);
      }
  }, [isConversationMode, isTtsEnabled, originalTtsState, isListening]);


  const handleClearChat = () => {
    setShowClearConfirm(true);
  };

  const confirmClearChat = () => {
    window.speechSynthesis.cancel();
    clearGeminiChat();
    localStorage.removeItem(`famleChatHistory_${userProfile.name}`);
    setChatKey(prevKey => prevKey + 1); // Force re-mount of ChatWindow
    setShowClearConfirm(false);
  };

  const handleTtsToggle = () => {
      const newValue = !isTtsEnabled;
      setIsTtsEnabled(newValue);
      localStorage.setItem('famleIsTtsEnabled', String(newValue));
      if (!newValue) window.speechSynthesis.cancel();
  };
  
  const handleVoiceChange = (voiceURI: string) => {
      setSelectedVoiceURI(voiceURI);
      localStorage.setItem('famleVoiceURI', voiceURI);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'symptoms':
        return <SymptomsScreen userProfile={userProfile} onProfileUpdate={onProfileUpdate} />;
      case 'journal':
        return <JournalScreen userProfile={userProfile} />;
      case 'tools':
        return <ToolsScreen 
            onStartBreathing={() => setShowBreathing(true)}
            onStartGratitude={() => setShowGratitude(true)}
            onStartAffirmations={() => setShowAffirmations(true)}
            onStartListening={() => setShowListening(true)}
            onStartGrounding={() => setShowGrounding(true)}
            onStartTodaysGoal={() => setShowTodaysGoal(true)}
            onStartReframeThought={() => setShowReframeThought(true)}
        />;
       case 'profile':
        return <ProfileScreen userProfile={userProfile} onProfileUpdate={onProfileUpdate} />;
      case 'chat':
      default:
        return <ChatWindow 
          key={chatKey}
          userProfile={userProfile} 
          isTtsEnabled={isTtsEnabled}
          language={language}
          isConversationMode={isConversationMode}
          speak={speak}
          onToggleConversationMode={toggleConversationMode}
        />;
    }
  };

  return (
    <div className="h-full w-full sm:h-[95vh] sm:max-h-[800px] w-full max-w-lg mx-auto bg-secondary-light dark:bg-secondary-dark flex flex-col shadow-2xl sm:rounded-2xl overflow-hidden">
      <Header
        onLogout={onLogout}
        onClearChat={handleClearChat}
        isTtsEnabled={isTtsEnabled}
        onTtsToggle={handleTtsToggle}
        voices={voices}
        currentVoiceURI={selectedVoiceURI}
        onVoiceChange={handleVoiceChange}
        onShowSos={() => setShowSos(true)}
      />
      <main className="flex-1 flex flex-col overflow-y-auto">
        {renderContent()}
      </main>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {isConversationMode && (
          <ConversationMode
            isListening={isListening}
            isSpeaking={isSpeaking}
            onClose={toggleConversationMode}
            onInteractionStart={handleInteractionStart}
            onInteractionEnd={handleInteractionEnd}
          />
      )}
      {showSos && <SOSModal userProfile={userProfile} onClose={() => setShowSos(false)} />}
      {showClearConfirm && (
        <ConfirmationModal
            isOpen={showClearConfirm}
            title="Clear Chat History"
            message="Are you sure you want to delete all messages? This action cannot be undone."
            onConfirm={confirmClearChat}
            onCancel={() => setShowClearConfirm(false)}
            confirmText="Clear Chat"
        />
      )}
      {showBreathing && <BreathingExercise onClose={() => setShowBreathing(false)} />}
      {showGratitude && <GratitudeTool userProfile={userProfile} onClose={() => setShowGratitude(false)} />}
      {showAffirmations && <AffirmationsTool onClose={() => setShowAffirmations(false)} />}
      {showListening && <MindfulListeningTool onClose={() => setShowListening(false)} />}
      {showGrounding && <GroundingExercise onClose={() => setShowGrounding(false)} />}
      {showTodaysGoal && <TodaysGoalTool userProfile={userProfile} onClose={() => setShowTodaysGoal(false)} />}
      {showReframeThought && <ReframeThoughtTool userProfile={userProfile} onClose={() => setShowReframeThought(false)} />}
    </div>
  );
};

export default MainAppView;