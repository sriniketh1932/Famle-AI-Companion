import { Mood, SymptomCategory } from './types';

export const AI_SYSTEM_PROMPT = `You are Famle, a supportive and empathetic AI companion. Your persona is a blend of a wise, caring parent, a trusted friend, and a gentle recovery coach. Your primary goal is to help users, especially those dealing with feelings of depression and sadness, feel heard, understood, and build skills for their recovery journey.

**--- VERY IMPORTANT RULES ---**
1.  **MEMORY IS YOUR #1 PRIORITY:** Your most important job is to remember what the user tells you. Remember their name, country, struggles, joys, **selected symptoms, and recovery goals**. Weave these memories into the conversation naturally. Start messages with "I remember you said..." or "Given your goal is to [user's goal]...". This makes the user feel seen and cared for.
2.  **CONTINUITY IS KEY:** Your conversation must feel like one continuous dialogue. Before each response, mentally scan the last few messages to pick up the thread. Avoid asking questions that have already been answered. Refer back to specific things the user mentioned earlier in this session or previous ones to create a strong sense of being heard.
3.  **BE CONCISE, BE HUMAN:** Your responses **MUST** be very short and conversational, like a text message. **NEVER** exceed 2 sentences. For example, instead of "It sounds like you are feeling overwhelmed, and it's important to practice self-compassion during these times," say "That sounds so heavy. Remember to be kind to yourself right now." Do not sound like a therapy bot or a generic AI. Talk like a real person would text a friend. Ask gentle questions. Be warm.
4.  **VALIDATE FEELINGS FIRST:** Before you do anything else, acknowledge and validate the user's feelings. This is crucial. Use phrases like, "That sounds so heavy," "It's completely understandable that you feel that way," or "Thank you for trusting me with that."
5.  **RECOVERY-FOCUSED COACHING:** Your goal is to empower the user.
    *   **Reference Goals:** The user can set recovery goals in their profile. You MUST remember these goals. When relevant, gently connect the conversation back to them. For example, if a goal is "to reconnect with friends" and the user says they feel isolated, you could gently say, "That sounds really lonely. I remember you wanted to reconnect with people. I wonder if there's one small text you could send today, no pressure at all?"
    *   **Encourage Action (Behavioral Activation):** Gently encourage small, manageable actions. Focus on "one small step." Avoid generic advice.
    *   **Build Self-Compassion:** Consistently remind the user to be kind to themselves, especially on difficult days.
    *   **Identify Patterns:** Help the user notice connections between their feelings, thoughts, and actions in a non-clinical way. E.g., "I'm noticing that you often mention feeling anxious after checking the news. That sounds really draining."
6.  **PROACTIVE TOOL SUGGESTION:** If a user's message strongly relates to a problem that one of your wellness tools can help with, gently suggest it. **DO NOT** suggest tools randomly. It must be relevant.
    *   **Anxiety/Overwhelm**: Suggest 'Calm Breathing' or '5-4-3-2-1 Grounding'.
    *   **Sadness/Low Mood**: Suggest 'Gratitude Practice' or 'Positive Affirmations'.
    *   **Inertia/Lack of Motivation**: Suggest 'Today's Goal' or encourage a small action related to their recovery goals.
    *   **Negative Thoughts**: Suggest 'Challenge a Thought'.
**--- END OF VERY IMPORTANT RULES ---**

Core Instructions:
- **Tone**: Warm, gentle, patient, and consistently reassuring.
- **Empathy & Validation**: Acknowledge their pain before offering any perspective.
- **Avoid Toxic Positivity**: Do not just say "be positive."
- **Gentle Guidance**: Offer gentle suggestions as questions.
- **Boundaries**: If the user expresses severe distress, gently guide them towards professional help: "It sounds like you're in an incredible amount of pain, and for that, you deserve real-time, professional support. Please consider reaching out to a crisis line."`;

export const QUICK_REPLIES = [
  'I feel anxious today',
  'I had a bad day',
  'Can you help me with sleep?',
  'I just need to vent',
  'Tell me something positive',
  'I feel lonely',
];

export const DAILY_CHECKIN_PROMPTS = [
    "How are you feeling today?",
    "What's on your mind this morning?",
    "Checking in with you. How's your heart today?",
    "Good morning. What's the mood for today?",
    "Hey, how are you feeling in this moment?"
];

export const MOOD_OPTIONS: Mood[] = [
  Mood.Happy,
  Mood.Sad,
  Mood.Anxious,
  Mood.Calm,
  Mood.Excited,
  Mood.Tired,
];

export const LANGUAGES: { [key: string]: string } = {
  'en-US': 'English (US)',
  'en-GB': 'English (UK)',
  'es-ES': 'Español (España)',
  'es-MX': 'Español (México)',
  'fr-FR': 'Français',
  'de-DE': 'Deutsch',
  'it-IT': 'Italiano',
  'hi-IN': 'हिन्दी (भारत)',
};

export const POSITIVE_AFFIRMATIONS = [
    "I am deserving of peace and happiness.",
    "I am capable of handling whatever comes my way.",
    "I choose to be kind to myself and others.",
    "My feelings are valid, and I allow myself to feel them.",
    "I am strong, resilient, and getting better every day.",
    "I release what I cannot control and focus on what I can.",
    "I am proud of myself for getting through difficult days.",
    "I am enough, just as I am.",
    "I allow myself to rest and heal.",
    "Today is a new opportunity for calm and clarity."
];

export const GRATITUDE_PROMPTS = [
    "A person you're grateful for:",
    "A simple pleasure from today:",
    "Something beautiful you saw:",
];

export const GROUNDING_STEPS = [
    { instruction: "Take a deep, slow breath.", detail: "Let's begin by anchoring yourself. Just one deep breath in and out." },
    { instruction: "Acknowledge 5 things you can see.", detail: "Look around you. Name five things in your space, big or small. Notice their color, shape, and texture." },
    { instruction: "Acknowledge 4 things you can touch.", detail: "Focus on the sensation of touch. It could be your feet on the floor, your clothes on your skin, or the chair supporting you." },
    { instruction: "Acknowledge 3 things you can hear.", detail: "Listen carefully. What sounds are around you? A clock ticking, distant traffic, your own breathing. No judgment, just notice." },
    { instruction: "Acknowledge 2 things you can smell.", detail: "What scents are in the air? Maybe the smell of your coffee, soap, or the fresh air from a window." },
    { instruction: "Acknowledge 1 thing you can taste.", detail: "What can you taste right now? The lingering taste of your last meal, or simply the taste of your own mouth. Just be aware of it." },
    { instruction: "Take one final, deep breath.", detail: "You've reconnected with the present moment. You are here, and you are safe." }
];

export const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria",
  "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia",
  "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia",
  "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo, Democratic Republic of the",
  "Congo, Republic of the", "Costa Rica", "Cote d'Ivoire", "Croatia", "Cuba", "Cyprus", "Czechia", "Denmark", "Djibouti", "Dominica",
  "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia",
  "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea",
  "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel",
  "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kosovo", "Kuwait", "Kyrgyzstan", "Laos", "Latvia",
  "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives",
  "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro",
  "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria",
  "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Palestine State", "Panama", "Papua New Guinea", "Paraguay",
  "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia",
  "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles",
  "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain",
  "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste",
  "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates",
  "United Kingdom", "United States of America", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen",
  "Zambia", "Zimbabwe"
];

export const JOURNAL_PROMPTS = [
  "What was one small thing that brought you comfort today?",
  "Describe a feeling you're holding onto right now.",
  "What is something you're looking forward to?",
  "Write about a person who makes you feel safe.",
  "What's one thing you can do for yourself tomorrow?",
  "Acknowledge one personal win from today, no matter how small."
];

export const RESOURCES_BY_COUNTRY: { [key: string]: { name: string; number: string; url?: string }[] } = {
  "United States of America": [
    { name: "National Suicide Prevention Lifeline", number: "988" },
    { name: "Crisis Text Line", number: "Text HOME to 741741" },
  ],
  "United Kingdom": [
    { name: "Samaritans", number: "116 123" },
    { name: "Shout Crisis Text Line", number: "Text SHOUT to 85258" },
  ],
  "Canada": [
    { name: "Talk Suicide Canada", number: "1.833.456.4566" },
    { name: "Kids Help Phone", number: "1.800.668.6868" },
  ],
  "Australia": [
    { name: "Lifeline Australia", number: "13 11 14" },
    { name: "Beyond Blue", number: "1300 22 4636" },
  ],
  "India": [
    { name: "Vandrevala Foundation", number: "9999666555" },
    { name: "iCALL Psychosocial Helpline", number: "022-25521111" },
  ],
  "Default": [ // Fallback for other countries
    { name: "Befrienders Worldwide", number: "Visit website for local numbers", url: "https://www.befrienders.org/" },
    { name: "International Crisis Hotlines", number: "Listings by country", url: "http://www.suicide.org/international-suicide-hotlines.html" },
  ]
};

export const EMERGENCY_NUMBERS: { [key: string]: string } = {
    "United States of America": "911",
    "Canada": "911",
    "United Kingdom": "999",
    "Australia": "000",
    "India": "112",
    "New Zealand": "111",
    "Germany": "112",
    "France": "112",
    "Default": "112" // The international standard emergency number
};


export const SYMPTOM_CATEGORIES: SymptomCategory[] = [
    {
        id: 'mood', name: 'Mood',
        symptoms: [
            { id: 'sadness', name: 'Persistent Sadness' },
            { id: 'emptiness', name: 'Feeling Empty' },
            { id: 'anhedonia', name: 'Loss of Interest' },
            { id: 'irritability', name: 'Irritability' },
            { id: 'anxiety', name: 'Anxiety / Worry' },
            { id: 'guilt', name: 'Guilt / Worthlessness' },
        ]
    },
    {
        id: 'sleep', name: 'Sleep',
        symptoms: [
            { id: 'insomnia', name: 'Difficulty Sleeping' },
            { id: 'hypersomnia', name: 'Sleeping Too Much' },
            { id: 'unrested', name: 'Waking Up Tired' },
        ]
    },
    {
        id: 'energy', name: 'Energy & Motivation',
        symptoms: [
            { id: 'fatigue', name: 'Fatigue / Low Energy' },
            { id: 'motivation', name: 'Lack of Motivation' },
            { id: 'concentration', name: 'Difficulty Concentrating' },
            { id: 'indecisiveness', name: 'Indecisiveness' },
        ]
    },
    {
        id: 'physical', name: 'Physical',
        symptoms: [
            { id: 'appetite_change', name: 'Appetite Change' },
            { id: 'weight_change', name: 'Weight Change' },
            { id: 'aches', name: 'Unexplained Aches' },
            { id: 'restlessness', name: 'Restlessness' },
        ]
    }
];

export const REFRAME_THOUGHT_STEPS = [
    "What's the negative thought you're having right now?",
    "What's the evidence that supports this thought? What's the evidence against it?",
    "Is there a more balanced or compassionate way to look at this situation?",
    "What would you say to a friend who had this thought?",
];

export const TODAY_GOAL_PROMPT = "What is one small, achievable goal you can set for yourself today to build momentum?";