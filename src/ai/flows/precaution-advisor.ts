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
  prompt: `You are an environmental health expert. Based on the following environmental data, provide specific and actionable recommendations on precautions to take to protect health.

- Air Quality Index: {{{airQualityIndex}}}
- Humidity: {{{humidity}}}%
- Moisture: {{{moisture}}}%
{{#if additionalFactors}}
- Additional Factors: {{{additionalFactors}}}
{{/if}}

Provide clear, concise, and easy-to-understand recommendations.`,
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
