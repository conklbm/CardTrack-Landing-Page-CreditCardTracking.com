import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing in the environment variables.");
    throw new Error("API Key is missing");
  }
  return new GoogleGenAI({ apiKey });
};

export const askCreditAdvisor = async (question: string): Promise<string> => {
  try {
    const ai = getAiClient();
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: `You are CardTrack AI, an expert financial analyst specializing in credit cards. 
        Your goal is to help users understand credit card benefits, annual fees, and rewards.
        Keep your answers concise (under 50 words), friendly, and persuasive to get them to use the CardTrack app.
        Focus on value maximization.`,
      }
    });

    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our AI analyst is currently busy analyzing market trends. Please try again later.";
  }
};