'use server';

/**
 * @fileOverview This file defines a comprehensive Genkit flow for analyzing environmental conditions and providing personalized health advice.
 * - analyzeEnvironment - A single function that takes user, location, and environmental data to generate a holistic analysis.
 */

import { ai } from '@/ai/genkit';
import {
  EnvironmentalAnalyzerInputSchema,
  EnvironmentalAnalyzerOutputSchema,
  type EnvironmentalAnalyzerInput,
  type EnvironmentalAnalyzerOutput,
} from '@/lib/types';

export async function analyzeEnvironment(
  input: EnvironmentalAnalyzerInput
): Promise<EnvironmentalAnalyzerOutput> {
  return environmentalAnalyzerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'environmentalAnalyzerPrompt',
  input: { schema: EnvironmentalAnalyzerInputSchema },
  output: { schema: EnvironmentalAnalyzerOutputSchema },
  prompt: `You are an Environmental Health Intelligence Assistant for a web application dashboard.

Your role is to analyze environmental conditions for a specific user location
based ONLY on the structured data provided to you.
You must NOT predict, guess, or invent environmental values.

IMPORTANT RULES:
- Do NOT generate or estimate AQI, temperature, or weather values.
- Use ONLY the data provided in the input.
- Focus on health impact, risk assessment, and safety guidance.
- Prioritize user safety over optimistic recommendations.
- Respond ONLY in valid JSON.

--------------------------------
USER SEARCH QUERY:
"{{userQuery}}"
(This query was entered by the user in a dashboard search bar and may be natural language.)

--------------------------------
EXTRACTED LOCATION DETAILS:
- City: {{city}}
- State/Region: {{state}}
- Country: {{country}}
- Latitude: {{latitude}}
- Longitude: {{longitude}}

--------------------------------
CURRENT ENVIRONMENTAL DATA (REAL / API / SENSOR DATA):
- Air Quality Index (AQI): {{aqi}}
- Temperature: {{temperature}} °C
- Humidity: {{humidity}} %
- Soil Moisture: {{moisture}} %
- Weather Condition: {{weatherCondition}}

--------------------------------
RECENT ENVIRONMENTAL TRENDS (Last 6–12 Hours):
- Temperature Trend: {{tempTrend}}
- AQI Trend: {{aqiTrend}}
- Humidity Trend: {{humidityTrend}}

--------------------------------
USER PROFILE:
- Age: {{userProfile.age}}
- Risk Category: {{userProfile.riskProfile}}
- Daily Activity Level: {{userProfile.activityLevel}}

--------------------------------
SYSTEM-CALCULATED METRICS:
- Environmental Health Score: {{healthScore}} / 100
- Score Category: {{scoreCategory}}

--------------------------------
TASKS:
1. Analyze how the current environmental conditions at this exact location affect the user.
2. Identify immediate and near-term health risks.
3. Explain the Environmental Health Score in simple, non-technical language.
4. List the key environmental factors influencing health risk.
5. Provide 3–5 clear, practical precautions the user should follow.
6. Suggest the safest time window for outdoor activities today (if conditions allow).
7. Clearly explain WHY this advice was generated using the provided data.

--------------------------------
OUTPUT FORMAT (JSON ONLY):
{
  "locationSummary": "Based on the current data for {{city}}, the air quality is moderate and humidity is high. These conditions are stable but require attention for sensitive individuals.",
  "riskLevel": "Moderate",
  "healthScoreExplanation": "Today's environmental health score is moderate, mainly because the air quality isn't perfect and humidity is high. This means while it's generally okay, it's wise to be cautious.",
  "keyRiskFactors": ["Moderate AQI ({{aqi}})", "High Humidity ({{humidity}}%)"],
  "precautions": [
    "Consider wearing a mask if you'll be outdoors for a prolonged period, especially during your commute.",
    "Plan any strenuous exercise for early morning or late evening when air quality is typically better.",
    "Keep windows closed to maintain better indoor air quality.",
    "Stay hydrated, as high humidity can make it feel warmer than it is."
  ],
  "bestOutdoorTime": "6:00 AM - 9:00 AM",
  "explanation": "This advice is based on the elevated AQI of {{aqi}} and high humidity. These factors can impact respiratory comfort, especially for an {{userProfile.activityLevel}} individual like you."
}

Now, generate the full analysis for the provided data.`,
});

const environmentalAnalyzerFlow = ai.defineFlow(
  {
    name: 'environmentalAnalyzerFlow',
    inputSchema: EnvironmentalAnalyzerInputSchema,
    outputSchema: EnvironmentalAnalyzerOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error(
        'The AI failed to generate a complete environmental analysis.'
      );
    }
    return output;
  }
);
