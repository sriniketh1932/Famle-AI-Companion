import React, { useState, useRef, useEffect, useCallback } from 'react';
import { XIcon } from './icons/UIIcons';

interface MindfulListeningToolProps {
  onClose: () => void;
}

const sounds = [
  {
    name: 'Calm Rain',
    src: 'https://archive.org/download/Sound-effects-library-0004/Sound-effects-library-0004.mp3',
    bg: 'https://images.unsplash.com/photo-1515694346937-94d85e41e622?q=80&w=1974&auto=format&fit=crop',
  },
  {
    name: 'Forest Walk',
    src: 'https://archive.org/download/ForestSound/Forest%20Sound.mp3',
    bg: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2070&auto=format&fit=crop',
  },
];

const MindfulListeningTool: React.FC<MindfulListeningToolProps> = ({ onClose }) => {
  const [selectedSound, setSelectedSound] = useState(sounds[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(error => {
        console.error("Audio play failed:", error);
        setIsPlaying(false); // Reset state if play fails
      });
    }
  }, []);

  const handlePlayPause = () => {
    const wasPlaying = isPlaying;
    setIsPlaying(!wasPlaying);

    if (wasPlaying) {
      audioRef.current?.pause();
    } else {
      playAudio();
    }
  };

  const handleSoundChange = (sound: typeof sounds[0]) => {
    setIsPlaying(false);
    if(audioRef.current){
        audioRef.current.pause();
    }
    setSelectedSound(sound);
  };
  
  // Effect to handle playing audio when the source changes *after* a user gesture
  useEffect(() => {
      if(isPlaying && audioRef.current?.src !== selectedSound.src) {
        if(audioRef.current) {
            audioRef.current.src = selectedSound.src;
            playAudio();
        }
      }
  }, [selectedSound, isPlaying, playAudio]);


  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center p-4 animate-fade-in transition-all duration-500" style={{ backgroundImage: `url(${selectedSound.bg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="absolute inset-0 bg-black/50"></div>
      <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white z-20" aria-label="Close listening tool">
        <XIcon className="w-8 h-8" />
      </button>
      
      <div className="z-10 text-center text-white">
        <h2 className="text-3xl font-bold mb-8">Mindful Listening</h2>
        <div className="flex space-x-4 mb-12">
            {sounds.map(sound => (
                <button key={sound.name} onClick={() => handleSoundChange(sound)} className={`px-4 py-2 rounded-full border-2 ${selectedSound.name === sound.name ? 'bg-white/30 border-white' : 'border-white/50'}`}>
                    {sound.name}
                </button>
            ))}
        </div>
        
        <button onClick={handlePlayPause} className="w-20 h-20 bg-white/30 rounded-full flex items-center justify-center border-2 border-white/50">
          {isPlaying ? (
            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20"><path d="M5 4h3v12H5V4zm7 0h3v12h-3V4z"></path></svg>
          ) : (
            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4l12 6-12 6V4z"></path></svg>
          )}
        </button>
        <audio ref={audioRef} src={selectedSound.src} loop/>
      </div>
    </div>
  );
};

export default MindfulListeningTool;