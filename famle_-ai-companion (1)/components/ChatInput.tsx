import React, { useState, useRef, useEffect } from 'react';
import { SendIcon, ImageIcon, MicrophoneIcon, VoiceConversationIcon } from './icons/UIIcons';

interface ChatInputProps {
  onSend: (text: string, imageFile?: File) => void;
  disabled: boolean;
  language: string;
  onToggleConversationMode: () => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled, language, onToggleConversationMode }) => {
  const [text, setText] = useState('');
  const [image, setImage] = useState<{ file: File; preview: string } | null>(null);
  const [isSttListening, setIsSttListening] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const sttRecognitionRef = useRef<SpeechRecognition | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
        textarea.style.height = 'auto'; // Reset height
        const scrollHeight = textarea.scrollHeight;
        const maxHeight = 120; // Approx 5-6 rows
        textarea.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
    }
  }, [text]);

  useEffect(() => {
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      console.warn("Speech recognition not supported for chat input.");
      return;
    }
    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = language;
    
    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      setText(prevText => prevText ? `${prevText} ${transcript}` : transcript);
    };
    recognition.onerror = (event) => { console.error('STT error:', event); setIsSttListening(false); };
    recognition.onend = () => setIsSttListening(false);
    
    sttRecognitionRef.current = recognition;

    return () => {
        if(sttRecognitionRef.current) sttRecognitionRef.current.stop();
    }
  }, [language]);

  const handleSttToggle = () => {
    if (isSttListening) {
      sttRecognitionRef.current?.stop();
    } else {
      sttRecognitionRef.current?.start();
      setIsSttListening(true);
    }
  };

  const handleSendClick = () => {
    if (text.trim() || image) {
      onSend(text, image?.file);
      setText('');
      setImage(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendClick();
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage({ file, preview: URL.createObjectURL(file) });
       e.target.value = '';
    }
  };

  return (
    <div className="p-4 bg-secondary-light dark:bg-secondary-dark border-t border-primary-light dark:border-primary-dark">
      {image && (
        <div className="relative inline-block mb-2 group">
            <img src={image.preview} alt="Preview" className="w-20 h-20 object-cover rounded-lg" />
            <button
                onClick={() => setImage(null)}
                className="absolute -top-2 -right-2 bg-gray-800 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove image"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
        </div>
      )}
      <div className="flex items-end space-x-2">
        <button
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled}
            className="p-2 rounded-full hover:bg-primary-light/80 dark:hover:bg-primary-dark disabled:opacity-50"
            aria-label="Upload image"
        >
            <ImageIcon className="w-6 h-6 text-text-light/70 dark:text-text-dark/70" />
        </button>
        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageChange} className="hidden" />
       
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          rows={1}
          className="flex-1 p-2 bg-primary-light dark:bg-primary-dark rounded-lg text-text-light dark:text-text-dark resize-none focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark overflow-y-auto"
          disabled={disabled}
        />
        <button
          onClick={handleSttToggle}
          disabled={disabled}
          className={`p-2 rounded-full hover:bg-primary-light/80 dark:hover:bg-primary-dark disabled:opacity-50 ${isSttListening ? 'bg-red-500/20' : ''}`}
          aria-label={isSttListening ? 'Stop listening' : 'Use microphone for text'}
        >
            <MicrophoneIcon className={`w-6 h-6 ${isSttListening ? 'text-red-500' : 'text-text-light/70 dark:text-text-dark/70'}`} />
        </button>

        <button
          onClick={onToggleConversationMode}
          disabled={disabled}
          className="p-2 rounded-full hover:bg-primary-light/80 dark:hover:bg-primary-dark disabled:opacity-50"
          aria-label="Start voice conversation"
        >
          <VoiceConversationIcon className="w-6 h-6 text-brand" />
        </button>

        <button
          onClick={handleSendClick}
          disabled={disabled || (!text.trim() && !image)}
          className="p-2 bg-accent-light dark:bg-accent-dark text-white rounded-full disabled:opacity-50 transition-transform active:scale-95"
          aria-label="Send message"
        >
          <SendIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default ChatInput;