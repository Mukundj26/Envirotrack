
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
