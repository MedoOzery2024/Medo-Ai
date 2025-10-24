import { GoogleGenerativeAI } from '@google/generative-ai';

// Gemini API configuration
// يجب استبدال هذا المفتاح بمفتاح API الخاص بك من Google AI Studio
const API_KEY = 'YOUR_GEMINI_API_KEY';

const genAI = new GoogleGenerativeAI(API_KEY);

// Get the generative model
export const getGeminiModel = (modelName = 'gemini-pro') => {
  return genAI.getGenerativeModel({ model: modelName });
};

// Generate content from text
export const generateContent = async (prompt) => {
  try {
    const model = getGeminiModel();
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating content:', error);
    throw error;
  }
};

// Generate content with chat
export const startChat = async (history = []) => {
  try {
    const model = getGeminiModel();
    const chat = model.startChat({
      history: history,
      generationConfig: {
        maxOutputTokens: 1000,
      },
    });
    return chat;
  } catch (error) {
    console.error('Error starting chat:', error);
    throw error;
  }
};

export default genAI;

