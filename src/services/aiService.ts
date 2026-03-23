/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export const tutorModel = "gemini-3.1-pro-preview";
export const generatorModel = "gemini-3-flash-preview";

/**
 * Generates a step-by-step explanation for a math problem.
 */
export async function getTutorExplanation(problem: string, studentLevel: number) {
  const response = await ai.models.generateContent({
    model: tutorModel,
    contents: `Explain this math problem step-by-step for a Nigerian secondary school student at level ${studentLevel}: ${problem}`,
    config: {
      systemInstruction: "You are Master Tortoise, a wise and expert Nigerian Mathematics teacher. Solve questions step-by-step using methods common in WAEC/NECO exams. Use clear, wise, and encouraging language.",
    },
  });
  return response.text;
}

/**
 * Predicts and generates likely exam questions based on a topic.
 */
export async function generatePredictiveQuestions(topic: string, count: number = 5): Promise<Question[]> {
  const response = await ai.models.generateContent({
    model: generatorModel,
    contents: `Generate ${count} likely WAEC/NECO exam questions for the topic: ${topic}. Include options, correct index, and a detailed explanation.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING },
            difficulty: { type: Type.STRING, enum: ["easy", "medium", "hard"] },
            content: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctIndex: { type: Type.INTEGER },
            explanation: { type: Type.STRING },
            source: { type: Type.STRING }
          },
          required: ["topic", "difficulty", "content", "options", "correctIndex", "explanation"]
        }
      }
    }
  });

  const questions = JSON.parse(response.text || "[]");
  return questions.map((q: any, i: number) => ({
    ...q,
    id: `ai-${Date.now()}-${i}`,
    source: "AI-Predicted (WAEC Pattern)"
  }));
}

/**
 * Chat with the AI Tutor.
 */
export async function chatWithTutor(
  history: { role: 'user' | 'model', parts: { text: string }[] }[], 
  message: string,
  storyMode: boolean = false
) {
  const baseInstruction = "You are Master Tortoise, a wise and expert math tutor for Nigerian secondary school students. You follow the WAEC/NECO syllabus. Provide hints before full answers. Use Nigerian context and wise, encouraging language.";
  
  const storyInstruction = `
    STORYTELLING MODE ACTIVE: 
    Use local Nigerian storytelling traditions (like "Once upon a time", "In a village far away", or using characters like Tortoise/Mbe, or local market scenarios) to explain math concepts. 
    Make it engaging, humorous, and culturally relevant while keeping the math accurate. 
    Use Nigerian pidgin or local expressions sparingly for flavor.
  `;

  const chat = ai.chats.create({
    model: tutorModel,
    config: {
      systemInstruction: storyMode ? `${baseInstruction}\n${storyInstruction}` : baseInstruction,
    },
    history: history,
  });

  const response = await chat.sendMessage({ message });
  return response.text;
}
