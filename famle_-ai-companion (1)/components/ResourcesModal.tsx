import React, { useMemo } from 'react';
import { XIcon } from './icons/UIIcons';
import { RESOURCES_BY_COUNTRY } from '../constants';

interface ResourcesModalProps {
  userCountry: string;
  onClose: () => void;
}

const ResourcesModal: React.FC<ResourcesModalProps> = ({ userCountry, onClose }) => {

  const resources = useMemo(() => {
    return RESOURCES_BY_COUNTRY[userCountry] || RESOURCES_BY_COUNTRY['Default'];
  }, [userCountry]);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-md bg-secondary-light dark:bg-secondary-dark rounded-2xl shadow-2xl relative p-6">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 rounded-full text-text-light/60 dark:text-text-dark/60 hover:bg-primary-light dark:hover:bg-primary-dark"
          aria-label="Close resources modal"
        >
          <XIcon className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-bold text-red-500 mb-2">Need Immediate Support?</h2>
        <p className="text-text-light/80 dark:text-text-dark/80 mb-4">
          If you are in crisis or any other person may be in danger, please don’t use this app. These resources can provide you with immediate help.
        </p>
        <div className="space-y-3">
          {resources.map((res) => (
            <div key={res.name} className="p-3 bg-primary-light dark:bg-primary-dark rounded-lg">
              <h3 className="font-semibold text-text-light dark:text-text-dark">{res.name}</h3>
              <p className="text-accent-light dark:text-accent-dark font-medium">{res.number}</p>
              {res.url && (
                <a href={res.url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-500 hover:underline">
                  Visit Website
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Add fade-in animation to CSS if not already present
if (!document.getElementById('fade-in-animation')) {
    const styles = document.createElement('style');
    styles.id = 'fade-in-animation';
    styles.innerHTML = `
      @keyframes fade-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      .animate-fade-in {
        animation: fade-in 0.2s ease-out;
      }
    `;
    document.head.appendChild(styles);
}

export default ResourcesModal;
