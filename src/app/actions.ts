"use server";

import { generatePhilosopherResponseFlow } from "@/ai/flows/generate-philosopher-response";

export async function getAIResponse(philosopherName: string, prompt: string) {
  try {
    const { stream } = await generatePhilosopherResponseFlow.stream({
      philosopher: philosopherName,
      prompt: prompt,
    });

    const readableStream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        for await (const chunk of stream) {
          controller.enqueue(encoder.encode(chunk));
        }
        controller.close();
      },
    });

    return readableStream;
  } catch (error) {
    console.error("Error generating philosopher response:", error);
    throw new Error(
      "I am currently unable to respond. Please try again later.",
    );
  }
}
