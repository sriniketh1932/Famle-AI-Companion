// Fix: Add TypeScript definitions for the Web Speech API to resolve 'SpeechRecognition' not found errors.
// These definitions are now global to be used across the application.

// FIX: To resolve "Cannot find name" errors for SpeechRecognition types, all related definitions are moved into a `declare global` block. This ensures they are available across the entire project.
declare global {
  interface SpeechRecognitionEvent extends Event {
    readonly resultIndex: number;
    readonly results: SpeechRecognitionResultList;
  }

  interface SpeechRecognitionResultList {
    readonly length: number;
    item(index: number): SpeechRecognitionResult;
    [index: number]: SpeechRecognitionResult;
  }

  interface SpeechRecognitionResult {
    readonly isFinal: boolean;
    readonly length: number;
    item(index: number): SpeechRecognitionAlternative;
    [index: number]: SpeechRecognitionAlternative;
  }

  interface SpeechRecognitionAlternative {
    readonly transcript: string;
  }

  interface SpeechRecognition extends EventTarget {
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    onresult: (event: SpeechRecognitionEvent) => void;
    onerror: (event: Event) => void;
    onend: () => void;
    start(): void;
    stop(): void;
  }

  var SpeechRecognition: {
    prototype: SpeechRecognition;
    new (): SpeechRecognition;
  };

  interface Window {
    SpeechRecognition: typeof SpeechRecognition;
    webkitSpeechRecognition: typeof SpeechRecognition;
  }
}

export enum Sender {
  User = 'user',
  AI = 'ai',
  System = 'system',
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: number;
  image?: string; // base64 encoded image
  moodSelection?: Mood[];
}

export enum Mood {
  Happy = '😊 Happy',
  Sad = '😢 Sad',
  Anxious = '😟 Anxious',
  Calm = '😌 Calm',
  Excited = '🤩 Excited',
  Tired = '😴 Tired',
}

export interface MoodEntry {
  date: number; // timestamp
  moods: Mood[];
}

export interface UserProfile {
  // Fix: Add optional uid, email, and photoURL to support Firebase user profiles.
  // This resolves the type error in firestoreService.ts where these properties were being assigned.
  uid?: string;
  email?: string | null;
  photoURL?: string | null;
  name: string;
  country: string;
  reason: string;
  selectedSymptoms?: Symptom[];
  customSymptoms?: Symptom[];
  age?: string;
  gender?: string;
  address?: string;
  state?: string;
  emergencyContact?: string;
  recoveryGoals?: string[];
}

export interface JournalEntry {
  id: string;
  date: number; // timestamp
  content: string;
  prompt?: string; // Optional daily prompt
}

export interface GratitudeEntry {
  id:string; // date string like '2024-08-29'
  items: [string, string, string];
}

export interface Symptom {
  id: string;
  name: string;
  isCustom?: boolean;
}

export interface SymptomCategory {
  id: string;
  name: string;
  symptoms: Symptom[];
}

export interface Goal {
    id: string; // date 'YYYY-MM-DD'
    text: string;
    isComplete: boolean;
}

export interface ReframeEntry {
    id: string; // timestamp
    date: number;
    negativeThought: string;
    challenge: string;
    positiveReframe: string;
}