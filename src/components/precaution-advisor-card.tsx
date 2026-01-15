
'use client';
import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Bot, AlertTriangle, Loader2, RefreshCw } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { EnvironmentalAnalyzerOutput } from '@/lib/types';

interface PrecautionAdvisorCardProps {
  analysis: EnvironmentalAnalyzerOutput | null;
  isLoading: boolean;
  onRefresh: () => void;
}


export function PrecautionAdvisorCard({
  analysis,
  isLoading,
  onRefresh,
}: PrecautionAdvisorCardProps) {
  const hasAdvice = analysis && analysis.precautions.length > 0;
  
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="text-primary" />
          <CardTitle>Precaution Advisor</CardTitle>
        </div>
        <CardDescription>
          AI-powered advice based on your profile and live conditions.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between gap-4">
        <div className="flex-grow">
          {isLoading && !hasAdvice ? (
            <div className="space-y-3 mt-4">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </div>
          ) : hasAdvice ? (
            <div className="text-sm p-4 bg-muted rounded-lg space-y-3 h-full">
               <div className="flex items-start gap-3">
                 <Bot className="h-6 w-6 shrink-0 mt-0.5 text-primary" />
                 <p className="font-semibold text-base">{analysis.explanation}</p>
               </div>
              <ul className="list-disc pl-8 space-y-2 text-muted-foreground">
                {analysis.precautions.map((item, index) => (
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
        <Button onClick={onRefresh} disabled={isLoading} className="w-full">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="mr-2 h-4 w-4" />
          )}
          {isLoading ? 'Analyzing...' : 'Refresh Advice'}
        </Button>
      </CardContent>
    </Card>
  );
}

    