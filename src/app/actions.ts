"use server";

import { generatePhilosopherResponse } from "@/ai/flows/generate-philosopher-response";

export async function getAIResponse(philosopherName: string, prompt: string) {
  try {
    const result = await generatePhilosopherResponse({
      philosopher: philosopherName,
      prompt: prompt,
    });
    return { response: result.response };
  } catch (error) {
    console.error("Error generating philosopher response:", error);
    return { error: "I am currently unable to respond. Please try again later." };
  }
}
