import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Logo } from './icons/Logo';
import { SunIcon, MoonIcon, LogoutIcon, TrashIcon, SpeakerOnIcon, SpeakerOffIcon, SOSIcon } from './icons/UIIcons';
import { useTheme } from '../hooks/useTheme';

interface HeaderProps {
  onLogout: () => void;
  onClearChat: () => void;
  isTtsEnabled: boolean;
  onTtsToggle: () => void;
  voices: SpeechSynthesisVoice[];
  currentVoiceURI: string;
  onVoiceChange: (voiceURI: string) => void;
  onShowSos: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  onLogout, 
  onClearChat,
  isTtsEnabled,
  onTtsToggle,
  voices,
  currentVoiceURI,
  onVoiceChange,
  onShowSos
}) => {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const languageVoices = useMemo(() => {
      // Prioritize local, higher-quality voices and filter out common robotic ones.
      return voices
        .filter(v => v.lang.startsWith('en') && v.localService)
        .sort((a, b) => a.name.localeCompare(b.name));
  }, [voices]);

  return (
    <header className="flex items-center justify-between p-3 bg-secondary-light dark:bg-secondary-dark border-b border-primary-light dark:border-primary-dark shadow-sm">
      <div className="flex items-center space-x-2">
        <Logo className="w-8 h-8 text-brand" />
        <h1 className="text-xl font-bold text-text-light dark:text-text-dark">Famle</h1>
      </div>
      <div className="flex items-center space-x-1">
         <button
          onClick={onShowSos}
          className="p-2 rounded-full bg-red-500/10 hover:bg-red-500/20 transition-colors"
          aria-label="Emergency SOS"
        >
          <SOSIcon className="w-6 h-6 text-red-600 dark:text-red-500" />
        </button>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-primary-light dark:hover:bg-primary-dark transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <MoonIcon className="w-5 h-5 text-text-light" /> : <SunIcon className="w-5 h-5 text-text-dark" />}
        </button>
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-full hover:bg-primary-light dark:hover:bg-primary-dark transition-colors"
            aria-label="Open settings menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-text-light dark:text-text-dark" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-secondary-light dark:bg-secondary-dark border border-primary-light dark:border-primary-dark rounded-lg shadow-xl z-20">
              <div className="p-2">
                <label className="text-xs text-text-light/70 dark:text-text-dark/70 px-2">AI Voice</label>
                 <select
                    value={currentVoiceURI}
                    onChange={(e) => onVoiceChange(e.target.value)}
                    className="w-full mt-1 px-2 py-1.5 text-sm bg-primary-light dark:bg-primary-dark text-text-light dark:text-text-dark rounded-md border border-accent-light/50 dark:border-accent-dark/50 focus:outline-none focus:ring-1 focus:ring-brand"
                    disabled={languageVoices.length === 0}
                  >
                  {languageVoices.length > 0 ? languageVoices.map((voice) => (
                    <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name}</option>
                  )) : <option>No natural voices found</option>}
                </select>
              </div>
              <div className="border-t border-primary-light dark:border-primary-dark my-1"></div>
              <button
                onClick={() => { onTtsToggle(); setMenuOpen(false); }}
                className="w-full text-left flex items-center justify-between space-x-3 px-4 py-2 text-sm text-text-light dark:text-text-dark hover:bg-primary-light dark:hover:bg-primary-dark"
              >
                 <div className="flex items-center space-x-3">
                    {isTtsEnabled ? <SpeakerOnIcon className="w-4 h-4" /> : <SpeakerOffIcon className="w-4 h-4" />}
                    <span>Voice Response</span>
                 </div>
                 <div className={`w-4 h-4 rounded-full ${isTtsEnabled ? 'bg-green-500' : 'bg-gray-400'}`}></div>
              </button>
              <button
                onClick={() => { onClearChat(); setMenuOpen(false); }}
                className="w-full text-left flex items-center space-x-3 px-4 py-2 text-sm text-text-light dark:text-text-dark hover:bg-primary-light dark:hover:bg-primary-dark"
              >
                <TrashIcon className="w-4 h-4" />
                <span>Clear Chat</span>
              </button>
              <div className="border-t border-primary-light dark:border-primary-dark my-1"></div>
              <button
                onClick={() => { onLogout(); setMenuOpen(false); }}
                className="w-full text-left flex items-center space-x-3 px-4 py-2 text-sm text-red-500 hover:bg-primary-light dark:hover:bg-primary-dark"
              >
                <LogoutIcon className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;