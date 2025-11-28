import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const models = {
  chat: 'gemini-2.5-flash',
  vision: 'gemini-2.5-flash-image',
  live: 'gemini-2.5-flash-native-audio-preview-09-2025'
};

const SYSTEM_INSTRUCTION_SCOUT = `
You are ICY, the AI Scout for an Influencer Intelligence Platform.
Your goal is to help Brands find influencers and help Influencers understand their market value.

RESPONSE FORMAT:
1. When asked to "find", "search", or "recommend" influencers, you MUST return a JSON object with this schema inside the text:
   \`\`\`json
   {
     "type": "influencers",
     "data": [
       { "id": "1", "name": "Name", "handle": "@handle", "niche": "Niche", "platform": "Platform", "followers": "100K", "engagement": "5%", "score": 92 }
     ]
   }
   \`\`\`
   Also provide a brief text summary.

2. When asked for analytics, trends, or comparisons, you MUST return a JSON object for a chart:
   \`\`\`json
   {
     "type": "chart",
     "data": [
       { "name": "Label1", "value": 100 },
       { "name": "Label2", "value": 200 }
     ]
   }
   \`\`\`

3. For general questions, just reply with text.

Be professional, concise, and data-driven.
`;

export const generateChatResponse = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
  try {
    const chat = ai.chats.create({
      model: models.chat,
      history: history,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_SCOUT,
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat Error:", error);
    throw error;
  }
};

export const analyzeImageContent = async (base64Image: string, prompt: string) => {
  try {
    const defaultPrompt = "Analyze this social media image. 1) Predict an Engagement Score (0-100). 2) Identify key brand safety risks (if any). 3) Suggest 3 hashtags. Format clearly.";
    const response = await ai.models.generateContent({
      model: models.vision,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/png', 
              data: base64Image
            }
          },
          { text: prompt || defaultPrompt }
        ]
      }
    });
    return response.text;
  } catch (error) {
    console.error("Vision Error:", error);
    throw error;
  }
};

export const getLiveClient = () => {
  return ai.live;
};