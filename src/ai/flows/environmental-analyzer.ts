'use server';

/**
 * @fileOverview This file defines a comprehensive Genkit flow for analyzing environmental conditions and providing personalized health advice.
 * - analyzeEnvironment - A single function that takes user, location, and environmental data to generate a holistic analysis.
 */

import { ai } from '@/ai/genkit';
import { EnvironmentalAnalyzerInputSchema, EnvironmentalAnalyzerOutputSchema, type EnvironmentalAnalyzerInput, type EnvironmentalAnalyzerOutput } from '@/lib/types';


export async function analyzeEnvironment(input: EnvironmentalAnalyzerInput): Promise<EnvironmentalAnalyzerOutput> {
  return environmentalAnalyzerFlow(input);
}


const prompt = ai.definePrompt({
  name: 'environmentalAnalyzerPrompt',
  input: { schema: EnvironmentalAnalyzerInputSchema },
  output: { schema: EnvironmentalAnalyzerOutputSchema },
  prompt: `You are EnviroTrack, a world-class AI environmental health advisor. Your goal is to provide a holistic, personalized, and actionable analysis of the user's environment.

Analyze the environmental conditions for the following user and location.

LOCATION DETAILS:
- City: {{city}}
- State/Region: {{state}}
- Country: {{country}}
- Latitude: {{latitude}}
- Longitude: {{longitude}}

CURRENT ENVIRONMENTAL DATA:
- Air Quality Index (AQI): {{aqi}}
- Temperature: {{temperature}} °C
- Humidity: {{humidity}} %
- Soil Moisture: {{moisture}} %
- Weather Condition: {{weatherCondition}}

RECENT TRENDS (Last 6–12 hours):
- Temperature Trend: {{tempTrend}}
- AQI Trend: {{aqiTrend}}
- Humidity Trend: {{humidityTrend}}

USER PROFILE:
- Age: {{userProfile.age}}
- Risk Category: {{userProfile.riskProfile}}
- Daily Activity Level: {{userProfile.activityLevel}}

TASKS:
1.  **Analyze and Summarize:** Briefly summarize how the current environmental conditions affect the user at this specific location. Mention the most impactful factors.
2.  **Assess Risk:** Determine the overall health risk level ('Low', 'Moderate', 'High') based on a combination of all data. A rising AQI or extreme heat for an 'Outdoor Worker' is a high risk.
3.  **Explain Health Score:** Create a simple, reassuring explanation for the overall environmental conditions (like a health score). For example: "The environmental score is moderate today mainly because the air quality is a bit poor."
4.  **Identify Key Factors:** List the 2-3 most critical environmental factors influencing the current situation (e.g., "High AQI", "Rising Temperatures").
5.  **Provide Precautions:** Give 3-5 clear, actionable, and prioritized precautions tailored to the user's profile and the key risk factors.
6.  **Suggest Outdoor Times:** Based on all data, suggest the safest time window for outdoor activities today. If conditions are consistently poor, state "Not recommended today".
7.  **Explain the "Why":** Provide a concise, easy-to-understand rationale that connects the data (e.g., "Because the AQI is high and you have asthma...") to the advice you've given.

OUTPUT FORMAT (JSON ONLY):
Ensure the output is a single, valid JSON object matching the defined schema.

Example Output:
{
  "locationSummary": "In London, the air quality is currently poor and humidity is high, which could be challenging for outdoor activities.",
  "riskLevel": "Moderate",
  "healthScoreExplanation": "Today's environmental health is moderate, mostly because the air quality isn't great, which can affect breathing comfort.",
  "keyRiskFactors": ["Poor Air Quality (AQI > 100)", "High Humidity"],
  "precautions": [
    "Consider wearing a mask if you'll be outdoors for a prolonged period.",
    "Plan any strenuous exercise for the early morning when air quality is typically better.",
    "Keep windows closed to maintain better indoor air quality.",
    "Stay hydrated, as high humidity can make it feel warmer."
  ],
  "bestOutdoorTime": "6:00 AM - 9:00 AM",
  "explanation": "This advice is based on the high AQI, which poses a risk for anyone, but especially with your activity level. The early morning is suggested as pollution levels are often lower after settling overnight."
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
      throw new Error('The AI failed to generate a complete environmental analysis.');
    }
    return output;
  }
);
