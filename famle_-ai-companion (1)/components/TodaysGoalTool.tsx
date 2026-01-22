import React, { useState, useEffect } from 'react';
import { Goal, UserProfile } from '../types';
import { TODAY_GOAL_PROMPT } from '../constants';
import { XIcon } from './icons/UIIcons';

interface TodaysGoalToolProps {
  userProfile: UserProfile;
  onClose: () => void;
}

const TodaysGoalTool: React.FC<TodaysGoalToolProps> = ({ userProfile, onClose }) => {
  const todayId = new Date().toISOString().split('T')[0];
  const goalKey = `famleGoal_${userProfile.name}_${todayId}`;

  const [goal, setGoal] = useState<Goal | null>(null);
  const [inputValue, setInputValue] = useState('');
  
  useEffect(() => {
    const todaysGoal = localStorage.getItem(goalKey);
    if (todaysGoal) {
        const parsedGoal = JSON.parse(todaysGoal);
        setGoal(parsedGoal);
        setInputValue(parsedGoal.text);
    }
  }, [goalKey]);

  const handleSave = () => {
    if (!inputValue.trim()) return;
    const newGoal: Goal = { id: todayId, text: inputValue.trim(), isComplete: false };
    localStorage.setItem(goalKey, JSON.stringify(newGoal));
    setGoal(newGoal);
  };
  
  const toggleComplete = () => {
      if(!goal) return;
      const updatedGoal = {...goal, isComplete: !goal.isComplete};
      localStorage.setItem(goalKey, JSON.stringify(updatedGoal));
      setGoal(updatedGoal);
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-md bg-secondary-light dark:bg-secondary-dark rounded-2xl shadow-2xl relative p-6">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 rounded-full text-text-light/60 dark:text-text-dark/60 hover:bg-primary-light dark:hover:bg-primary-dark"
          aria-label="Close tool"
        >
          <XIcon className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">Today's Goal</h2>
        
        {!goal ? (
            <>
                <p className="text-text-light/80 dark:text-text-dark/80 mb-4">
                    {TODAY_GOAL_PROMPT}
                </p>
                <textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="e.g., Go for a 5-minute walk"
                    className="w-full mt-1 p-2 bg-primary-light dark:bg-primary-dark rounded-md text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-brand"
                    rows={2}
                />
                <button
                    onClick={handleSave}
                    disabled={!inputValue.trim()}
                    className="w-full mt-4 py-2.5 bg-brand text-white font-semibold rounded-lg disabled:opacity-50"
                >
                    Set My Goal
                </button>
            </>
        ) : (
            <>
                <p className="text-text-light/80 dark:text-text-dark/80 mb-4">
                    Here's the goal you set for today. You've got this!
                </p>
                <div 
                    onClick={toggleComplete}
                    className="w-full flex items-center p-4 bg-primary-light dark:bg-primary-dark rounded-lg cursor-pointer"
                >
                    <div className={`w-6 h-6 rounded-full border-2 ${goal.isComplete ? 'bg-brand border-brand' : 'border-gray-400' } flex items-center justify-center`}>
                        {goal.isComplete && <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>}
                    </div>
                    <p className={`ml-4 text-lg font-medium text-text-light dark:text-text-dark ${goal.isComplete ? 'line-through text-gray-400' : ''}`}>
                        {goal.text}
                    </p>
                </div>
                 <button onClick={() => {setGoal(null); setInputValue('')}} className="text-sm text-gray-500 mt-4 hover:underline">
                    Edit goal
                </button>
            </>
        )}
      </div>
    </div>
  );
};

export default TodaysGoalTool;