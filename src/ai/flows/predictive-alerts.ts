'use server';

/**
 * @fileOverview This file defines a Genkit flow for predicting near-future environmental health risks based on recent data trends.
 * - getPredictiveAlert - A function that generates a predictive health alert.
 */

import { ai } from '@/ai/genkit';
import {
  PredictiveAlertInputSchema,
  PredictiveAlertOutputSchema,
  type PredictiveAlertInput,
  type PredictiveAlertOutput,
} from '@/lib/types';


export async function getPredictiveAlert(input: PredictiveAlertInput): Promise<PredictiveAlertOutput> {
  return predictiveAlertsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictiveAlertsPrompt',
  input: { schema: PredictiveAlertInputSchema },
  output: { schema: PredictiveAlertOutputSchema },
  prompt: `You are an AI system that predicts near-future environmental health risks based on sensor data trends.

Recent Sensor Trends (Last 6 hours):
- AQI Trend: {{aqiTrend}}
- Temperature Trend: {{temperatureTrend}}
- Humidity Trend: {{humidityTrend}}

Current Values:
- AQI: {{aqi}}
- Temperature: {{temperature}}
- Humidity: {{humidity}}

Instructions:
1. Analyze the trends and current values to predict environmental conditions for the next 6–12 hours.
2. Based on the temperature trend and current temperature, predict the exact temperature for the next 6-12 hours. The output must be a number.
3. Identify potential health risks.
4. Classify the overall risk as 'Low', 'Moderate', or 'High'.
5. If the risk level is 'Moderate' or 'High', create a concise, actionable alert message and a recommended action.
6. If the risk is 'Low', provide a reassuring but brief message and a simple recommendation like "Enjoy your day".

Example for rising AQI:
{
  "riskLevel": "Moderate",
  "alertMessage": "AQI is expected to worsen in the next few hours.",
  "recommendedAction": "Consider planning outdoor activities for later or moving them indoors.",
  "predictedTemperature": 28.5
}

Example for low risk:
{
  "riskLevel": "Low",
  "alertMessage": "Conditions look stable and safe for the near future.",
  "recommendedAction": "Enjoy your day, no special precautions needed.",
  "predictedTemperature": 22.0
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
    if (!output) {
      throw new Error('The AI failed to generate a prediction.');
    }
    return output;
  }
);
