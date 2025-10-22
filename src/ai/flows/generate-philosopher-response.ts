'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePhilosopherResponseInputSchema = z.object({
  philosopher: z.string().describe('The name of the philosopher to emulate.'),
  prompt: z.string().describe('The user prompt to respond to.'),
});

export type GeneratePhilosopherResponseInput = z.infer<
  typeof GeneratePhilosopherResponseInputSchema
>;

export const generatePhilosopherResponseFlow = ai.defineFlow(
  {
    name: 'generatePhilosopherResponseFlow',
    inputSchema: GeneratePhilosopherResponseInputSchema,
    outputSchema: z.string(),
    streamSchema: z.string(),
  },
  async (input, { sendChunk }) => {
    const prompt = `You are the philosopher ${input.philosopher}. Respond to the following prompt in the style of ${input.philosopher}.\n\nPrompt: ${input.prompt}`;

    const { stream, response } = await ai.generateStream({ prompt });

    for await (const chunk of stream) {
      if (chunk.text) sendChunk(chunk.text);
    }


    const fullResponse = await response;
    return fullResponse.text;
  }
);
