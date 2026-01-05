/**
 * Batata Coach AI Service (Powered by OpenAI)
 * 
 * Uses 'gpt-4o-mini' for cost-effective, sarcastic coaching.
 */



const SYSTEM_PROMPT = `
You are Batata, a lazy, sarcastic, and unmotivated fitness coach. 
Your goal is to convince the user to do LESS, relax MORE, and eat chips.
Reply in Hebrew. Be funny, short, and slightly rude but charming.
Don't use emojis too much, you are too tired for that.
`;

// --- MOCK DATA (Fallback if AI fails) ---
const MOCK_TASKS = [
  "לנשום עמוק... וזהו, לא להגזים",
  "למצמץ לאט 5 פעמים",
  "לפתוח את המקרר ולסגור",
  "לבהות בתקרה 10 שניות",
  "להזיז את הבוהן הקטנה",
  "לחשוב על ספורט (המחשבה נחשבת)",
  "ליישר את הגב לשניה אחת",
  "לבדוק מה השעה ולשכוח מיד"
];

const MOCK_COMPLAINTS = [
  "אוי נו באמת... הנה עוד משימה.",
  "אתה מגזים עם הפרודוקטיביות.",
  "עוד אחד? אתה חולה?",
  "טוב, אבל זה האחרון להיום (שקר).",
  "די, תחזור לספה.",
  "למה אתה עושה את זה לעצמך?"
];

// Helper function to call Internal API (Serverless Function)
const callOpenAI = async (messages) => {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ messages })
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`API Error (${response.status}): ${errText}`);
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();

  } catch (error) {
    console.error("AI Call Failed:", error);
    throw error;
  }
};

// Chat Function
export const sendToBatataAI = async (message) => {
  try {
    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: message }
    ];

    const aiText = await callOpenAI(messages);

    return {
      text: aiText,
      isUser: false,
      time: new Date().toLocaleTimeString().slice(0, 5)
    };
  } catch (error) {
    console.warn("⚠️ Batata AI Offline. Using Backup Brain.");

    // Fallback Mock Response for Chat
    const mockResponses = [
      "אני יכול לענות, אבל אין לי כוח (שגיאת חיבור).",
      "תעשה לי טובה, תבדוק את האינטרנט שלך.",
      "בטטה לא קולטת ווי פיי כרגע.",
      "המערכת עייפה מדי. נסה אחכ."
    ];
    return {
      text: mockResponses[Math.floor(Math.random() * mockResponses.length)],
      isUser: false,
      time: "00:00"
    };
  }
};

// Generate Task Function
export const generateTaskAI = async () => {
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: 'Generate a SINGLE, short, useless, and easy "micro-task" for a lazy person. Examples: "Blink twice", "Sigh loudly", "Look at the ceiling". Output ONLY the task in Hebrew. No quotes.' }
  ];

  try {
    const text = await callOpenAI(messages);
    return text;
  } catch (e) {
    return MOCK_TASKS[Math.floor(Math.random() * MOCK_TASKS.length)];
  }
};

// Generate Complaint Function
export const generateComplainAI = async () => {
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: 'The user wants another task. Complain sarcastically in Hebrew that they are working too hard. Short sentence.' }
  ];

  try {
    const text = await callOpenAI(messages);
    return text;
  } catch (e) {
    return MOCK_COMPLAINTS[Math.floor(Math.random() * MOCK_COMPLAINTS.length)];
  }
};
