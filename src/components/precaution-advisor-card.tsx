'use client';
import React, { useState, useTransition, useEffect } from 'react';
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
import type { EnvironmentalData } from '@/lib/types';

interface PrecautionAdvisorCardProps {
  currentData: EnvironmentalData;
}

export function PrecautionAdvisorCard({
  currentData,
}: PrecautionAdvisorCardProps) {
  const [isPending, startTransition] = useTransition();
  const [recommendations, setRecommendations] = useState('');
  const [error, setError] = useState('');

  const handleGetAdvice = () => {
    startTransition(async () => {
      setError('');
      setRecommendations('');
      const result = await getPrecautions({
        airQualityIndex: currentData.aqi,
        humidity: currentData.humidity,
        moisture: currentData.moisture,
      });
      if (result.error) {
        setError(result.error);
      } else if (result.recommendations) {
        setRecommendations(result.recommendations);
      }
    });
  };

  useEffect(() => {
    handleGetAdvice();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="text-accent-foreground" />
          <CardTitle>Precaution Advisor</CardTitle>
        </div>
        <CardDescription>
          AI-powered advice based on current conditions.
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
          {isPending ? (
            <div className="space-y-2 mt-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : recommendations ? (
            <div className="text-sm p-4 bg-muted/50 rounded-lg space-y-2 h-full">
              <div className="flex items-start gap-3">
                <Bot className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
                <p className="whitespace-pre-wrap font-sans">
                  {recommendations}
                </p>
              </div>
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
