'use server';
/**
 * @fileOverview A flow for generating local area plans.
 *
 * - generatePlans - A function that generates up to 10 plans based on a location.
 * - GeneratePlansInput - The input type for the generatePlans function.
 * - GeneratePlansOutput - The return type for the generatePlans function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PlanSchema = z.object({
  title: z.string().describe('A short, catchy title for the plan.'),
  description: z
    .string()
    .describe(
      'A detailed description of the plan, including a mix of activities like visiting spots, eating, attending events, or playing sports.'
    ),
  category: z.string().describe('A simple category for the plan (e.g., Food, Sports, Arts, Adventure).'),
});

const GeneratePlansInputSchema = z.object({
  location: z
    .string()
    .describe('The location for which to generate plans, e.g., "San Francisco" or "nearby".'),
});
export type GeneratePlansInput = z.infer<typeof GeneratePlansInputSchema>;

const GeneratePlansOutputSchema = z.object({
  plans: z.array(PlanSchema).describe('An array of up to 10 generated plans.'),
});
export type GeneratePlansOutput = z.infer<typeof GeneratePlansOutputSchema>;

export async function generatePlans(input: GeneratePlansInput): Promise<GeneratePlansOutput> {
  return generatePlansFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePlansPrompt',
  input: { schema: GeneratePlansInputSchema },
  output: { schema: GeneratePlansOutputSchema },
  prompt: `You are an expert local guide. Your task is to generate up to 10 creative and diverse plans for a day out based on the user's location.

Each plan should include a mix of activities covering spots to visit, food to eat, local events, and sports activities. Make the plans interesting and varied.

The user is in: {{{location}}}

Generate a list of plans based on this location.`,
});

const generatePlansFlow = ai.defineFlow(
  {
    name: 'generatePlansFlow',
    inputSchema: GeneratePlansInputSchema,
    outputSchema: GeneratePlansOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
