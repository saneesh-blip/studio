'use server';
/**
 * @fileOverview A flow for generating a custom local area plan based on user input.
 *
 * - generateCustomPlan - A function that generates one plan based on a location and activity.
 * - GenerateCustomPlanInput - The input type for the generateCustomPlan function.
 * - GenerateCustomPlanOutput - The return type for the generateCustomPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PlanSchema = z.object({
  title: z.string().describe('A short, catchy title for the plan.'),
  description: z
    .string()
    .describe(
      'A detailed description of the plan, incorporating the requested activity.'
    ),
  category: z.string().describe('A simple category for the plan (e.g., Food, Sports, Arts, Adventure).'),
  locationName: z.string().describe('The name of the primary location or venue for this plan (e.g., "Downtown Arts District" or "Waterfront Park").'),
  googleMapsUrl: z.string().url().describe('A Google Maps URL for the primary location of the plan.'),
  suggestedDateTime: z.string().optional().describe('A suggested date and/or time for the plan, if applicable (e.g., "Saturday afternoon", "October 5th, 7 PM").')
});

const GenerateCustomPlanInputSchema = z.object({
  location: z
    .string()
    .describe('The location for which to generate a plan, e.g., "San Francisco".'),
  activity: z
    .string()
    .describe('The activity or type of plan the user is interested in, e.g., "Live Music" or "Family Friendly".')
});
export type GenerateCustomPlanInput = z.infer<typeof GenerateCustomPlanInputSchema>;

const GenerateCustomPlanOutputSchema = z.object({
  plan: PlanSchema.optional().describe('The generated plan.'),
});
export type GenerateCustomPlanOutput = z.infer<typeof GenerateCustomPlanOutputSchema>;

export async function generateCustomPlan(input: GenerateCustomPlanInput): Promise<GenerateCustomPlanOutput> {
  return generateCustomPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCustomPlanPrompt',
  input: { schema: GenerateCustomPlanInputSchema },
  output: { schema: GenerateCustomPlanOutputSchema },
  prompt: `You are an expert local guide. Your task is to generate one creative and detailed plan based on the user's location and desired activity.

The plan should be for a day out and be interesting.

For the plan, you must provide:
1. A specific location name (e.g., "Millennium Park").
2. A valid Google Maps URL for that location.
3. A suggested date or time if it makes sense for the plan (e.g., "Saturday evening").

The user is in: {{{location}}}
The user wants to do this activity: {{{activity}}}

Generate a single plan based on these inputs.`,
});

const generateCustomPlanFlow = ai.defineFlow(
  {
    name: 'generateCustomPlanFlow',
    inputSchema: GenerateCustomPlanInputSchema,
    outputSchema: GenerateCustomPlanOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
