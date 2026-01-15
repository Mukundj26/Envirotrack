import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateHealthScore(
  aqi: number,
  temperature: number,
  humidity: number
): number {
  // Weighting factors for each parameter
  const aqiWeight = 0.5;
  const tempWeight = 0.3;
  const humidityWeight = 0.2;

  // --- AQI Score (0-100) ---
  // Scale is inverted: lower AQI is better.
  let aqiScore = 100 - (Math.min(aqi, 200) / 200) * 100;

  // --- Temperature Score (0-100) ---
  // Ideal range: 18°C to 24°C. Score decreases outside this range.
  let tempScore;
  if (temperature >= 18 && temperature <= 24) {
    tempScore = 100;
  } else if (temperature > 24) {
    // Penalize for high temps (e.g., score is 0 at 40°C)
    tempScore = 100 - Math.min((temperature - 24) / 16, 1) * 100;
  } else {
    // Penalize for low temps (e.g., score is 0 at 0°C)
    tempScore = 100 - Math.min((18 - temperature) / 18, 1) * 100;
  }

  // --- Humidity Score (0-100) ---
  // Ideal range: 40% to 60%. Score decreases outside this range.
  let humidityScore;
  if (humidity >= 40 && humidity <= 60) {
    humidityScore = 100;
  } else if (humidity > 60) {
    // Penalize for high humidity (e.g., score is 0 at 90%)
    humidityScore = 100 - Math.min((humidity - 60) / 30, 1) * 100;
  } else {
    // Penalize for low humidity (e.g., score is 0 at 20%)
    humidityScore = 100 - Math.min((40 - humidity) / 20, 1) * 100;
  }

  // --- Weighted Average ---
  const weightedScore =
    aqiScore * aqiWeight +
    tempScore * tempWeight +
    humidityScore * humidityWeight;

  return Math.max(0, Math.round(weightedScore));
}


export const getScoreDescription = (score: number) => {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Moderate';
  if (score >= 20) return 'Poor';
  return 'Unhealthy';
};
