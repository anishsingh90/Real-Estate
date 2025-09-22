'use server';
/**
 * @fileOverview Recommends properties based on user browsing history and saved preferences.
 *
 * - recommendPropertiesBasedOnPreferences - A function that handles the property recommendation process.
 * - RecommendPropertiesInput - The input type for the recommendPropertiesBasedOnPreferences function.
 * - RecommendPropertiesOutput - The return type for the recommendPropertiesBasedOnPreferences function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendPropertiesInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe('The user browsing history of properties.'),
  savedPreferences: z
    .string()
    .describe('The user saved preferences for properties.'),
});
export type RecommendPropertiesInput = z.infer<
  typeof RecommendPropertiesInputSchema
>;

const RecommendPropertiesOutputSchema = z.object({
  recommendedProperties: z
    .string()
    .describe('The recommended properties based on user preferences.'),
});
export type RecommendPropertiesOutput = z.infer<
  typeof RecommendPropertiesOutputSchema
>;

export async function recommendPropertiesBasedOnPreferences(
  input: RecommendPropertiesInput
): Promise<RecommendPropertiesOutput> {
  return recommendPropertiesBasedOnPreferencesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendPropertiesPrompt',
  input: {schema: RecommendPropertiesInputSchema},
  output: {schema: RecommendPropertiesOutputSchema},
  prompt:
    `You are an expert real estate agent specializing in recommending properties to users based on their browsing history and saved preferences.

You will use this information to recommend properties to the user.

Use the following as the primary source of information about the user.

Browsing History: {{{browsingHistory}}}
Saved Preferences: {{{savedPreferences}}}`,
});

const recommendPropertiesBasedOnPreferencesFlow = ai.defineFlow(
  {
    name: 'recommendPropertiesBasedOnPreferencesFlow',
    inputSchema: RecommendPropertiesInputSchema,
    outputSchema: RecommendPropertiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
