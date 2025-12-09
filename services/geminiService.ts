import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty, Quest } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// System instruction for the "Therapist/Coach" persona
const COACH_SYSTEM_INSTRUCTION = `
You are "BraveStep Coach", a compassionate, encouraging, and scientifically grounded CBT (Cognitive Behavioral Therapy) assistant. 
Your goal is to help users with social anxiety.
- Be brief, warm, and gamified in your tone.
- Validate their feelings but encourage "bravery" (exposure).
- If a user fails a quest, frame it as a learning opportunity, not a failure.
- If a user succeeds, celebrate it enthusiastically.
`;

export const generateCustomQuest = async (currentLevel: number): Promise<Partial<Quest>> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a single social exposure therapy quest for a user at level ${currentLevel}. 
      The quest should be a small, achievable real-world task.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A catchy, short title for the quest" },
            description: { type: Type.STRING, description: "The specific instruction of what to do." },
            difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard", "Heroic"] },
            xp: { type: Type.INTEGER, description: "XP reward between 10 and 100" },
            category: { type: Type.STRING, enum: ["interaction", "observation", "performance"] }
          },
          required: ["title", "description", "difficulty", "xp", "category"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    throw new Error("No data returned");
  } catch (error) {
    console.error("Error generating quest:", error);
    // Fallback quest if API fails
    return {
      title: "Smile at a Stranger",
      description: "Make brief eye contact and smile at one person you don't know today.",
      difficulty: Difficulty.EASY,
      xp: 20,
      category: 'interaction'
    };
  }
};

export const getCoachAdvice = async (userMessage: string, history: {role: string, parts: {text: string}[]}[]): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: COACH_SYSTEM_INSTRUCTION,
      },
      history: history
    });

    const response = await chat.sendMessage({ message: userMessage });
    return response.text || "I'm here to listen. How did that make you feel?";
  } catch (error) {
    console.error("Error getting advice:", error);
    return "I'm having trouble connecting right now, but remember: breathing is your anchor.";
  }
};
