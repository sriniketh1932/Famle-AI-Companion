import React, { useState, useEffect, useMemo } from 'react';
import { JournalEntry, UserProfile } from '../types';
import { JOURNAL_PROMPTS } from '../constants';
import { XIcon, TrashIcon } from './icons/UIIcons';
import MoodTracker from './MoodTracker';

interface JournalScreenProps {
    userProfile: UserProfile;
}

const JournalScreen: React.FC<JournalScreenProps> = ({ userProfile }) => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [currentEntry, setCurrentEntry] = useState<JournalEntry | null>(null);
  const [isWriting, setIsWriting] = useState(false);
  const [activeView, setActiveView] = useState<'entries' | 'moods'>('entries');
  const [searchQuery, setSearchQuery] = useState('');
  
  const journalKey = `famleJournal_${userProfile.name}`;

  useEffect(() => {
    const storedEntries = localStorage.getItem(journalKey);
    if(storedEntries) {
        setEntries(JSON.parse(storedEntries));
    }
  }, [journalKey]);
  
  const dailyPrompt = useMemo(() => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    return JOURNAL_PROMPTS[dayOfYear % JOURNAL_PROMPTS.length];
  }, []);

  const filteredEntries = useMemo(() => {
    if (!searchQuery.trim()) {
      return entries;
    }
    return entries.filter(entry =>
      entry.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (entry.prompt && entry.prompt.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [entries, searchQuery]);

  const handleNewEntry = () => {
    const newEntry: JournalEntry = {
      id: `journal-${Date.now()}`,
      date: Date.now(),
      content: '',
      prompt: dailyPrompt,
    };
    setCurrentEntry(newEntry);
    setIsWriting(true);
  };

  const handleSaveEntry = () => {
    if (currentEntry && currentEntry.content.trim()) {
      const existingIndex = entries.findIndex(e => e.id === currentEntry.id);
      let updatedEntries;
      if (existingIndex > -1) {
        updatedEntries = [...entries];
        updatedEntries[existingIndex] = currentEntry;
      } else {
        updatedEntries = [...entries, currentEntry];
      }
      const sortedEntries = updatedEntries.sort((a,b) => b.date - a.date)
      setEntries(sortedEntries);
      localStorage.setItem(journalKey, JSON.stringify(sortedEntries));
    }
    setIsWriting(false);
    setCurrentEntry(null);
  };

  const handleDeleteEntry = (id: string) => {
      if (window.confirm("Are you sure you want to delete this entry?")) {
          const updatedEntries = entries.filter(e => e.id !== id);
          setEntries(updatedEntries);
          localStorage.setItem(journalKey, JSON.stringify(updatedEntries));
      }
  };

  if (isWriting && currentEntry) {
    return (
      <div className="flex flex-col h-full bg-primary-light dark:bg-primary-dark">
        <div className="p-4 border-b border-accent-light/20 dark:border-accent-dark/20">
          <p className="text-sm text-text-light/80 dark:text-text-dark/80">{currentEntry.prompt}</p>
        </div>
        <textarea
          value={currentEntry.content}
          onChange={(e) => setCurrentEntry({ ...currentEntry, content: e.target.value })}
          className="flex-1 w-full p-4 text-lg bg-transparent text-text-light dark:text-text-dark focus:outline-none resize-none"
          placeholder="Start writing..."
        />
        <div className="p-4 border-t border-accent-light/20 dark:border-accent-dark/20 flex justify-end">
          <button onClick={handleSaveEntry} className="px-6 py-2 bg-brand text-white font-semibold rounded-lg">
            Save
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-primary-light dark:border-primary-dark">
        <h2 className="text-2xl font-bold text-text-light dark:text-text-dark">My Journal</h2>
        <div className="mt-4 flex border border-gray-300 dark:border-gray-600 rounded-lg p-1 bg-primary-light dark:bg-primary-dark">
            <button onClick={() => setActiveView('entries')} className={`w-1/2 py-1.5 rounded-md text-sm font-semibold transition-colors duration-200 ${activeView === 'entries' ? 'bg-brand text-white shadow' : 'text-text-light dark:text-text-dark'}`}>
                Journal Entries
            </button>
            <button onClick={() => setActiveView('moods')} className={`w-1/2 py-1.5 rounded-md text-sm font-semibold transition-colors duration-200 ${activeView === 'moods' ? 'bg-brand text-white shadow' : 'text-text-light dark:text-text-dark'}`}>
                Mood History
            </button>
        </div>
      </div>

      {activeView === 'entries' ? (
        <>
            <div className="p-4">
              <input
                type="search"
                placeholder="Search entries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 bg-primary-light dark:bg-primary-dark border-2 border-accent-light/50 dark:border-accent-dark/50 rounded-lg text-text-light dark:text-text-dark placeholder-text-light/50 dark:placeholder-text-dark/50 focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark"
              />
            </div>
            <div className="flex-1 overflow-y-auto p-4 pt-0 space-y-3">
                {entries.length === 0 ? (
                <div className="text-center py-10">
                    <p className="text-text-light/70 dark:text-text-dark/70">{dailyPrompt}</p>
                    <p className="text-text-light/70 dark:text-text-dark/70 mt-4">Tap "New Entry" to start writing.</p>
                </div>
                ) : filteredEntries.length === 0 ? (
                <div className="text-center py-10">
                    <p className="text-text-light/70 dark:text-text-dark/70">No entries match your search.</p>
                </div>
                ) : (
                filteredEntries.map(entry => (
                    <div key={entry.id} className="p-4 bg-secondary-light dark:bg-secondary-dark rounded-lg shadow-sm group relative">
                    <p className="text-xs text-text-light/60 dark:text-text-dark/60 mb-2">
                        {new Date(entry.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                    <p className="text-text-light dark:text-text-dark whitespace-pre-wrap truncate">
                        {entry.content}
                    </p>
                    <button
                        onClick={() => handleDeleteEntry(entry.id)}
                        className="absolute top-2 right-2 p-1 text-text-light/50 dark:text-text-dark/50 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label="Delete entry"
                        >
                        <TrashIcon className="w-4 h-4" />
                    </button>
                    </div>
                ))
                )}
            </div>
            <div className="p-4 border-t border-primary-light dark:border-primary-dark">
                <button onClick={handleNewEntry} className="w-full py-3 bg-brand text-white font-bold rounded-lg">
                New Entry
                </button>
            </div>
        </>
      ) : (
          <MoodTracker userProfile={userProfile} />
      )}
    </div>
  );
};

export default JournalScreen;