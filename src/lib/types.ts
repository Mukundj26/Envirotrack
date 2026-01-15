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

// Consolidated Environmental Analyzer
export const EnvironmentalAnalyzerInputSchema = z.object({
  userQuery: z.string().optional().describe("The user's natural language search query, if any."),
  city: z.string().describe('The city of the user.'),
  state: z.string().describe('The state or region of the user.'),
  country: z.string().describe('The country of the user.'),
  latitude: z.number().describe('The latitude of the user.'),
  longitude: z.number().describe('The longitude of the user.'),
  aqi: z.number().describe('The current Air Quality Index.'),
  temperature: z.number().describe('The current temperature in Celsius.'),
  humidity: z.number().describe('The current humidity level (percentage).'),
  moisture: z.number().describe('The current soil moisture level (percentage).'),
  weatherCondition: z.string().describe('The current weather condition (e.g., "Sunny", "Cloudy").'),
  tempTrend: z.enum(['rising', 'falling', 'stable']).describe('The trend of temperature over the last 6-12 hours.'),
  aqiTrend: z.enum(['increasing', 'decreasing', 'stable']).describe('The trend of AQI over the last 6-12 hours.'),
  humidityTrend: z.enum(['rising', 'falling', 'stable']).describe('The trend of humidity over the last 6-12 hours.'),
  healthScore: z.number().describe('The system-calculated environmental health score (0-100).'),
  scoreCategory: z.enum(['Good', 'Moderate', 'Poor', 'Excellent', 'Unhealthy']).describe('The category of the health score.'),
  userProfile: z.object({
      age: z.number().describe('The age of the user.'),
      riskProfile: z.enum(['Child', 'Elderly', 'Asthma Patient', 'Heart Patient', 'Outdoor Worker', 'Athlete', 'Normal Adult']).describe('The user\'s risk category.'),
      activityLevel: z.enum(['sedentary', 'moderate', 'active']).describe('The user\'s daily activity level.'),
  }).describe('The user\'s health profile.')
});
export type EnvironmentalAnalyzerInput = z.infer<typeof EnvironmentalAnalyzerInputSchema>;


export const EnvironmentalAnalyzerOutputSchema = z.object({
  locationSummary: z.string().describe("A brief summary of the environmental conditions at the user's location."),
  riskLevel: z.enum(['Low', 'Moderate', 'High']).describe("The overall immediate or upcoming health risk level."),
  healthScoreExplanation: z.string().describe("A simple, non-technical explanation of what the environmental health score means for the user."),
  keyRiskFactors: z.array(z.string()).describe("A list of the main factors currently posing a risk (e.g., 'High AQI', 'Extreme Heat')."),
  precautions: z.array(z.string()).describe("A list of 3-5 clear, actionable precautions the user should take."),
  bestOutdoorTime: z.string().describe("The safest or most pleasant time window for outdoor activities today (e.g., '6 AM - 9 AM'). Can be 'Not recommended' if conditions are poor all day."),
  explanation: z.string().describe("A short explanation of WHY this specific advice was generated, linking the data to the recommendations.")
});
export type EnvironmentalAnalyzerOutput = z.infer<typeof EnvironmentalAnalyzerOutputSchema>;
