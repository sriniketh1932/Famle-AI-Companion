import React from 'react';
import { ChatIcon, JournalIcon, ToolsIcon, SymptomsIcon, ProfileIcon } from './icons/UIIcons';

type ActiveTab = 'chat' | 'journal' | 'tools' | 'symptoms' | 'profile';

interface BottomNavProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
  const activeClasses = 'text-brand';
  const inactiveClasses = 'text-gray-400 dark:text-gray-500';
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
    >
      {icon}
      <span className="text-xs mt-1 font-medium">{label}</span>
    </button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="flex items-center justify-around bg-secondary-light dark:bg-secondary-dark border-t border-primary-light dark:border-primary-dark shadow-inner">
      <NavItem
        label="Chat"
        icon={<ChatIcon className="w-6 h-6" />}
        isActive={activeTab === 'chat'}
        onClick={() => onTabChange('chat')}
      />
       <NavItem
        label="Symptoms"
        icon={<SymptomsIcon className="w-6 h-6" />}
        isActive={activeTab === 'symptoms'}
        onClick={() => onTabChange('symptoms')}
      />
      <NavItem
        label="Journal"
        icon={<JournalIcon className="w-6 h-6" />}
        isActive={activeTab === 'journal'}
        onClick={() => onTabChange('journal')}
      />
      <NavItem
        label="Tools"
        icon={<ToolsIcon className="w-6 h-6" />}
        isActive={activeTab === 'tools'}
        onClick={() => onTabChange('tools')}
      />
      <NavItem
        label="Profile"
        icon={<ProfileIcon className="w-6 h-6" />}
        isActive={activeTab === 'profile'}
        onClick={() => onTabChange('profile')}
      />
    </nav>
  );
};

export default BottomNav;