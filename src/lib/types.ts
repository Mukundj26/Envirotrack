import { z } from 'zod';

export interface EnvironmentalData {
  timestamp: string;
  aqi: number;
  humidity: number;
  moisture: number;
  temperature: number;
}

export type HealthCondition = 'asthma' | 'allergies' | 'heart_condition';
export type AgeGroup = 'child' | 'adult' | 'senior';
export type ActivityLevel = 'sedentary' | 'moderate' | 'active';


export interface UserProfile {
  ageGroup?: AgeGroup;
  healthConditions?: HealthCondition[];
  activityLevel?: ActivityLevel;
}

// Precaution Advisor
export const PrecautionAdvisorInputSchema = z.object({
  airQualityIndex: z.number().describe('The current air quality index (AQI).'),
  humidity: z.number().describe('The current humidity level (percentage).'),
  moisture: z.number().describe('The current moisture level (percentage).'),
  temperature: z.number().describe('The current temperature in Celsius.'),
  timeOfDay: z.string().describe('The current time of day (e.g., "morning", "afternoon", "evening").'),
  userProfile: z.object({
    ageGroup: z.enum(['child', 'adult', 'senior']).optional().describe('The age group of the user.'),
    healthConditions: z.string().optional().describe('A comma-separated string of known health conditions (e.g., "asthma, allergies").'),
    activityLevel: z.enum(['sedentary', 'moderate', 'active']).optional().describe('The typical activity level of the user.'),
  }).describe('The user\'s health profile.'),
  additionalFactors: z
    .string()
    .optional()
    .describe('Any additional environmental factors to consider.'),
});

export type PrecautionAdvisorInput = z.infer<typeof PrecautionAdvisorInputSchema>;

export const PrecautionAdvisorOutputSchema = z.object({
  summary: z.string().describe('Short health summary in 1 sentence'),
  advice: z.array(z.string()).describe('A list of actionable advice points.'),
});
export type PrecautionAdvisorOutput = z.infer<typeof PrecautionAdvisorOutputSchema>;


// Predictive Alerts
export const PredictiveAlertInputSchema = z.object({
  aqiTrend: z.enum(['rising', 'falling', 'stable']).describe('The trend of AQI over the last 6 hours (e.g., "rising", "falling", "stable").'),
  temperatureTrend: z.enum(['rising', 'falling', 'stable']).describe('The trend of temperature over the last 6 hours.'),
  humidityTrend: z.enum(['rising', 'falling', 'stable']).describe('The trend of humidity over the last 6 hours.'),
  aqi: z.number().describe('The current Air Quality Index.'),
  temperature: z.number().describe('The current temperature in Celsius.'),
  humidity: z.number().describe('The current humidity level (percentage).'),
});

export type PredictiveAlertInput = z.infer<typeof PredictiveAlertInputSchema>;

export const PredictiveAlertOutputSchema = z.object({
  riskLevel: z.enum(['Low', 'Moderate', 'High']).describe('The predicted risk level for the next 6-12 hours.'),
  alertMessage: z.string().describe('A short, human-readable alert message.'),
  recommendedAction: z.string().describe('A concise, actionable recommendation for the user based on the predicted risk.'),
  predictedTemperature: z.number().describe('The predicted temperature for the next 6-12 hours in Celsius.'),
});
export type PredictiveAlertOutput = z.infer<typeof PredictiveAlertOutputSchema>;


// Daily Action Plan
export const DailyActionPlanInputSchema = z.object({
  aqi: z.number().describe('The current average Air Quality Index for the day.'),
  tempMin: z.number().describe('The minimum forecasted temperature for the day in Celsius.'),
  tempMax: z.number().describe('The maximum forecasted temperature for the day in Celsius.'),
  humidityMin: z.number().describe('The minimum forecasted humidity for the day (percentage).'),
  humidityMax: z.number().describe('The maximum forecasted humidity for the day (percentage).'),
  activityLevel: z.enum(['sedentary', 'moderate', 'active']).describe('The user\'s general activity level.'),
});

export type DailyActionPlanInput = z.infer<typeof DailyActionPlanInputSchema>;

export const DailyActionPlanOutputSchema = z.object({
  bestTimeOutside: z.string().describe('The ideal time range for the user to be outside (e.g., "6:30 AM - 8:00 AM").'),
  avoidTimeOutside: z.string().describe('The time range the user should avoid being outside (e.g., "2:00 PM - 5:00 PM").'),
  dailyChecklist: z.array(z.string()).describe('A short list of 2-4 actionable checklist items for the day.'),
});
export type DailyActionPlanOutput = z.infer<typeof DailyActionPlanOutputSchema>;


// Explain Score
export const ExplainScoreInputSchema = z.object({
  score: z.number().describe('The Environmental Health Score (0-100).'),
  aqi: z.number().describe('The current Air Quality Index.'),
  temperature: z.number().describe('The current temperature in Celsius.'),
  humidity: z.number().describe('The current humidity level (percentage).'),
});
export type ExplainScoreInput = z.infer<typeof ExplainScoreInputSchema>;

export const ExplainScoreOutputSchema = z.object({
  scoreMeaning: z.string().describe("An explanation of what the score means in simple terms."),
  keyFactors: z.array(z.string()).describe("The main factors that influenced the current score."),
  tip: z.string().describe("One simple, actionable tip for improvement or precaution."),
});
export type ExplainScoreOutput = z.infer<typeof ExplainScoreOutputSchema>;
