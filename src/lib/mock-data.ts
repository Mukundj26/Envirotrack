import type { EnvironmentalData } from './types';

export const mockHistoricData: EnvironmentalData[] = Array.from(
  { length: 40 },
  (_, i) => {
    const date = new Date();
    date.setMinutes(date.getMinutes() - (40 - i) * 15);
    return {
      timestamp: date.toISOString(),
      aqi: 50 + Math.floor(Math.random() * 50) - i * 0.5,
      humidity: 40 + Math.floor(Math.random() * 20) + i * 0.2,
      moisture: 20 + Math.floor(Math.random() * 15) + i * 0.1,
      temperature:
        Math.round((18 + Math.random() * 5 + i * 0.1) * 10) / 10,
    };
  }
);
