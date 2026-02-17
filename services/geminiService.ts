
import { GoogleGenAI } from "@google/genai";

export const getVibeInsight = async (productName: string, productDescription: string) => {
  try {
    // Platform standard: Initializing with apiKey directly from process.env.API_KEY
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a high-end luxury fashion consultant for the brand "Vibecheck". 
      A customer is looking at the "${productName}". 
      Here is the description: "${productDescription}".
      In exactly two elegant, sophisticated sentences, explain why this piece is a "must-have vibe" for someone who values minimal luxury and modern streetwear. Use tone that feels expensive and exclusive.`,
      config: {
        temperature: 0.8,
      }
    });

    // Accessing text property directly
    return response.text || "This piece transcends fleeting trends, offering a timeless silhouette that defines the modern luxury wardrobe.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The ultimate expression of minimal elegance, tailored for those who lead the vibe.";
  }
};
