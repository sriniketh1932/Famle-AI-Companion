import React, { useState, useEffect, useRef, useCallback } from 'react';
import Message from './Message';
import ChatInput from './ChatInput';
import QuickReply from './QuickReply';
import MoodSelector from './MoodSelector';
import { Sender, Message as MessageType, Mood, UserProfile, Symptom, MoodEntry } from '../types';
import { QUICK_REPLIES, MOOD_OPTIONS, DAILY_CHECKIN_PROMPTS } from '../constants';
import { startChat, sendMessage } from '../services/geminiService';
import { compressImage } from '../utils/imageCompressor';

interface ChatWindowProps {
  userProfile: UserProfile;
  isTtsEnabled: boolean;
  language: string;
  isConversationMode: boolean; // Controlled by parent now
  speak: (text: string, onEndCallback?: () => void) => void;
  onToggleConversationMode: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ 
    userProfile, 
    isTtsEnabled, 
    language, 
    isConversationMode,
    speak,
    onToggleConversationMode
}) => {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showMoodSelector, setShowMoodSelector] = useState(false);
  const [dailyPrompt, setDailyPrompt] = useState(DAILY_CHECKIN_PROMPTS[0]);
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const isMounted = useRef(true);

  const chatHistoryKey = `famleChatHistory_${userProfile.name}`;

  useEffect(() => {
    isMounted.current = true;
    return () => { isMounted.current = false; }
  }, []);

  // Load messages from localStorage and initialize chat service
  useEffect(() => {
    const historyJSON = localStorage.getItem(chatHistoryKey);
    const history: MessageType[] = historyJSON ? JSON.parse(historyJSON) : [];
    
    if (history.length === 0) {
        const welcomeMessage: MessageType = {
            id: 'welcome-1',
            sender: Sender.AI,
            text: `Hi ${userProfile.name}, it's wonderful to see you. I'm Famle, your personal companion. How can I support you today?`,
            timestamp: Date.now(),
        };
        setMessages([welcomeMessage]);
    } else {
        setMessages(history);
    }
    startChat(history, userProfile, userProfile.selectedSymptoms || []);
  }, [userProfile, chatHistoryKey]);

  useEffect(() => {
    try {
        if(messages.length > 0){
            localStorage.setItem(chatHistoryKey, JSON.stringify(messages));
        }
    } catch (e) {
        console.error("Failed to save messages to localStorage:", e);
        alert("Your chat history is too large to save. Please consider clearing the chat.");
    }
  }, [messages, chatHistoryKey]);
  
    // Daily mood check-in logic
  useEffect(() => {
    const today = new Date().toDateString();
    
    // Check if a mood entry for today already exists. This is the source of truth.
    const moodHistoryKey = `famleMoodHistory_${userProfile.name}`;
    const storedHistory = localStorage.getItem(moodHistoryKey);
    const history: MoodEntry[] = storedHistory ? JSON.parse(storedHistory) : [];
    const hasTodayEntry = history.some(entry => new Date(entry.date).toDateString() === today);
    
    if (!hasTodayEntry) {
      setDailyPrompt(DAILY_CHECKIN_PROMPTS[Math.floor(Math.random() * DAILY_CHECKIN_PROMPTS.length)]);
      setShowMoodSelector(true);
    }
  }, [userProfile.name]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);
  
  const handleSend = useCallback(async (text: string, imageFile?: File): Promise<string> => {
    if ((!text.trim() && !imageFile) || !isMounted.current) return "";

    let compressedDataUrl: string | undefined;
    if (imageFile) {
        try {
            compressedDataUrl = await compressImage(imageFile);
        } catch (error) {
            console.error("Failed to compress image:", error);
            alert("Sorry, there was an error processing your image.");
            return "";
        }
    }

    const userMessage: MessageType = { id: `user-${Date.now()}`, sender: Sender.User, text, timestamp: Date.now(), image: compressedDataUrl };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    const imageBase64 = compressedDataUrl?.split(',')[1];
    const imageMimeType = compressedDataUrl?.substring(5, compressedDataUrl?.indexOf(';'));
    
    const aiResponseText = await sendMessage(text, imageBase64, imageMimeType);

    if (isMounted.current) {
        const aiMessage: MessageType = { id: `ai-${Date.now()}`, sender: Sender.AI, text: aiResponseText, timestamp: Date.now() };
        setMessages([...newMessages, aiMessage]);
        
        setIsLoading(false);
    
        if (!isConversationMode) {
          speak(aiResponseText);
        }
        return aiResponseText;
    }
    return "";
  }, [messages, isConversationMode, speak]);


  const handleMoodSelect = (moods: Mood[]) => {
    setShowMoodSelector(false);
    const moodText = "Here's how I'm feeling today: " + moods.join(', ');
    handleSend(moodText);

    // Save mood entry for tracking
    const moodHistoryKey = `famleMoodHistory_${userProfile.name}`;
    const storedHistory = localStorage.getItem(moodHistoryKey);
    const history: MoodEntry[] = storedHistory ? JSON.parse(storedHistory) : [];
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize to start of day
    
    // Remove any other entry for today to prevent duplicates
    const filteredHistory = history.filter(entry => {
        const entryDate = new Date(entry.date);
        entryDate.setHours(0,0,0,0);
        return entryDate.getTime() !== today.getTime();
    });

    const newEntry: MoodEntry = { date: Date.now(), moods };
    const updatedHistory = [...filteredHistory, newEntry];
    updatedHistory.sort((a, b) => a.date - b.date); // Sort entries chronologically
    localStorage.setItem(moodHistoryKey, JSON.stringify(updatedHistory));

    // Set the check-in flag now that the entry is saved.
    localStorage.setItem(`famleLastCheckin_${userProfile.name}`, new Date().toDateString());
  };
  
  // Public method for parent component to trigger a send, needed for conversation mode.
  useEffect(() => {
    (window as any).handleExternalSend = handleSend;
    return () => {
      delete (window as any).handleExternalSend;
    }
  }, [handleSend]);
  
  return (
    <>
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
        {messages.map((msg, index) => (
          <Message key={`${msg.id}-${index}`} message={msg} />
        ))}
        {isLoading && (
          <div className="flex justify-start">
              <div className="flex items-center space-x-2 pl-4">
                  <div className="w-2 h-2 rounded-full bg-accent-light dark:bg-accent-dark animate-pulse"></div>
                  <div className="w-2 h-2 rounded-full bg-accent-light dark:bg-accent-dark animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 rounded-full bg-accent-light dark:bg-accent-dark animate-pulse" style={{animationDelay: '0.4s'}}></div>
              </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {showMoodSelector && (
          <MoodSelector prompt={dailyPrompt} options={MOOD_OPTIONS} onSelect={handleMoodSelect} onClose={() => setShowMoodSelector(false)} />
      )}
      
      {messages.length <= 1 && !showMoodSelector && (
        <div className="p-4 border-t border-primary-light dark:border-primary-dark flex flex-wrap gap-2 justify-center">
          {QUICK_REPLIES.map((text) => (
            <QuickReply key={text} text={text} onSend={handleSend} />
          ))}
        </div>
      )}

      <ChatInput 
        onSend={handleSend} 
        disabled={isLoading} 
        language={language} 
        onToggleConversationMode={onToggleConversationMode}
      />
      
    </>
  );
};

export default ChatWindow;