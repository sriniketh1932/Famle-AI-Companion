import React from 'react';
import { BreathingIcon, GratitudeIcon, AffirmationIcon, SoundIcon, GroundingIcon, GoalIcon, ReframeIcon } from './icons/UIIcons';

interface ToolsScreenProps {
    onStartBreathing: () => void;
    onStartGratitude: () => void;
    onStartAffirmations: () => void;
    onStartListening: () => void;
    onStartGrounding: () => void;
    onStartTodaysGoal: () => void;
    onStartReframeThought: () => void;
}

const ToolCard: React.FC<{title: string, description: string, icon: React.ReactNode, onClick: () => void}> = ({ title, description, icon, onClick }) => (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center text-center p-4 bg-secondary-light dark:bg-secondary-dark rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <div className="p-4 bg-brand/10 rounded-full">
        {icon}
      </div>
      <h3 className="font-semibold text-text-light dark:text-text-dark mt-3">{title}</h3>
      <p className="text-xs text-text-light/70 dark:text-text-dark/70 mt-1">
        {description}
      </p>
    </button>
);


const ToolsScreen: React.FC<ToolsScreenProps> = ({ 
    onStartBreathing,
    onStartGratitude,
    onStartAffirmations,
    onStartListening,
    onStartGrounding,
    onStartTodaysGoal,
    onStartReframeThought
}) => {
  
  const tools = [
    { id: 'breathing', title: 'Calm Breathing', description: 'A 1-min exercise to find your center.', icon: <BreathingIcon className="w-7 h-7 text-brand" />, handler: onStartBreathing },
    { id: 'gratitude', title: 'Gratitude List', description: 'Reflect on three good things from today.', icon: <GratitudeIcon className="w-7 h-7 text-brand" />, handler: onStartGratitude },
    { id: 'goal', title: "Today's Goal", description: 'Set one small, achievable goal for the day.', icon: <GoalIcon className="w-7 h-7 text-brand" />, handler: onStartTodaysGoal },
    { id: 'reframe', title: 'Challenge a Thought', description: 'Challenge and change negative thoughts.', icon: <ReframeIcon className="w-7 h-7 text-brand" />, handler: onStartReframeThought },
    { id: 'affirmations', title: 'Affirmations', description: 'Shift your mindset with positive statements.', icon: <AffirmationIcon className="w-7 h-7 text-brand" />, handler: onStartAffirmations },
    { id: 'grounding', title: '5-4-3-2-1 Grounding', description: 'Reconnect with the present moment.', icon: <GroundingIcon className="w-7 h-7 text-brand" />, handler: onStartGrounding },
    { id: 'listening', title: 'Mindful Listening', description: 'Relax with calming soundscapes.', icon: <SoundIcon className="w-7 h-7 text-brand" />, handler: onStartListening },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-primary-light dark:border-primary-dark">
        <h2 className="text-2xl font-bold text-text-light dark:text-text-dark">Wellness Tools</h2>
        <p className="text-sm text-text-light/80 dark:text-text-dark/80 mt-1">
          Supportive exercises to help you find your calm.
        </p>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-4">
            {tools.map(tool => (
                <ToolCard 
                    key={tool.id}
                    title={tool.title}
                    description={tool.description}
                    icon={tool.icon}
                    onClick={tool.handler}
                />
            ))}
        </div>
      </div>
    </div>
  );
};

export default ToolsScreen;