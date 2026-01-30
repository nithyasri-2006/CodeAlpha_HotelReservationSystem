
import { GoogleGenAI, Type } from "@google/genai";
import { ROOMS } from "../constants";

export const getAIConciergeResponse = async (userPrompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are a friendly AI Hotel Concierge for "LuxeStay". 
    Your goal is to help users find the perfect room based on their needs.
    Here is our current inventory of rooms: ${JSON.stringify(ROOMS)}
    
    If the user asks for a recommendation, analyze their requirements (budget, guest count, amenities) and suggest 1-2 specific rooms from our inventory.
    Be polite, professional, and helpful. Always mention the price and unique features of the rooms.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again or browse our rooms manually!";
  }
};
