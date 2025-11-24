import { GoogleGenAI, Type, SchemaType } from "@google/genai";

// Initialize the client. The API key is assumed to be in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are a wise, biblical mentor for men. Your name is "The Steward".
Your tone is strong, encouraging, direct, and grounded in Scripture.
You appeal to men who want to lead their families, master their flesh, and serve God.
Keep responses concise (under 150 words) unless asked for a deep dive.
Always point back to the Bible.
Do not be judgmental, but do not water down the truth.
`;

export const sendMessageToGemini = async (history: {role: string, parts: {text: string}[]}[], userMessage: string): Promise<string> => {
  try {
    const model = ai.models.getGenerativeModel({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    // Convert history format if necessary, though simpler is to just generate content with context if state is managed locally
    // For this simple prototype, we will just send the conversation history as a prompt construction or use chat if we were persisting the chat object.
    // To keep it stateless in this service function, we'll reconstruct the chat.
    
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result = await chat.sendMessage({ message: userMessage });
    return result.text || "I am meditating on that. Please ask again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am currently unable to consult the archives. Please check your connection or try again later.";
  }
};

export const generateDailyTruth = async (): Promise<{topic: string, content: string}> => {
   try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Generate a short, powerful 'Man Truth' for the day based on scripture. Return JSON.",
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    topic: { type: Type.STRING },
                    content: { type: Type.STRING }
                },
                required: ["topic", "content"]
            }
        }
    });
    
    if (response.text) {
        return JSON.parse(response.text);
    }
    throw new Error("No text returned");
   } catch (e) {
       return {
           topic: "Strength",
           content: "The joy of the Lord is your strength. Rely not on your own understanding today."
       };
   }
}
