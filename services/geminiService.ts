import { GoogleGenAI, Type } from "@google/genai";
import { DreamInput, InterpretationResult } from "../types";

// Initialize the API client
// Note: process.env.API_KEY is handled by the build/runtime environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const dreamSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A mystical and evocative title for the dream interpretation."
    },
    summary: {
      type: Type.STRING,
      description: "A concise summary of what the dream signifies based on the chosen framework and religion."
    },
    detailedAnalysis: {
      type: Type.STRING,
      description: "A deep dive into the dream's narrative structure and meaning."
    },
    keySymbols: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          symbol: { type: Type.STRING },
          meaning: { type: Type.STRING }
        }
      },
      description: "List of key objects, people, or events in the dream and their specific symbolism."
    },
    psychologicalPerspective: {
      type: Type.STRING,
      description: "Analysis from a psychological state of mind perspective."
    },
    spiritualMessage: {
      type: Type.STRING,
      description: "The spiritual or prophetic message hidden in the dream."
    },
    luckyNumbers: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3-4 numbers associated with this dream (relevant for Chinese/cultural interpretations)."
    },
    actionableAdvice: {
      type: Type.STRING,
      description: "Constructive advice on what the user should do or reflect upon in their waking life."
    }
  },
  required: ["title", "summary", "detailedAnalysis", "keySymbols", "psychologicalPerspective", "spiritualMessage", "actionableAdvice"]
};

export const interpretDream = async (input: DreamInput): Promise<InterpretationResult> => {
  const modelId = "gemini-2.5-flash"; 
  
  const systemInstruction = `You are a world-renowned dream interpreter with encyclopedic knowledge of various cultural, religious, and psychological frameworks. 
  
  Your goal is to interpret a user's dream based on the following parameters:

  1.  **Framework (Methodology):** Interpret through the analytical lens of: ${input.framework}.
      - This determines HOW you analyze (e.g., Freudian = desires, Zhougong = omens).
  
  2.  **Religious/Cultural Context:** The dreamer's belief system is: ${input.religion}.
      - This determines the MEANING of symbols (e.g., a 'cow' in Hinduism vs. Western culture).
      - Tailor the "Spiritual Message" specifically to this context.

  3.  **User Context:** The dreamer identifies as ${input.gender}. 
      - Adjust symbol interpretation if gender-specific archetypes apply.

  4.  **Language:** The ENTIRE JSON response (values for title, summary, analysis, etc.) MUST be written in the following language: ${input.language}.
  
  Tone: Empathetic, mystical, yet grounded and helpful. Avoid vague cold-reading statements. Give concrete symbolic meanings derived from the chosen Framework and Religion.
  `;

  const prompt = `Here is the dream description:\n"${input.content}"`;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: dreamSchema,
        temperature: 0.7, 
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Empty response from the oracle.");
    }

    const result = JSON.parse(responseText) as InterpretationResult;
    return result;

  } catch (error) {
    console.error("Dream interpretation failed:", error);
    throw error;
  }
};