
import { GoogleGenAI } from "@google/genai";

export const geminiService = {
  async getTutorHelp(prompt: string, context: string, language: string) {
    try {
      // Create a new instance right before making an API call to ensure it uses the most up-to-date API key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Context: ${context}\n\nQuestion: ${prompt}`,
        config: {
          systemInstruction: `You are a helpful education assistant for a Ugandan learning platform. 
          Provide simple, clear explanations suitable for users with low digital literacy.
          Answer in ${language}. Use local Ugandan context and examples (e.g., using Shillings, local crops, or Mobile Money references) where appropriate.`,
          temperature: 0.7,
        },
      });
      return response.text;
    } catch (error) {
      console.error("AI Assistant Error:", error);
      return "Sorry, I'm having trouble connecting. Please check your data connection.";
    }
  },

  async summarizeLesson(lessonContent: string) {
    try {
      // Create a new instance right before making an API call to ensure it uses the most up-to-date API key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Summarize this lesson into 3-5 very simple bullet points for a mobile user: ${lessonContent}`,
        config: {
          systemInstruction: "You are a professional summarizer. Keep it extremely simple and low-text for mobile-first users in East Africa.",
        }
      });
      return response.text;
    } catch (error) {
      return "Unable to summarize at this time.";
    }
  }
};
