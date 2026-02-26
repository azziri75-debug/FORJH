import { GoogleGenAI, Type } from "@google/genai";
import { MathProblem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeMathProblem(base64Image: string): Promise<MathProblem> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image,
            },
          },
          {
            text: `Analyze this math problem from the image. Provide a step-by-step solution that is easy for a student to understand. 
            For each step, provide a title, a clear explanation, the formula or expression for that step, and a 'visualType' that best describes how to visualize it.
            
            Return the result in JSON format matching the schema provided.`,
          },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          originalProblem: { type: Type.STRING },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                stepNumber: { type: Type.INTEGER },
                title: { type: Type.STRING },
                explanation: { type: Type.STRING },
                formula: { type: Type.STRING },
                visualType: { 
                  type: Type.STRING, 
                  description: "One of: 'algebra', 'geometry', 'graph', 'calculation'" 
                },
                visualData: { type: Type.OBJECT, description: "Optional data for visualization" }
              },
              required: ["stepNumber", "title", "explanation", "formula", "visualType"]
            }
          },
          finalAnswer: { type: Type.STRING }
        },
        required: ["originalProblem", "steps", "finalAnswer"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as MathProblem;
}
