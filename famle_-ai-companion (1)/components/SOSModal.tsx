import React, { useState } from 'react';
import { UserProfile } from '../types';
import { XIcon } from './icons/UIIcons';
import { EMERGENCY_NUMBERS } from '../constants';

interface SOSModalProps {
  userProfile: UserProfile;
  onClose: () => void;
}

const SOSModal: React.FC<SOSModalProps> = ({ userProfile, onClose }) => {
  const [location, setLocation] = useState<string | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  const emergencyNumber = EMERGENCY_NUMBERS[userProfile.country] || EMERGENCY_NUMBERS['Default'];
  
  const handleTextContact = () => {
    if (!userProfile.emergencyContact) {
      alert("Please set an emergency contact number in your profile first.");
      return;
    }

    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
        const message = `I'm in an emergency and may need help. My approximate location is: ${mapsLink}`;
        window.location.href = `sms:${userProfile.emergencyContact}?&body=${encodeURIComponent(message)}`;
      },
      (error) => {
        console.error("Could not get location:", error);
        setLocationError("Could not get location. Sending message without it.");
        const message = `I'm in an emergency and may need help.`;
        window.location.href = `sms:${userProfile.emergencyContact}?&body=${encodeURIComponent(message)}`;
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-sm bg-secondary-light dark:bg-secondary-dark rounded-2xl shadow-2xl relative p-6 text-center">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 rounded-full text-text-light/60 dark:text-text-dark/60 hover:bg-primary-light dark:hover:bg-primary-dark"
          aria-label="Close SOS modal"
        >
          <XIcon className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 mx-auto bg-red-100 dark:bg-red-900/50 rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
            </svg>
        </div>

        <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">Emergency SOS</h2>
        <p className="text-text-light/80 dark:text-text-dark/80 mb-6">
          If you are in immediate danger, use these options to get help quickly.
        </p>

        <div className="space-y-4">
          <a
            href={`tel:${emergencyNumber}`}
            className="w-full flex flex-col items-center justify-center py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
          >
            Call Emergency Services
            <span className="text-sm font-normal opacity-80">({emergencyNumber} in {userProfile.country})</span>
          </a>
          <button
            onClick={handleTextContact}
            disabled={!userProfile.emergencyContact}
            className="w-full flex flex-col items-center justify-center py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Text Emergency Contact
             <span className="text-sm font-normal opacity-80">{userProfile.emergencyContact ? `(${userProfile.emergencyContact})` : '(Not set in profile)'}</span>
          </button>
          {locationError && <p className="text-xs text-red-500">{locationError}</p>}
        </div>

      </div>
    </div>
  );
};

export default SOSModal;
