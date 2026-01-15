
'use client';
import React, { useState, useEffect, useCallback, useTransition } from 'react';
import { Header } from '@/components/header';
import { AqiCard } from '@/components/aqi-card';
import { EnvironmentChart } from '@/components/environment-chart';
import { DataLogTable } from '@/components/data-log-table';
import { PrecautionAdvisorCard } from '@/components/precaution-advisor-card';
import { PredictiveAlertCard } from '@/components/predictive-alert-card';
import { DailyActionPlanCard } from '@/components/daily-action-plan-card';
import { TemperatureCard } from '@/components/temperature-card';
import type { EnvironmentalData, UserProfile, EnvironmentalAnalyzerOutput } from '@/lib/types';
import { mockHistoricData } from '@/lib/mock-data';
import { SettingsDialog } from '@/components/settings-dialog';
import { HealthScoreCard } from '@/components/health-score-card';
import { getAnalysis } from './actions';
import { calculateHealthScore } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

const generateNewMockData = (): EnvironmentalData[] => {
    return Array.from(
      { length: 40 },
      (_, i) => {
        const date = new Date();
        date.setMinutes(date.getMinutes() - (40 - i) * 15);
        return {
          timestamp: date.toISOString(),
          aqi: 20 + Math.floor(Math.random() * 180),
          humidity: 30 + Math.floor(Math.random() * 50),
          moisture: 15 + Math.floor(Math.random() * 40),
          temperature:
            Math.round((5 + Math.random() * 25 + i * 0.05) * 10) / 10,
        };
      }
    );
}

export default function Dashboard() {
  const [currentData, setCurrentData] = useState<EnvironmentalData | null>(null);
  const [historicData, setHistoricData] = useState<EnvironmentalData[]>(mockHistoricData);
  const [analysis, setAnalysis] = useState<EnvironmentalAnalyzerOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('San Francisco');

  const [userProfile, setUserProfile] = useState<UserProfile>({
    ageGroup: 'adult',
    healthConditions: [],
    activityLevel: 'moderate',
  });

  const updateData = useCallback((newDataPoint: EnvironmentalData) => {
    setCurrentData(newDataPoint);
    setHistoricData((prev) => {
      const newHistory = [...prev, newDataPoint];
      return newHistory.length > 100 ? newHistory.slice(newHistory.length - 100) : newHistory;
    });
  }, []);

  const handleFetchAnalysis = useCallback((query: string = '', newLocation?: string, data?: EnvironmentalData[]) => {
    const dataToAnalyze = data || historicData;
    if (dataToAnalyze.length > 1) {
      startTransition(async () => {
        setError(null);
        const healthScore = calculateHealthScore(dataToAnalyze[dataToAnalyze.length - 1].aqi, dataToAnalyze[dataToAnalyze.length - 1].temperature, dataToAnalyze[dataToAnalyze.length - 1].humidity);
        const result = await getAnalysis(dataToAnalyze, userProfile, healthScore, query, newLocation || location);
        if (result && 'error' in result) {
          setError(result.error);
          setAnalysis(null);
        } else if (result) {
          setAnalysis(result);
        }
      });
    }
  }, [historicData, userProfile, location]);
  
  useEffect(() => {
    // Set initial data on client-side to avoid hydration mismatch
    if (!currentData) {
      const initialData = mockHistoricData[mockHistoricData.length - 1];
      setCurrentData(initialData);
    }
    
    // Fetch initial analysis
    handleFetchAnalysis();

    const useLiveApi = process.env.NEXT_PUBLIC_USE_LIVE_API === 'true';

    const interval = setInterval(() => {
      if (useLiveApi) {
        // fetchLiveData(); // Placeholder for real API
      } else {
        // Simulate new sensor data
         const lastData = historicData[historicData.length - 1];
         if (lastData) {
            const newDataPoint: EnvironmentalData = {
                aqi: Math.max(10, Math.min(250, lastData.aqi + Math.floor(Math.random() * 11) - 5)),
                humidity: Math.max(20, Math.min(90, lastData.humidity + Math.floor(Math.random() * 5) - 2)),
                moisture: Math.max(10, Math.min(60, lastData.moisture + Math.floor(Math.random() * 5) - 2)),
                temperature: Math.round((lastData.temperature + (Math.random() * 1 - 0.5)) * 10) / 10,
                timestamp: new Date().toISOString(),
            };
            updateData(newDataPoint);
         }
      }
    }, 15000); // Slower interval for better UX

    return () => clearInterval(interval);
  }, []);
  
  // Refetch analysis when data or profile changes
  useEffect(() => {
    // We don't want to re-run the search query analysis on every data tick
    handleFetchAnalysis('', location);
  }, [historicData, userProfile, location]);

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
  
  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const newLocation = searchQuery.trim() || 'San Francisco';
    setLocation(newLocation);
    const newMockData = generateNewMockData();
    setHistoricData(newMockData);
    setCurrentData(newMockData[newMockData.length-1]);
    handleFetchAnalysis(searchQuery, newLocation, newMockData);
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <Header>
         <SettingsDialog profile={userProfile} onProfileChange={setUserProfile} />
      </Header>
      <main className="flex-grow p-4 md:p-6 lg:p-8">
        <div className="space-y-4 mb-8">
          <h2 className="text-3xl font-bold font-headline text-foreground">
            Live Dashboard: {location}
          </h2>
          <p className="text-muted-foreground max-w-3xl">
            {analysis?.locationSummary || "Real-time environmental monitoring and AI-powered health advice."}
          </p>
           <form onSubmit={handleSearchSubmit} className="flex w-full max-w-xl items-center space-x-2">
              <Input
                type="text"
                placeholder="Enter a location or ask a question (e.g., 'is it safe for a run in London?')"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" disabled={isPending}>
                <Search className="mr-2 h-4 w-4" />
                Analyze
              </Button>
            </form>
        </div>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-max">
           <div className="lg:col-span-2 md:col-span-2 row-span-2">
             <HealthScoreCard currentData={currentData} analysis={analysis} isLoading={isPending} />
           </div>
          <div className="lg:col-span-1 md:col-span-1">
            <AqiCard aqi={currentData.aqi} />
          </div>
          <div className="lg:col-span-1 md:col-span-1">
            <TemperatureCard temperature={currentData.temperature} />
          </div>
           <div className="lg:col-span-2 md:col-span-2 row-span-1">
             <PredictiveAlertCard analysis={analysis} isLoading={isPending} />
           </div>
          <div className="lg:col-span-2 md:col-span-2 row-span-2">
            <PrecautionAdvisorCard analysis={analysis} isLoading={isPending} onRefresh={() => handleFetchAnalysis(searchQuery, location, historicData)} />
          </div>
          <div className="lg:col-span-2 md:col-span-2 row-span-2">
            <DailyActionPlanCard analysis={analysis} isLoading={isPending} />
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

    