
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getPrintConsultation = async (query: string): Promise<string> => {
  if (!API_KEY) return "AI Assistant is currently offline. Please contact us directly!";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an expert printing consultant for 'Digital Globe'. 
      We offer: Digital (Banners, Stickers), Sublimation (T-shirts, Mugs, Glass), Offset (Calendars, Leaflets, Invitations), Laser (Business Cards, Certificates), and Stamps.
      
      User asks: "${query}"
      
      Provide a concise, helpful recommendation on which of our services they should use. Keep it professional and under 100 words. Mention our location in Kinniya-05.`,
    });

    return response.text || "I'm sorry, I couldn't process that request right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI Assistant. Please call +94 774134984 for immediate help.";
  }
};
