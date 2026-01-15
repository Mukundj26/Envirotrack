'use server';

/**
 * @fileOverview This file defines a Genkit flow for explaining the environmental health score.
 * - getScoreExplanation - A function that generates the explanation.
 */

import { ai } from '@/ai/genkit';
import { ExplainScoreInputSchema, ExplainScoreOutputSchema, type ExplainScoreInput, type ExplainScoreOutput } from '@/lib/types';

export async function getScoreExplanation(input: ExplainScoreInput): Promise<ExplainScoreOutput> {
  return explainScoreFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainScorePrompt',
  input: { schema: ExplainScoreInputSchema },
  output: { schema: ExplainScoreOutputSchema },
  prompt: `You are an AI explaining an environmental health score to a non-technical user.

Inputs:
- Environmental Health Score (0–100): {{score}}
- AQI: {{aqi}}
- Temperature: {{temperature}}
- Humidity: {{humidity}}

Instructions:
1. Explain what the score means in a simple, reassuring way (e.g., "This is like a weather report for your health").
2. Mention the main factors that are influencing the score right now (e.g., "The main reason for this score is the high air quality...").
3. Provide one clear, simple, and actionable improvement suggestion or precaution.
4. Use simple, reassuring language. Do not be alarming.

Example for a score of 45:
{
  "scoreMeaning": "Your environmental health score is 45 out of 100. This means conditions are moderate, so it's a good idea to be a little cautious.",
  "keyFactors": [
    "The Air Quality Index is higher than ideal.",
    "The temperature is quite hot right now."
  ],
  "tip": "Consider doing your outdoor exercise in the morning when the air is cleaner and cooler."
}

Now, generate the explanation for the given data.`,
});

const explainScoreFlow = ai.defineFlow(
  {
    name: 'explainScoreFlow',
    inputSchema: ExplainScoreInputSchema,
    outputSchema: ExplainScoreOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('The AI failed to generate a score explanation.');
    }
    return output;
  }
);
