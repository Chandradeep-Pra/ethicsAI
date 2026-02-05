
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

export const analyzeIncident = async (reportText: string): Promise<AnalysisResult> => {
  // console.log(process.env)
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following incident report for a compliance team. Extract details in a structured JSON format: "${reportText}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING, description: "Compliance category (e.g. Fraud, Harassment, Safety)" },
          severity: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"] },
          summary: { type: Type.STRING },
          riskScore: { type: Type.NUMBER, description: "Score from 0 to 100" },
          entities: {
            type: Type.OBJECT,
            properties: {
              names: { type: Type.ARRAY, items: { type: Type.STRING } },
              dates: { type: Type.ARRAY, items: { type: Type.STRING } },
              locations: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["names", "dates", "locations"]
          }
        },
        required: ["category", "severity", "summary", "riskScore", "entities"]
      }
    }
  });

  return JSON.parse(response.text || "{}") as AnalysisResult;
};
