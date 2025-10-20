'use server';

/**
 * @fileOverview A flow that generates responses in the style of a selected philosopher.
 *
 * - generatePhilosopherResponse - A function that generates a philosopher's response to a given prompt.
 * - GeneratePhilosopherResponseInput - The input type for the generatePhilosopherResponse function.
 * - GeneratePhilosopherResponseOutput - The return type for the generatePhilosopherResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePhilosopherResponseInputSchema = z.object({
  philosopher: z.string().describe('The name of the philosopher to emulate.'),
  prompt: z.string().describe('The user prompt to respond to.'),
});
export type GeneratePhilosopherResponseInput = z.infer<typeof GeneratePhilosopherResponseInputSchema>;

const GeneratePhilosopherResponseOutputSchema = z.object({
  response: z.string().describe('The philosopher response to the prompt.'),
});
export type GeneratePhilosopherResponseOutput = z.infer<typeof GeneratePhilosopherResponseOutputSchema>;

export async function generatePhilosopherResponse(input: GeneratePhilosopherResponseInput): Promise<GeneratePhilosopherResponseOutput> {
  return generatePhilosopherResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePhilosopherResponsePrompt',
  input: {schema: GeneratePhilosopherResponseInputSchema},
  output: {schema: GeneratePhilosopherResponseOutputSchema},
  prompt: `You are the philosopher {{philosopher}}. Respond to the following prompt in the style of {{philosopher}}:\n\nPrompt: {{{prompt}}}`,
});

const generatePhilosopherResponseFlow = ai.defineFlow(
  {
    name: 'generatePhilosopherResponseFlow',
    inputSchema: GeneratePhilosopherResponseInputSchema,
    outputSchema: GeneratePhilosopherResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
