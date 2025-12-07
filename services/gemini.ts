import { GoogleGenAI, Type } from "@google/genai";
import { ChartDataPoint, AnalyticsReport } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Chat Stream Service
 */
export const streamChatResponse = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[],
  onChunk: (text: string) => void
): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      messages: history, // Pass previous history
      config: {
        systemInstruction: "You are Nexus, a highly advanced AI operating system assistant from the year 2025. You are helpful, concise, and futuristic.",
      },
    });

    const result = await chat.sendMessageStream({ message });
    
    let fullText = "";
    for await (const chunk of result) {
        // According to guidelines, access .text directly
        const text = chunk.text; 
        if (text) {
            fullText += text;
            onChunk(text);
        }
    }
    return fullText;
  } catch (error) {
    console.error("Chat Stream Error:", error);
    throw error;
  }
};

/**
 * Image Generation Service
 * Uses gemini-2.5-flash-image
 */
export const generateImage = async (prompt: string): Promise<string> => {
  try {
    // Using gemini-2.5-flash-image as per guidelines for general generation
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
    });

    // Iterate to find image part
    if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64String = part.inlineData.data;
                return `data:image/png;base64,${base64String}`;
            }
        }
    }
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Image Gen Error:", error);
    throw error;
  }
};

/**
 * Data/Analytics Generation Service
 * Uses JSON Schema to force structured output
 */
export const generateAnalyticsData = async (topic: string): Promise<AnalyticsReport> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a realistic analytics report about: ${topic}. Include a catchy title, a brief summary, and 5-8 data points for a chart.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            data: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Label for the data point (e.g. Month, Category)" },
                  value: { type: Type.NUMBER, description: "Numerical value" },
                  category: { type: Type.STRING, description: "Optional grouping category" }
                },
                required: ["name", "value"]
              }
            }
          },
          required: ["title", "summary", "data"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from model");
    
    return JSON.parse(jsonText) as AnalyticsReport;
  } catch (error) {
    console.error("Analytics Gen Error:", error);
    throw error;
  }
};