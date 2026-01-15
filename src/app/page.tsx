'use client';
import React, { useState, useEffect } from 'react';
import { Header } from '@/components/header';
import { AqiCard } from '@/components/aqi-card';
import { EnvironmentChart } from '@/components/environment-chart';
import { DataLogTable } from '@/components/data-log-table';
import { PrecautionAdvisorCard } from '@/components/precaution-advisor-card';
import { PredictiveAlertCard } from '@/components/predictive-alert-card';
import { DailyActionPlanCard } from '@/components/daily-action-plan-card';
import { TemperatureCard } from '@/components/temperature-card';
import type { EnvironmentalData, UserProfile } from '@/lib/types';
import { mockHistoricData } from '@/lib/mock-data';
import { SettingsDialog } from '@/components/settings-dialog';
import { HealthScoreCard } from '@/components/health-score-card';

export default function Dashboard() {
  const [currentData, setCurrentData] = useState<EnvironmentalData | null>(
    null
  );
  const [historicData, setHistoricData] =
    useState<EnvironmentalData[]>(mockHistoricData);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    ageGroup: 'adult',
    healthConditions: [],
    activityLevel: 'moderate',
  });

  const updateData = (newDataPoint: EnvironmentalData) => {
    setCurrentData(newDataPoint);
    setHistoricData((prev) => {
      const newHistory = [...prev, newDataPoint];
      // Keep the history to a manageable size
      if (newHistory.length > 50) {
        return newHistory.slice(newHistory.length - 50);
      }
      return newHistory;
    });
  }

  // This function simulates new sensor data.
  const simulateSensorData = () => {
    setCurrentData(prevData => {
      if (!prevData) return null;
      const newTimestamp = new Date();
      const newDataPoint: EnvironmentalData = {
        aqi: Math.max(
          10,
          Math.min(250, prevData.aqi + Math.floor(Math.random() * 11) - 5)
        ),
        humidity: Math.max(
          20,
          Math.min(90, prevData.humidity + Math.floor(Math.random() * 5) - 2)
        ),
        moisture: Math.max(
          10,
          Math.min(60, prevData.moisture + Math.floor(Math.random() * 5) - 2)
        ),
        temperature:
          Math.round(
            (prevData.temperature + (Math.random() * 1 - 0.5)) * 10
          ) / 10,
        timestamp: newTimestamp.toISOString(),
      };
      // We call updateData inside this function to ensure we're not dealing with stale state
      updateData(newDataPoint);
      return newDataPoint; // Return new data to update state
    });
  };

  // This is a placeholder for fetching live data from a real API
  const fetchLiveData = async () => {
    console.log("Fetching from live API... (placeholder)");
    // Example:
    // try {
    //   const response = await fetch('https://api.your-sensors.com/latest');
    //   const liveData = await response.json();
    //   const newDataPoint: EnvironmentalData = {
    //      ...liveData,
    //      timestamp: new Date().toISOString(),
    //   };
    //   updateData(newDataPoint);
    // } catch (error) {
    //   console.error("Failed to fetch live data:", error);
    // }
  };


  useEffect(() => {
    // Set initial data on client-side to avoid hydration mismatch
    if (!currentData) {
      setCurrentData(mockHistoricData[mockHistoricData.length - 1]);
    }
    
    const useLiveApi = process.env.NEXT_PUBLIC_USE_LIVE_API === 'true';

    const interval = setInterval(() => {
      if (useLiveApi) {
        fetchLiveData();
      } else {
        simulateSensorData();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [currentData]);

  if (!currentData) {
    return (
       <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
        <Header>
          <SettingsDialog profile={userProfile} onProfileChange={setUserProfile} />
        </Header>
        <main className="flex-grow p-4 md:p-6 lg:p-8">
          <div className="flex items-center justify-center h-full">
            <p>Loading dashboard...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <Header>
         <SettingsDialog profile={userProfile} onProfileChange={setUserProfile} />
      </Header>
      <main className="flex-grow p-4 md:p-6 lg:p-8">
        <div className="space-y-2 mb-8">
          <h2 className="text-3xl font-bold font-headline text-foreground">
            Live Dashboard
          </h2>
          <p className="text-muted-foreground">
            Real-time environmental monitoring and AI-powered health advice.
          </p>
        </div>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-max">
           <div className="lg:col-span-2 md:col-span-2 row-span-2">
             <HealthScoreCard currentData={currentData} />
           </div>
          <div className="lg:col-span-1 md:col-span-1">
            <AqiCard aqi={currentData.aqi} />
          </div>
          <div className="lg:col-span-1 md:col-span-1">
            <TemperatureCard temperature={currentData.temperature} />
          </div>
           <div className="lg:col-span-2 md:col-span-2 row-span-1">
             <PredictiveAlertCard historicData={historicData} />
           </div>
          <div className="lg:col-span-2 md:col-span-2 row-span-2">
            <PrecautionAdvisorCard currentData={currentData} userProfile={userProfile} />
          </div>
          <div className="lg:col-span-2 md:col-span-2 row-span-2">
            <DailyActionPlanCard historicData={historicData} userProfile={userProfile} />
          </div>
          <div className="lg:col-span-2 md:col-span-2 row-span-2">
            <DataLogTable data={historicData} />
          </div>
          <div className="lg:col-span-2 md:col-span-2">
            <EnvironmentChart data={historicData} />
          </div>
        </div>
      </main>
    </div>
  );
}
