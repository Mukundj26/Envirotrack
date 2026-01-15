'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a daily environmental action plan.
 * - getDailyActionPlan - A function that generates the plan.
 */

import { ai } from '@/ai/genkit';
import { DailyActionPlanInputSchema, DailyActionPlanOutputSchema, type DailyActionPlanInput, type DailyActionPlanOutput } from '@/lib/types';

export async function getDailyActionPlan(input: DailyActionPlanInput): Promise<DailyActionPlanOutput> {
  return dailyActionPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dailyActionPlanPrompt',
  input: { schema: DailyActionPlanInputSchema },
  output: { schema: DailyActionPlanOutputSchema },
  prompt: `You are an AI that generates daily environmental action plans.

Environmental Summary:
- AQI (today): {{aqi}}
- Temperature Range (°C): {{tempMin}} - {{tempMax}}
- Humidity Range (%): {{humidityMin}} - {{humidityMax}}

User Activity Level:
- {{activityLevel}}

Instructions:
1. Suggest best and worst times for outdoor activities. Consider that AQI and heat are often worst in the afternoon.
2. Recommend indoor precautions if needed (e.g., "Keep windows closed").
3. Keep instructions simple, practical, and in a checklist format.
4. Tailor suggestions to the user's daily routine based on their activity level. For an 'active' user, focus on exercise. For 'sedentary', focus on general exposure.

Example Output:
{
  "bestTimeOutside": "6:30 AM – 8:00 AM",
  "avoidTimeOutside": "2:00 PM – 5:00 PM",
  "dailyChecklist": [
    "Plan your outdoor exercise for the early morning.",
    "Keep windows closed during the afternoon to manage indoor air.",
    "Stay hydrated, especially if you are active outdoors."
  ]
}

Now, generate the action plan for the given data.`,
});

const dailyActionPlanFlow = ai.defineFlow(
  {
    name: 'dailyActionPlanFlow',
    inputSchema: DailyActionPlanInputSchema,
    outputSchema: DailyActionPlanOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('The AI failed to generate a daily action plan.');
    }
    return output;
  }
);
