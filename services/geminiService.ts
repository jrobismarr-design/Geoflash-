import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Continent, GameMode, Question, Flashcard } from '../types';

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

const QUIZ_SCHEMA: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      questionText: { type: Type.STRING, description: "The text of the question." },
      options: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "An array of exactly 4 possible answers."
      },
      correctAnswer: { type: Type.STRING, description: "The correct answer string, must be one of the options." },
      flagCode: { type: Type.STRING, description: "ISO 3166-1 alpha-2 country code (e.g., BR, US, FR). Required if mode is 'flags'. Optional otherwise." }
    },
    required: ["questionText", "options", "correctAnswer"]
  }
};

const FLASHCARD_SCHEMA: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      country: { type: Type.STRING, description: "Country name" },
      capital: { type: Type.STRING, description: "Capital city name" },
      flagCode: { type: Type.STRING, description: "ISO 3166-1 alpha-2 country code" }
    },
    required: ["country", "capital", "flagCode"]
  }
};

const getLanguageName = (code: string) => {
  const map: Record<string, string> = {
    pt: 'Portuguese', en: 'English', es: 'Spanish',
    it: 'Italian', fr: 'French', de: 'German'
  };
  return map[code] || 'English';
};

// Algoritmo de Fisher-Yates para embaralhar array
const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const generateQuizQuestions = async (continent: Continent, mode: GameMode, language: string): Promise<Question[]> => {
  const modelId = "gemini-2.5-flash"; 
  const langPrompt = getLanguageName(language);
  
  let prompt = "";
  if (mode === 'capitals') {
    prompt = `Generate 20 distinct geography quiz questions about Capitals of countries in ${continent}. 
    The question should ask "What is the capital of [Country]?" or similar.
    Provide exactly 4 options (cities), one correct.
    Output language: ${langPrompt}.`;
  } else {
    prompt = `Generate 20 distinct geography quiz questions about National Flags of countries in ${continent}.
    The question should be "Which country does this flag belong to?" or similar.
    Provide exactly 4 options (country names), one correct.
    Crucially, provide the 'flagCode' (ISO 2-letter code) for the country of the correct answer.
    Output language: ${langPrompt}.`;
  }

  try {
    const response = await genAI.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: QUIZ_SCHEMA,
        temperature: 0.7,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const rawData = JSON.parse(text);
    
    return rawData.map((item: any, index: number) => ({
      id: `q-${index}-${Date.now()}`,
      type: mode,
      questionText: item.questionText,
      options: shuffleArray(item.options), // Embaralha as opções aqui
      correctAnswer: item.correctAnswer,
      flagCode: item.flagCode?.toLowerCase()
    }));

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const generateStudyData = async (continent: Continent, language: string): Promise<Flashcard[]> => {
  const modelId = "gemini-2.5-flash";
  const langPrompt = getLanguageName(language);

  // We ask for a "comprehensive list" but cap it to avoid timeouts. 
  // 30 is a good number for a "Study Session".
  const prompt = `Generate a list of 30 important countries in ${continent}.
  For each country, provide the Country Name, the Capital City, and the ISO 2-letter flag code.
  Output language: ${langPrompt}.`;

  try {
    const response = await genAI.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: FLASHCARD_SCHEMA,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text).map((item: any) => ({
      country: item.country,
      capital: item.capital,
      flagCode: item.flagCode?.toLowerCase()
    }));
  } catch (error) {
    console.error("Flashcard generation error", error);
    throw error;
  }
};
