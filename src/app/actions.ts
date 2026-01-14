'use server';
import {
  precautionAdvisor,
  type PrecautionAdvisorInput,
} from '@/ai/flows/precaution-advisor';
import {
  getPredictiveAlert,
  type PredictiveAlertInput,
} from '@/ai/flows/predictive-alerts';
import type { EnvironmentalData } from '@/lib/types';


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
  const changePercentage = Math.abs((diff / first) * 100);

  if (changePercentage < 5) return 'stable';
  return diff > 0 ? 'rising' : 'falling';
}

export async function getPrediction(historicData: EnvironmentalData[]) {
  if (historicData.length < 2) {
    return { error: 'Not enough data to make a prediction.' };
  }
  const currentData = historicData[historicData.length - 1];
  const aqiData = historicData.map(d => d.aqi);
  const tempData = historicData.map(d => d.temperature);
  const humidityData = historicData.map(d => d.humidity);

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
