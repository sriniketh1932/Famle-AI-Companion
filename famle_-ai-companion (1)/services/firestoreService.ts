import { db } from '../firebaseConfig';
import { doc, getDoc, setDoc, updateDoc, collection, addDoc, query, orderBy, getDocs, deleteDoc, serverTimestamp, DocumentData, collectionGroup, writeBatch } from 'firebase/firestore';
import { User } from 'firebase/auth';
import { UserProfile, Message, Sender, JournalEntry, GratitudeEntry, Goal, ReframeEntry } from '../types';

// --- User Profile ---

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return docSnap.data() as UserProfile;
    }
    return null;
};

export const createUserProfile = async (user: User): Promise<UserProfile> => {
    const newUserProfile: UserProfile = {
        uid: user.uid,
        name: user.displayName || 'Friend',
        email: user.email,
        photoURL: user.photoURL,
        country: '',
        reason: '',
        selectedSymptoms: [],
        customSymptoms: [],
    };
    await setDoc(doc(db, 'users', user.uid), newUserProfile);
    return newUserProfile;
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>) => {
    const userRef = doc(db, 'users', uid);
    await updateDoc(userRef, data);
};

// --- Chat History ---

export const getChatHistory = async (uid: string): Promise<Message[]> => {
    const q = query(collection(db, 'users', uid, 'chatHistory'), orderBy('timestamp', 'asc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Message));
};

export const addChatMessage = async (uid: string, message: Omit<Message, 'id'>) => {
    await addDoc(collection(db, 'users', uid, 'chatHistory'), message);
};

export const clearChatHistory = async (uid: string) => {
    const q = query(collection(db, 'users', uid, 'chatHistory'));
    const querySnapshot = await getDocs(q);
    const batch = writeBatch(db);
    querySnapshot.docs.forEach(d => batch.delete(d.ref));
    await batch.commit();
}

// --- Journal Entries ---

export const getJournalEntries = async (uid: string): Promise<JournalEntry[]> => {
    const q = query(collection(db, 'users', uid, 'journal'), orderBy('date', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as JournalEntry));
};

export const saveJournalEntry = async (uid: string, entry: JournalEntry): Promise<JournalEntry> => {
    const docRef = doc(collection(db, 'users', uid, 'journal'));
    // Use Firestore's ID if creating a new entry
    const newId = entry.id.startsWith('journal-') ? docRef.id : entry.id;
    const finalEntry = { ...entry, id: newId };
    await setDoc(doc(db, 'users', uid, 'journal', finalEntry.id), finalEntry);
    return finalEntry;
};

export const deleteJournalEntry = async (uid: string, entryId: string) => {
    await deleteDoc(doc(db, 'users', uid, 'journal', entryId));
};

// --- Wellness Tools Data ---

// Gratitude
export const getGratitudeEntry = async (uid: string, entryId: string): Promise<GratitudeEntry | null> => {
    const docRef = doc(db, `users/${uid}/gratitude`, entryId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? docSnap.data() as GratitudeEntry : null;
};

export const saveGratitudeEntry = async (uid: string, entry: GratitudeEntry) => {
    await setDoc(doc(db, `users/${uid}/gratitude`, entry.id), entry);
};

// Today's Goal
export const getGoal = async (uid: string, goalId: string): Promise<Goal | null> => {
    const docRef = doc(db, `users/${uid}/goals`, goalId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? docSnap.data() as Goal : null;
};

export const saveGoal = async (uid: string, goal: Goal) => {
    await setDoc(doc(db, `users/${uid}/goals`, goal.id), goal);
};

// Reframe Thought
export const saveReframeEntry = async (uid: string, entry: Omit<ReframeEntry, 'id'>) => {
    await addDoc(collection(db, `users/${uid}/reframeEntries`), entry);
};