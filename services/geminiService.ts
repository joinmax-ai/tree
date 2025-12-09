import { GoogleGenAI, Type } from "@google/genai";
import { GreetingResponse } from "../types";

// Initialize Gemini Client
// CRITICAL: Using process.env.API_KEY as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateHolidayGreeting = async (userInput: string): Promise<GreetingResponse> => {
  try {
    const modelId = "gemini-2.5-flash"; // Good for creative text generation
    
    const prompt = `
      你是一个使用先进 AI 的神奇圣诞精灵。
      请为喜欢 "${userInput}" 的人创作一段简短、押韵且温馨的中文圣诞祝福（最多 50 个字）。
      请以 JSON 格式返回响应。
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: {
              type: Type.STRING,
              description: "押韵的中文圣诞祝福语",
            },
            sender: {
              type: Type.STRING,
              description: "一个有趣的精灵名字，例如 '闪闪精灵' 或 '极客圣诞老人'",
            },
          },
          required: ["message", "sender"],
        },
      },
    });

    // Directly access text property
    const jsonStr = response.text;
    if (!jsonStr) {
      throw new Error("No response from Gemini");
    }

    const data = JSON.parse(jsonStr) as GreetingResponse;
    return data;

  } catch (error) {
    console.error("Error generating greeting:", error);
    return {
      message: "嚯嚯嚯！网络雪橇好像撞到了云彩。祝你圣诞快乐！",
      sender: "掉线的精灵"
    };
  }
};