'use client';
import React, { useState, useTransition, useEffect, useRef } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Bot, AlertTriangle, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { getPrecautions } from '@/app/actions';
import type { EnvironmentalData, UserProfile } from '@/lib/types';

interface PrecautionAdvisorCardProps {
  currentData: EnvironmentalData;
  userProfile: UserProfile;
}

// Helper to check if the data has changed significantly
function hasDataChangedSignificantly(
  prevData: EnvironmentalData | null,
  newData: EnvironmentalData
) {
  if (!prevData) return true;
  // Trigger if AQI changes by 10, humidity by 5%, or temp by 1 degree
  return (
    Math.abs(prevData.aqi - newData.aqi) > 10 ||
    Math.abs(prevData.humidity - newData.humidity) > 5 ||
    Math.abs(prevData.temperature - newData.temperature) > 1
  );
}

export function PrecautionAdvisorCard({
  currentData,
  userProfile,
}: PrecautionAdvisorCardProps) {
  const [isPending, startTransition] = useTransition();
  const [recommendations, setRecommendations] = useState<{summary: string, advice: string[]}>({summary: '', advice: []});
  const [error, setError] = useState('');
  const lastFetchedData = useRef<EnvironmentalData | null>(null);

  const handleGetAdvice = () => {
    startTransition(async () => {
      setError('');
      // We don't clear recommendations immediately to avoid flicker
      const result = await getPrecautions({
        airQualityIndex: currentData.aqi,
        humidity: currentData.humidity,
        moisture: currentData.moisture,
        temperature: currentData.temperature,
        userProfile: userProfile,
      });
      if (result.error) {
        setError(result.error);
        setRecommendations({summary: '', advice: []});
      } else if (result.summary && result.advice) {
        setRecommendations({summary: result.summary, advice: result.advice});
        lastFetchedData.current = currentData;
      }
    });
  };

  useEffect(() => {
    if (hasDataChangedSignificantly(lastFetchedData.current, currentData)) {
      handleGetAdvice();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentData, userProfile]);

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="text-primary" />
          <CardTitle>Precaution Advisor</CardTitle>
        </div>
        <CardDescription>
          AI-powered advice based on your health profile and current conditions.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between gap-4">
        <div className="flex-grow">
          {error && (
            <div className="mb-4 text-sm text-destructive flex items-center gap-2 p-3 rounded-md bg-destructive/10">
              <AlertTriangle className="h-4 w-4" />
              <p>{error}</p>
            </div>
          )}
          {isPending && !recommendations.summary ? (
            <div className="space-y-3 mt-4">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </div>
          ) : recommendations.summary ? (
            <div className="text-sm p-4 bg-muted rounded-lg space-y-3 h-full">
               <div className="flex items-start gap-3">
                 <Bot className="h-6 w-6 shrink-0 mt-0.5 text-primary" />
                 <p className="font-semibold text-base">{recommendations.summary}</p>
               </div>
              <ul className="list-disc pl-8 space-y-2 text-muted-foreground">
                {recommendations.advice.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="text-center text-muted-foreground p-4 h-full flex items-center justify-center">
              <p>Click "Refresh" to generate health precautions.</p>
            </div>
          )}
        </div>
        <Button onClick={handleGetAdvice} disabled={isPending} className="w-full">
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          {isPending ? 'Generating...' : 'Refresh Advice'}
        </Button>
      </CardContent>
    </Card>
  );
}
