'use server';
/**
 * @fileOverview A flow for generating a compelling event description from a prompt.
 *
 * - generateEventDescription - A function that generates a description for an event.
 * - GenerateEventDescriptionInput - The input type for the flow.
 * - GenerateEventDescriptionOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateEventDescriptionInputSchema = z.object({
  prompt: z
    .string()
    .describe('A short user prompt or event title, e.g., "Community beach cleanup" or "Summer Music Festival".'),
});
export type GenerateEventDescriptionInput = z.infer<typeof GenerateEventDescriptionInputSchema>;

const GenerateEventDescriptionOutputSchema = z.object({
  description: z.string().describe('A compelling, well-written event description of 2-3 sentences based on the prompt.'),
});
export type GenerateEventDescriptionOutput = z.infer<typeof GenerateEventDescriptionOutputSchema>;


export async function generateEventDescription(input: GenerateEventDescriptionInput): Promise<GenerateEventDescriptionOutput> {
  return generateEventDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEventDescriptionPrompt',
  input: { schema: GenerateEventDescriptionInputSchema },
  output: { schema: GenerateEventDescriptionOutputSchema },
  prompt: `You are an expert copywriter specializing in creating engaging event descriptions.
A user will provide a short prompt or event title. Your task is to expand on it and write a compelling, 2-3 sentence description that would make people want to attend.

Make it sound fun, inviting, and clear.

User's prompt: {{{prompt}}}
`,
});

const generateEventDescriptionFlow = ai.defineFlow(
  {
    name: 'generateEventDescriptionFlow',
    inputSchema: GenerateEventDescriptionInputSchema,
    outputSchema: GenerateEventDescriptionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
