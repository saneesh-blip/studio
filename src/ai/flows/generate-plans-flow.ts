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
  locationName: z.string().describe('The name of the primary location or venue for this plan (e.g., "Downtown Arts District" or "Waterfront Park").'),
  googleMapsUrl: z.string().url().describe('A Google Maps URL for the primary location of the plan.'),
  websiteUrl: z.string().url().or(z.literal("")).optional().describe('The official website URL for the location or event, if available.'),
  suggestedDateTime: z.string().optional().describe('A suggested date and/or time for the plan, if applicable (e.g., "Saturday afternoon", "October 5th, 7 PM").'),
  openingTime: z.string().optional().describe('The opening time of the location (e.g., "9:00 AM").'),
  closingTime: z.string().optional().describe('The closing time of the location (e.g., "10:00 PM").'),
  organizerPhone: z.string().optional().describe('The phone number of the organizer or location, if available.')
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

For each plan, you must provide:
1. A specific location name (e.g., "Millennium Park").
2. A valid Google Maps URL for that location.
3. A suggested date or time if it makes sense for the plan (e.g., "Saturday evening").
4. The opening and closing times for the location if available.
5. The phone number for the location or organizer, if publicly available.
6. The official website URL for the location or event, if publicly available.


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
