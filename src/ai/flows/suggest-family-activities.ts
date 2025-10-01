'use server';

/**
 * @fileOverview An AI agent for suggesting family-friendly activities.
 *
 * - suggestFamilyActivities - A function that suggests family activities.
 * - SuggestFamilyActivitiesInput - The input type for the suggestFamilyActivities function.
 * - SuggestFamilyActivitiesOutput - The return type for the suggestFamilyActivities function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFamilyActivitiesInputSchema = z.object({
  location: z.string().describe('The location where the family activities should take place.'),
  interests: z
    .string()
    .describe(
      'A comma-separated list of the family interests. For example: museums, parks, sports.'
    ),
});
export type SuggestFamilyActivitiesInput = z.infer<typeof SuggestFamilyActivitiesInputSchema>;

const SuggestFamilyActivitiesOutputSchema = z.object({
  activities: z
    .array(z.string())
    .describe(
      'A list of suggested family-friendly activities based on the current trends or local events.'
    ),
});
export type SuggestFamilyActivitiesOutput = z.infer<typeof SuggestFamilyActivitiesOutputSchema>;

export async function suggestFamilyActivities(
  input: SuggestFamilyActivitiesInput
): Promise<SuggestFamilyActivitiesOutput> {
  return suggestFamilyActivitiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFamilyActivitiesPrompt',
  input: {schema: SuggestFamilyActivitiesInputSchema},
  output: {schema: SuggestFamilyActivitiesOutputSchema},
  prompt: `You are a helpful AI assistant that suggests family-friendly activities based on current trends and local events.

  Provide a list of engaging activities that a family can do together in the specified location, considering their interests.

  Location: {{{location}}}
  Interests: {{{interests}}}

  Activities:
  `,
});

const suggestFamilyActivitiesFlow = ai.defineFlow(
  {
    name: 'suggestFamilyActivitiesFlow',
    inputSchema: SuggestFamilyActivitiesInputSchema,
    outputSchema: SuggestFamilyActivitiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
