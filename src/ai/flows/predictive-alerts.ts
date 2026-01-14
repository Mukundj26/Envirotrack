'use server';

/**
 * @fileOverview This file defines a Genkit flow for predicting near-future environmental health risks based on recent data trends.
 * - getPredictiveAlert - A function that generates a predictive health alert.
 * - PredictiveAlertInput - The input type for the getPredictiveAlert function.
 * - PredictiveAlertOutput - The return type for the getPredictiveAlert function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PredictiveAlertInputSchema = z.object({
  aqiTrend: z.string().describe('The trend of AQI over the last 6 hours (e.g., "rising", "falling", "stable").'),
  temperatureTrend: z.string().describe('The trend of temperature over the last 6 hours.'),
  humidityTrend: z.string().describe('The trend of humidity over the last 6 hours.'),
  aqi: z.number().describe('The current Air Quality Index.'),
  temperature: z.number().describe('The current temperature in Celsius.'),
  humidity: z.number().describe('The current humidity level (percentage).'),
});

export type PredictiveAlertInput = z.infer<typeof PredictiveAlertInputSchema>;

const PredictiveAlertOutputSchema = z.object({
  riskLevel: z.enum(['Low', 'Moderate', 'High']).describe('The predicted risk level for the next 6-12 hours.'),
  alertMessage: z.string().describe('A short, human-readable alert message if the risk is Moderate or High.'),
  recommendedAction: z.string().describe('A concise, actionable recommendation for the user based on the predicted risk.'),
});
export type PredictiveAlertOutput = z.infer<typeof PredictiveAlertOutputSchema>;

export async function getPredictiveAlert(input: PredictiveAlertInput): Promise<PredictiveAlertOutput> {
  return predictiveAlertsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictiveAlertsPrompt',
  input: { schema: PredictiveAlertInputSchema },
  output: { schema: PredictiveAlertOutputSchema },
  prompt: `You are an AI system that predicts near-future environmental health risks.

Recent Sensor Trends (Last 6 hours):
- AQI Trend: {{aqiTrend}}
- Temperature Trend: {{temperatureTrend}}
- Humidity Trend: {{humidityTrend}}

Current Values:
- AQI: {{aqi}}
- Temperature: {{temperature}}
- Humidity: {{humidity}}

Instructions:
1. Predict environmental conditions for the next 6–12 hours.
2. Identify possible health risks based on the trends and current data.
3. Classify the risk as 'Low', 'Moderate', or 'High'.
4. If the risk level is 'Moderate' or 'High', create a concise and actionable alert. If 'Low', provide a reassuring but brief message.
5. Keep the alert concise and actionable.

Example for rising AQI:
{
  "riskLevel": "Moderate",
  "alertMessage": "AQI is expected to worsen in the next few hours.",
  "recommendedAction": "Consider planning outdoor activities for later or moving them indoors."
}

Example for low risk:
{
  "riskLevel": "Low",
  "alertMessage": "Conditions look stable and safe for the near future.",
  "recommendedAction": "Enjoy your day, no special precautions needed."
}

Now, generate the prediction for the given data.`,
});

const predictiveAlertsFlow = ai.defineFlow(
  {
    name: 'predictiveAlertsFlow',
    inputSchema: PredictiveAlertInputSchema,
    outputSchema: PredictiveAlertOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
