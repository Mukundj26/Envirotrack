
export interface EnvironmentalData {
  timestamp: string;
  aqi: number;
  humidity: number;
  moisture: number;
  temperature: number;
}

export interface UserProfile {
  ageGroup?: 'child' | 'adult' | 'senior';
  healthConditions?: ('asthma' | 'allergies' | 'heart_condition')[];
  activityLevel?: 'sedentary' | 'moderate' | 'active';
}
