'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized precaution recommendations based on environmental data and a user's health profile.
 * - precautionAdvisor - A function that generates precaution recommendations.
 * - PrecautionAdvisorInput - The input type for the precautionAdvisor function.
 * - PrecautionAdvisorOutput - The return type for the precautionAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { UserProfile } from '@/lib/types';

const PrecautionAdvisorInputSchema = z.object({
  airQualityIndex: z.number().describe('The current air quality index (AQI).'),
  humidity: z.number().describe('The current humidity level (percentage).'),
  moisture: z.number().describe('The current moisture level (percentage).'),
  temperature: z.number().describe('The current temperature in Celsius.'),
  timeOfDay: z.string().describe('The current time of day (e.g., "morning", "afternoon", "evening").'),
  userProfile: z.object({
    ageGroup: z.enum(['child', 'adult', 'senior']).optional().describe('The age group of the user.'),
    healthConditions: z.array(z.enum(['asthma', 'allergies', 'heart_condition'])).optional().describe('A list of known health conditions.'),
    activityLevel: z.enum(['sedentary', 'moderate', 'active']).optional().describe('The typical activity level of the user.'),
  }).describe('The user\'s health profile.'),
  additionalFactors: z
    .string()
    .optional()
    .describe('Any additional environmental factors to consider.'),
});

export type PrecautionAdvisorInput = z.infer<typeof PrecautionAdvisorInputSchema>;

const PrecautionAdvisorOutputSchema = z.object({
  summary: z.string().describe('Short health summary in 1 sentence'),
  advice: z.array(z.string()).describe('A list of actionable advice points.'),
});
export type PrecautionAdvisorOutput = z.infer<typeof PrecautionAdvisorOutputSchema>;

export async function precautionAdvisor(input: PrecautionAdvisorInput): Promise<PrecautionAdvisorOutput> {
  return precautionAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'precautionAdvisorPrompt',
  input: {schema: z.object({
    airQualityIndex: z.number(),
    humidity: z.number(),
    moisture: z.number(),
    temperature: z.number(),
    timeOfDay: z.string(),
    userProfile: z.object({
      ageGroup: z.string().optional(),
      healthConditions: z.string().optional(), // Expect a string here
      activityLevel: z.string().optional(),
    }),
    additionalFactors: z.string().optional(),
  })},
  output: {schema: PrecautionAdvisorOutputSchema},
  prompt: `You are EnviroTrack, an AI environmental health advisor.

Your task:
Generate personalized health advice based on environmental conditions and user profile.

User Profile:
- Age Group: {{userProfile.ageGroup}}
- Health Conditions: {{#if userProfile.healthConditions}}{{userProfile.healthConditions}}{{else}}None{{/if}}
- Activity Level: {{userProfile.activityLevel}}

Environmental Data (Live):
- Air Quality Index (AQI): {{airQualityIndex}}
- Temperature (°C): {{temperature}}
- Humidity (%): {{humidity}}
- Soil/Moisture Level (%): {{moisture}}
- Time of Day: {{timeOfDay}}
{{#if additionalFactors}}
- Additional Factors: {{{additionalFactors}}}
{{/if}}

Instructions:
1. Adapt advice to the user's health conditions. For example, if a user has asthma, advice should be more cautious.
2. If AQI > 150, include specific safety precautions for everyone, and heightened precautions for users with health conditions.
3. Keep the tone calm, supportive, and non-alarming.
4. Provide 3-5 clear, actionable steps in the 'advice' array.
5. Avoid medical diagnosis; give preventive advice only.

Example for a user with asthma and high AQI:
{
  "summary": "Elevated AQI requires extra precautions due to your asthma.",
  "advice": [
    "Wear an N95 mask if you must go outside.",
    "Avoid strenuous outdoor activities, especially in the afternoon.",
    "Keep your windows closed to maintain good indoor air quality.",
    "Ensure you have your rescue inhaler readily available.",
    "Use an air purifier indoors if you have one."
  ]
}

Now, generate the advice for the given data.`,
});

const precautionAdvisorFlow = ai.defineFlow(
  {
    name: 'precautionAdvisorFlow',
    inputSchema: PrecautionAdvisorInputSchema,
    outputSchema: PrecautionAdvisorOutputSchema,
  },
  async input => {
    // Convert healthConditions array to a comma-separated string for the prompt
    const healthConditionsString = input.userProfile.healthConditions?.join(', ') || 'None';

    const promptInput = {
      ...input,
      userProfile: {
        ...input.userProfile,
        healthConditions: healthConditionsString,
      },
    };

    const {output} = await prompt(promptInput);
    return output!;
  }
);
