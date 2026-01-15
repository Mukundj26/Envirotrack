'use server';

import { analyzeEnvironment } from '@/ai/flows/environmental-analyzer';
import type { EnvironmentalData, UserProfile, EnvironmentalAnalyzerInput } from '@/lib/types';
import { getScoreDescription } from '@/lib/utils';

function getTrend(data: number[]): 'rising' | 'falling' | 'stable' {
  if (data.length < 2) return 'stable';
  const first = data[0];
  const last = data[data.length - 1];
  const diff = last - first;
  const changePercentage = Math.abs((diff / (first === 0 ? 1 : first)) * 100);

  if (changePercentage < 5) return 'stable';
  return diff > 0 ? 'rising' : 'falling';
}

function getAqiTrend(data: number[]): 'increasing' | 'decreasing' | 'stable' {
  const trend = getTrend(data);
  if (trend === 'rising') return 'increasing';
  if (trend === 'falling') return 'decreasing';
  return 'stable';
}

function mapAgeGroupToAge(ageGroup?: 'child' | 'adult' | 'senior'): number {
    switch (ageGroup) {
        case 'child': return 10;
        case 'adult': return 40;
        case 'senior': return 70;
        default: return 40;
    }
}

function mapHealthConditionsToRiskProfile(
    healthConditions?: ('asthma' | 'allergies' | 'heart_condition')[],
    activityLevel?: 'sedentary' | 'moderate' | 'active'
): 'Child' | 'Elderly' | 'Asthma Patient' | 'Heart Patient' | 'Outdoor Worker' | 'Athlete' | 'Normal Adult' {
    if (healthConditions?.includes('asthma')) return 'Asthma Patient';
    if (healthConditions?.includes('heart_condition')) return 'Heart Patient';
    if (activityLevel === 'active') return 'Athlete';
    return 'Normal Adult';
}


export async function getAnalysis(historicData: EnvironmentalData[], userProfile: UserProfile, healthScore: number, userQuery: string) {
  if (historicData.length < 2) {
    return { error: 'Not enough data to make a prediction.' };
  }
  const currentData = historicData[historicData.length - 1];
  const trendData = historicData.slice(-24); // Last 6 hours (15 min intervals)

  const aqiData = trendData.map(d => d.aqi);
  const tempData = trendData.map(d => d.temperature);
  const humidityData = trendData.map(d => d.humidity);

  const input: EnvironmentalAnalyzerInput = {
    userQuery,
    city: 'San Francisco', // Placeholder
    state: 'CA', // Placeholder
    country: 'USA', // Placeholder
    latitude: 37.7749, // Placeholder
    longitude: -122.4194, // Placeholder
    aqi: currentData.aqi,
    temperature: currentData.temperature,
    humidity: currentData.humidity,
    moisture: currentData.moisture,
    weatherCondition: 'Partly Cloudy', // Placeholder
    tempTrend: getTrend(tempData),
    aqiTrend: getAqiTrend(aqiData),
    humidityTrend: getTrend(humidityData),
    healthScore,
    scoreCategory: getScoreDescription(healthScore),
    userProfile: {
        age: mapAgeGroupToAge(userProfile.ageGroup),
        riskProfile: mapHealthConditionsToRiskProfile(userProfile.healthConditions, userProfile.activityLevel),
        activityLevel: userProfile.activityLevel || 'moderate',
    }
  };

  try {
    const result = await analyzeEnvironment(input);
    return result;
  } catch (error) {
    console.error('Error in getAnalysis action:', error);
    return { error: 'Failed to get AI analysis. Please try again later.' };
  }
}
