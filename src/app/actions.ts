'use server';
import {
  precautionAdvisor,
} from '@/ai/flows/precaution-advisor';
import {
  getPredictiveAlert,
} from '@/ai/flows/predictive-alerts';
import {
  getDailyActionPlan,
} from '@/ai/flows/daily-action-plan';
import {
  getScoreExplanation,
} from '@/ai/flows/explain-score';
import type { PrecautionAdvisorInput, PredictiveAlertInput, DailyActionPlanInput, ExplainScoreInput, EnvironmentalData, UserProfile } from '@/lib/types';


export async function getPrecautions(input: PrecautionAdvisorInput) {
  try {
    const result = await precautionAdvisor({
      ...input,
      additionalFactors: 'Consider a residential urban area.',
      timeOfDay: new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening',
    });
    return { summary: result.summary, advice: result.advice };
  } catch (error) {
    console.error('Error in getPrecautions action:', error);
    return { error: 'Failed to get AI recommendations. Please try again later.' };
  }
}

function getTrend(data: number[]): 'rising' | 'falling' | 'stable' {
  if (data.length < 2) return 'stable';
  const first = data[0];
  const last = data[data.length - 1];
  const diff = last - first;
  // Use a threshold to determine if the change is significant
  const changePercentage = Math.abs((diff / (first === 0 ? 1 : first)) * 100);

  if (changePercentage < 5) return 'stable';
  return diff > 0 ? 'rising' : 'falling';
}

export async function getPrediction(historicData: EnvironmentalData[]) {
  if (historicData.length < 2) {
    return { error: 'Not enough data to make a prediction.' };
  }
  const currentData = historicData[historicData.length - 1];
  // Use the last 24 data points for a 6-hour trend (15 min interval)
  const trendData = historicData.slice(-24);

  const aqiData = trendData.map(d => d.aqi);
  const tempData = trendData.map(d => d.temperature);
  const humidityData = trendData.map(d => d.humidity);

  const input: PredictiveAlertInput = {
    aqi: currentData.aqi,
    temperature: currentData.temperature,
    humidity: currentData.humidity,
    aqiTrend: getTrend(aqiData),
    temperatureTrend: getTrend(tempData),
    humidityTrend: getTrend(humidityData),
  };

  try {
    const result = await getPredictiveAlert(input);
    return result;
  } catch (error) {
    console.error('Error in getPrediction action:', error);
    return { error: 'Failed to generate prediction. Please try again later.' };
  }
}

export async function getActionPlan(historicData: EnvironmentalData[], userProfile: UserProfile) {
    if (historicData.length < 1) {
    return { error: 'Not enough data to generate a plan.' };
  }
  // Consider the last 24 hours of data
  const relevantData = historicData.slice(-96); 

  const tempRange = relevantData.reduce((acc, d) => {
    return {
      min: Math.min(acc.min, d.temperature),
      max: Math.max(acc.max, d.temperature),
    }
  }, { min: Infinity, max: -Infinity });

  const humidityRange = relevantData.reduce((acc, d) => {
    return {
      min: Math.min(acc.min, d.humidity),
      max: Math.max(acc.max, d.humidity),
    }
  }, { min: Infinity, max: -Infinity });

  const currentData = historicData[historicData.length - 1];

  const input: DailyActionPlanInput = {
    aqi: currentData.aqi,
    tempMin: tempRange.min,
    tempMax: tempRange.max,
    humidityMin: humidityRange.min,
    humidityMax: humidityRange.max,
    activityLevel: userProfile.activityLevel || 'moderate',
  };

  try {
    const result = await getDailyActionPlan(input);
    return result;
  } catch (error) {
    console.error('Error in getActionPlan action:', error);
    return { error: 'Failed to generate action plan. Please try again later.' };
  }
}

export async function explainScore(input: ExplainScoreInput) {
  try {
    const result = await getScoreExplanation(input);
    return result;
  } catch (error) {
    console.error('Error in explainScore action:', error);
    return { error: 'Failed to get AI explanation. Please try again later.' };
  }
}
