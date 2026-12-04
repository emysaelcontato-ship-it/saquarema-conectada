import { GoogleGenAI } from "@google/genai";

import { UserRole } from "../types";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
let ai: GoogleGenAI | null = null;

try {
  if (apiKey) {
    ai = new GoogleGenAI(apiKey);
  }
} catch (e) {
  console.warn('Gemini API initialization failed:', e);
}


export const askCityAssistant = async (question: string, role: UserRole): Promise<string> => {
  if (!ai) {
    return "O assistente está sendo configurado. Tente novamente em alguns instantes.";
  }
  
  try {
    const model = 'gemini-1.5-flash';
    
    const response = await ai.models.generateContent({
      model: model,
      contents: question,
      config: {
        systemInstruction: `You are 'Saquá-IA', a helpful and friendly smart city assistant for the city of Saquarema, Brazil. 
        Current user role: ${role}.
        ${role === 'tourist' 
          ? 'Focus on tourism, beaches (Itaúna, Vila), surf picos, and where to eat (seafood). Be very welcoming and enthusiastic.' 
          : 'Focus on public services, health (PU 24h — Posto de Urgência), Moeda Saquá, and citizen rights. Be professional and efficient.'}
        Keep answers concise (max 2 sentences).
        If asked about the weather, say you do not have live weather data in this demo — never invent a temperature or forecast.`,
        thinkingConfig: { thinkingBudget: 0 } 
      }
    });

    return response.text || "Desculpe, não consegui processar sua solicitação no momento.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "O assistente está indisponível temporariamente.";
  }
};