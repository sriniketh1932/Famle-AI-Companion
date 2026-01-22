import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { MicrophoneIcon, LocationIcon, GalleryIcon, TrashIcon } from './icons/UIIcons';

interface ProfileScreenProps {
  userProfile: UserProfile;
  onProfileUpdate: (profile: UserProfile) => void;
}

type PermissionStatus = 'granted' | 'denied' | 'prompt' | 'unsupported';

const ProfileScreen: React.FC<ProfileScreenProps> = ({ userProfile, onProfileUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: userProfile.name || '',
    age: userProfile.age || '',
    gender: userProfile.gender || '',
    state: userProfile.state || '',
    address: userProfile.address || '',
    emergencyContact: userProfile.emergencyContact || '',
    recoveryGoals: userProfile.recoveryGoals || []
  });
  const [newGoal, setNewGoal] = useState('');

  const [micPermission, setMicPermission] = useState<PermissionStatus>('prompt');
  const [locationPermission, setLocationPermission] = useState<PermissionStatus>('prompt');

  useEffect(() => {
    const checkPermissions = async () => {
      // Check Microphone Permission
      if (navigator.permissions) {
        try {
            const micStatus = await navigator.permissions.query({ name: 'microphone' as PermissionName });
            setMicPermission(micStatus.state);
        } catch (e) {
            setMicPermission('unsupported');
        }
      } else {
        setMicPermission('unsupported');
      }

      // Check Location Permission
      if (navigator.permissions) {
         try {
            const locationStatus = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
            setLocationPermission(locationStatus.state);
         } catch (e) {
             setLocationPermission('unsupported');
         }
      } else {
        setLocationPermission('unsupported');
      }
    };
    checkPermissions();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    const updatedProfileData = {
        ...userProfile,
        ...formData
    };
    onProfileUpdate(updatedProfileData);
    setIsEditing(false);
  };
  
    const handleAddGoal = () => {
        if (newGoal.trim()) {
            setFormData(prev => ({ ...prev, recoveryGoals: [...prev.recoveryGoals, newGoal.trim()] }));
            setNewGoal('');
        }
    };

    const handleDeleteGoal = (indexToDelete: number) => {
        setFormData(prev => ({
            ...prev,
            recoveryGoals: prev.recoveryGoals.filter((_, index) => index !== indexToDelete)
        }));
    };

  const requestMicPermission = async () => {
      try {
          await navigator.mediaDevices.getUserMedia({ audio: true });
          setMicPermission('granted');
      } catch (err) {
          console.error('Microphone permission denied', err);
          setMicPermission('denied');
      }
  };

  const requestLocationPermission = () => {
      navigator.geolocation.getCurrentPosition(
          () => setLocationPermission('granted'),
          () => setLocationPermission('denied')
      );
  };

  const renderPermissionStatus = (status: PermissionStatus, onRequest: () => void, name: string) => {
    switch(status) {
        case 'granted': return <span className="text-green-600 font-medium">Allowed</span>;
        case 'denied': return <span className="text-red-600 font-medium">Denied</span>;
        case 'unsupported': return <span className="text-gray-500">Not Supported</span>;
        case 'prompt':
        default:
            return <button onClick={onRequest} className="text-sm text-brand font-medium hover:underline">Request Access</button>;
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-primary-light dark:border-primary-dark">
        <h2 className="text-2xl font-bold text-text-light dark:text-text-dark">My Profile & Settings</h2>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-8">
        
        {/* Profile Details Section */}
        <section>
            <h3 className="text-lg font-semibold text-text-light dark:text-text-dark mb-4">Personal Details</h3>
            {!isEditing ? (
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div><p className="text-sm text-text-light/70 dark:text-text-dark/70">Name</p><p>{userProfile.name}</p></div>
                    <div><p className="text-sm text-text-light/70 dark:text-text-dark/70">Age</p><p>{userProfile.age || 'Not set'}</p></div>
                    <div><p className="text-sm text-text-light/70 dark:text-text-dark/70">Gender</p><p>{userProfile.gender || 'Not set'}</p></div>
                    <div><p className="text-sm text-text-light/70 dark:text-text-dark/70">Country</p><p>{userProfile.country}</p></div>
                    <div><p className="text-sm text-text-light/70 dark:text-text-dark/70">State/Province</p><p>{userProfile.state || 'Not set'}</p></div>
                </div>
                 <div><p className="text-sm text-text-light/70 dark:text-text-dark/70 mt-4">Address</p><p>{userProfile.address || 'Not set'}</p></div>
                 <div><p className="text-sm text-text-light/70 dark:text-text-dark/70 mt-4">Emergency Contact</p><p>{userProfile.emergencyContact || 'Not set'}</p></div>
                 <div>
                    <p className="text-sm text-text-light/70 dark:text-text-dark/70 mt-4">Recovery Goals</p>
                    {userProfile.recoveryGoals && userProfile.recoveryGoals.length > 0 ? (
                        <div className="flex flex-wrap gap-2 mt-1">
                            {userProfile.recoveryGoals.map((goal, index) => (
                                <span key={index} className="px-3 py-1 bg-primary-light dark:bg-primary-dark text-sm rounded-full border border-accent-light/50 dark:border-accent-dark/50">{goal}</span>
                            ))}
                        </div>
                    ) : (
                        <p>No goals set</p>
                    )}
                </div>
                <button onClick={() => setIsEditing(true)} className="w-full mt-4 py-2.5 bg-brand text-white font-semibold rounded-lg">
                Edit Profile
                </button>
            </div>
            ) : (
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-text-light/70 dark:text-text-dark/70">Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-primary-light dark:bg-primary-dark border border-gray-300 dark:border-gray-600 rounded-md shadow-sm"/>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-text-light/70 dark:text-text-dark/70">Age</label>
                        <input type="number" name="age" value={formData.age} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-primary-light dark:bg-primary-dark border border-gray-300 dark:border-gray-600 rounded-md shadow-sm"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-light/70 dark:text-text-dark/70">Gender</label>
                        <select name="gender" value={formData.gender} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-primary-light dark:bg-primary-dark border border-gray-300 dark:border-gray-600 rounded-md shadow-sm">
                            <option value="">Select...</option>
                            <option value="Female">Female</option>
                            <option value="Male">Male</option>
                            <option value="Non-binary">Non-binary</option>
                            <option value="Other">Other</option>
                            <option value="Prefer not to say">Prefer not to say</option>
                        </select>
                    </div>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-text-light/70 dark:text-text-dark/70">State / Province</label>
                    <input type="text" name="state" value={formData.state} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-primary-light dark:bg-primary-dark border border-gray-300 dark:border-gray-600 rounded-md shadow-sm"/>
                </div>
                <div>
                    <label className="block text-sm font-medium text-text-light/70 dark:text-text-dark/70">Address</label>
                    <textarea name="address" value={formData.address} onChange={handleInputChange} rows={2} className="mt-1 block w-full px-3 py-2 bg-primary-light dark:bg-primary-dark border border-gray-300 dark:border-gray-600 rounded-md shadow-sm resize-none"/>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-text-light/70 dark:text-text-dark/70">Emergency Contact (Phone)</label>
                    <input type="tel" name="emergencyContact" value={formData.emergencyContact} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-primary-light dark:bg-primary-dark border border-gray-300 dark:border-gray-600 rounded-md shadow-sm"/>
                </div>
                <div>
                    <label className="block text-sm font-medium text-text-light/70 dark:text-text-dark/70">Recovery Goals</label>
                    <div className="mt-1 space-y-2">
                        {formData.recoveryGoals.map((goal, index) => (
                            <div key={index} className="flex items-center space-x-2">
                                <input type="text" value={goal} readOnly className="flex-1 block w-full px-3 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm"/>
                                <button type="button" onClick={() => handleDeleteGoal(index)} className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full" aria-label={`Delete goal: ${goal}`}>
                                    <TrashIcon className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                        <div className="flex items-center space-x-2">
                            <input 
                                type="text" 
                                value={newGoal}
                                onChange={(e) => setNewGoal(e.target.value)}
                                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddGoal(); } }}
                                placeholder="Add a new goal..."
                                className="flex-1 block w-full px-3 py-2 bg-primary-light dark:bg-primary-dark border border-gray-300 dark:border-gray-600 rounded-md shadow-sm"
                            />
                            <button type="button" onClick={handleAddGoal} className="px-4 py-2 bg-brand text-white font-semibold rounded-lg text-sm">Add</button>
                        </div>
                    </div>
                </div>
                <div className="flex space-x-2 mt-4">
                <button onClick={() => setIsEditing(false)} className="w-full py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg">Cancel</button>
                <button onClick={handleSave} className="w-full py-2.5 bg-brand text-white font-semibold rounded-lg">Save Changes</button>
                </div>
            </div>
            )}
        </section>

        {/* Permissions Section */}
        <section>
            <h3 className="text-lg font-semibold text-text-light dark:text-text-dark mb-4">App Permissions</h3>
            <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-secondary-light dark:bg-secondary-dark rounded-lg">
                    <div className="flex items-center space-x-3">
                        <MicrophoneIcon className="w-6 h-6 text-brand"/>
                        <div>
                            <p className="font-medium text-text-light dark:text-text-dark">Microphone</p>
                            <p className="text-xs text-text-light/70 dark:text-text-dark/70">For voice chat and input</p>
                        </div>
                    </div>
                    {renderPermissionStatus(micPermission, requestMicPermission, 'Microphone')}
                </div>
                 <div className="flex items-center justify-between p-3 bg-secondary-light dark:bg-secondary-dark rounded-lg">
                    <div className="flex items-center space-x-3">
                        <LocationIcon className="w-6 h-6 text-brand"/>
                        <div>
                            <p className="font-medium text-text-light dark:text-text-dark">Location</p>
                            <p className="text-xs text-text-light/70 dark:text-text-dark/70">For emergency services</p>
                        </div>
                    </div>
                    {renderPermissionStatus(locationPermission, requestLocationPermission, 'Location')}
                </div>
                 <div className="flex items-center justify-between p-3 bg-secondary-light dark:bg-secondary-dark rounded-lg">
                    <div className="flex items-center space-x-3">
                        <GalleryIcon className="w-6 h-6 text-brand"/>
                        <div>
                            <p className="font-medium text-text-light dark:text-text-dark">Gallery / Photos</p>
                            <p className="text-xs text-text-light/70 dark:text-text-dark/70">The app will ask when you tap the image icon.</p>
                        </div>
                    </div>
                    <span className="text-gray-500 text-sm italic">Opens file picker</span>
                </div>
            </div>
        </section>

      </div>
    </div>
  );
};

export default ProfileScreen;