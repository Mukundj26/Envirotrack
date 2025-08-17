'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing precaution recommendations based on environmental data.
 *
 * @fileOverview This file defines a Genkit flow for providing precaution recommendations based on environmental data.
 * - precautionAdvisor - A function that generates precaution recommendations based on environmental data.
 * - PrecautionAdvisorInput - The input type for the precautionAdvisor function.
 * - PrecautionAdvisorOutput - The return type for the precautionAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PrecautionAdvisorInputSchema = z.object({
  airQualityIndex: z.number().describe('The current air quality index (AQI).'),
  humidity: z.number().describe('The current humidity level (percentage).'),
  moisture: z.number().describe('The current moisture level (percentage).'),
  additionalFactors: z
    .string()
    .optional()
    .describe('Any additional environmental factors to consider.'),
});
export type PrecautionAdvisorInput = z.infer<typeof PrecautionAdvisorInputSchema>;

const PrecautionAdvisorOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('AI-generated recommendations on precautions to take.'),
});
export type PrecautionAdvisorOutput = z.infer<typeof PrecautionAdvisorOutputSchema>;

export async function precautionAdvisor(input: PrecautionAdvisorInput): Promise<PrecautionAdvisorOutput> {
  return precautionAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'precautionAdvisorPrompt',
  input: {schema: PrecautionAdvisorInputSchema},
  output: {schema: PrecautionAdvisorOutputSchema},
  prompt: `You are an environmental health expert. Your task is to provide specific, actionable, and easy-to-understand health recommendations based on the provided environmental data.

  The output must be a JSON object that conforms to the following Zod schema:
  {
    "recommendations": "string"
  }
  
  Generate a single string containing a few concise bullet points for the 'recommendations' field.

  Here is the environmental data:
  - Air Quality Index (AQI): {{{airQualityIndex}}}
  - Humidity: {{{humidity}}}%
  - Moisture: {{{moisture}}}%
  {{#if additionalFactors}}
  - Additional Factors: {{{additionalFactors}}}
  {{/if}}

  Example Output:
  {
    "recommendations": "- Limit outdoor activities if you have respiratory issues.\n- Use a dehumidifier to maintain indoor humidity below 60%.\n- Ensure good ventilation to prevent mold growth."
  }
  
  Now, generate the recommendations for the given data.`,
});

const precautionAdvisorFlow = ai.defineFlow(
  {
    name: 'precautionAdvisorFlow',
    inputSchema: PrecautionAdvisorInputSchema,
    outputSchema: PrecautionAdvisorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
