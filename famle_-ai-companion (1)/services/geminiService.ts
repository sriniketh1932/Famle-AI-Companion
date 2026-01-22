import { GoogleGenAI, Chat, GenerateContentResponse, Part, Content } from "@google/genai";
import { AI_SYSTEM_PROMPT } from '../constants';
import { Message, Sender, UserProfile, Symptom } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

let chat: Chat | null = null;

// Maps our app's message format to the Gemini API's content format
const mapMessagesToHistory = (messages: Message[]): Content[] => {
    return messages
        .map(msg => ({
            role: msg.sender === Sender.User ? 'user' : 'model',
            parts: [{ text: msg.text }],
        }))
        // This filter is made more robust. If a message from localStorage is missing a 'text' property,
        // msg.text would be undefined. This now safely checks if text is a string before trimming.
        .filter(msg => {
            const text = msg.parts[0]?.text;
            return typeof text === 'string' && text.trim() !== '';
        });
};

/**
 * Starts a new chat session with the provided message history, user profile, and symptoms.
 */
export const startChat = (history: Message[], profile: UserProfile, symptoms: Symptom[]) => {
  const model = 'gemini-2.5-flash';
  let chatHistory = mapMessagesToHistory(history.filter(m => m.id !== 'welcome-1' && m.id !== 'welcome-cleared'));

  const symptomText = symptoms.length > 0
    ? `I've also been experiencing: ${symptoms.map(s => s.name).join(', ')}.`
    : "I haven't specified any particular symptoms right now.";

  const goalText = profile.recoveryGoals && profile.recoveryGoals.length > 0
    ? `My recovery goals are: ${profile.recoveryGoals.join(', ')}.`
    : "I haven't set any specific recovery goals yet.";

  // Create a priming message with user context
  const primingUserMessage: Content = {
    role: 'user',
    parts: [{
        text: `(System Note: This is my context. My name is ${profile.name}. I live in ${profile.country || 'an unspecified location'}. I'm using this app because: "${profile.reason || 'personal wellness'}". ${symptomText} ${goalText} Please remember this and be the caring companion described in your instructions.)`
    }]
  };
  const primingModelResponse: Content = {
      role: 'model',
      parts: [{
          text: `(System Note: Understood. I will be a supportive companion for ${profile.name}, keeping their context, symptoms, and goals in mind.)`
      }]
  };

  chatHistory = [primingUserMessage, primingModelResponse, ...chatHistory];

  chat = ai.chats.create({
    model: model,
    history: chatHistory,
    config: {
      systemInstruction: AI_SYSTEM_PROMPT,
      temperature: 0.7,
      topP: 0.95,
      topK: 60,
      thinkingConfig: { thinkingBudget: 0 } // Optimize for speed
    },
  });
};

/**
 * Sends a message (with an optional image) to the ongoing chat session.
 */
export const sendMessage = async (prompt: string, imageBase64?: string, imageMimeType?: string): Promise<string> => {
  try {
    if (!chat) {
      console.error("Chat not initialized. Call startChat first.");
      return "I'm sorry, there was an issue starting our conversation. Please try restarting.";
    }

    const parts: Part[] = [{ text: prompt }];

    if (imageBase64 && imageMimeType) {
      parts.unshift({
        inlineData: {
          data: imageBase64,
          mimeType: imageMimeType,
        },
      });
    }

    const response: GenerateContentResponse = await chat.sendMessage({ message: parts });
    return response.text;
  } catch (error) {
    console.error('Error sending message to Gemini API:', error);
    return "I'm sorry, I'm having a little trouble connecting right now. Please try again in a moment.";
  }
};

/**
 * Explicitly clears the current chat instance.
 */
export const clearChat = () => {
    chat = null;
};